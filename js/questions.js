const QParse = (function(){
  const LETTERS = { A:0, B:1, C:2, D:3, 'أ':0, 'ا':0, 'ب':1, 'ج':2, 'د':3 };
  const clean = s => String(s == null ? '' : s).replace(/[‎‏‪-‮⁦-⁩]/g, '').replace(/\s+/g, ' ').trim();
  const OPT = /^(\*|✓|✔)?\s*\(?([A-Da-dأابجد])\s*(?:[.)\]]|[:\-–](?=\s))\s*(.+)$/;
  const NUM = /^(?:(?:soalan|question|السؤال|س|q)\s*)?([0-9٠-٩]{1,3})\s*(?:[.)\]:]|[\-–](?=\s))\s*(.+)$/i;
  const ANS = /^(?:jawapan(?:\s+(?:betul|yang betul))?|jawaban|(?:correct\s+)?answer|ans|kunci|الإجابة(?:\s+الصحيحة)?|الاجابة|الجواب)\s*[:：\-–=]\s*(.+)$/i;
  const KEYHEAD = /^(?:skema(?:\s+jawapan)?|kunci\s+jawapan|senarai\s+jawapan|answer\s+key|answers|مفتاح\s+الإجابة)\s*:?$/i;
  const MARK = /\s*(?:\*|✓|✔|\((?:betul|correct|jawapan|صحيح)\))\s*$/i;

  function answerIndex(v, opts){
    v = clean(v).replace(MARK, '');
    if (!v) return -1;
    const m = v.match(/^\(?([A-Da-dأابجد])(?:\s*[.)\]]|\s*$)/);
    if (m){ const i = LETTERS[m[1].toUpperCase()]; if (i !== undefined && opts[i]) return i; }
    const t = opts.findIndex(o => o && o.toLowerCase() === v.toLowerCase());
    if (t >= 0) return t;
    if (/^[1-4]$/.test(v) && opts[v - 1]) return v - 1;
    return -1;
  }

   
  function rows(table){
    const t = table.map(r => Array.from(r, clean)).filter(r => r.some(Boolean));
    if (!t.length) return [];
    const find = (r, re) => r.findIndex(c => re.test(c));
    let col = null, start = 0;
    for (let i = 0; i < Math.min(t.length, 10) && !col; i++){
      const q = find(t[i], /^(soalan|question|السؤال)$/i);
      if (q < 0) continue;
      const ans = find(t[i], /^(jawapan|jawapan betul|answer|correct answer|الإجابة|الاجابة)$/i);
      const names = [/^(a|pilihan a|option a|أ)$/i, /^(b|pilihan b|option b|ب)$/i, /^(c|pilihan c|option c|ج)$/i, /^(d|pilihan d|option d|د)$/i];
      let o = names.map(re => find(t[i], re));
      if (o[0] < 0) o = [q + 1, q + 2, q + 3, q + 4];
      col = { q: q, o: o, a: ans < 0 ? q + 5 : ans };
      start = i + 1;
    }
    const out = [];
    for (let i = start; i < t.length; i++){
      const r = t[i];
      let q, opts, ans;
      if (col){
        q = r[col.q]; opts = col.o.map(c => c >= 0 && c !== col.a ? (r[c] || '') : ''); ans = r[col.a];
      } else {
        const c = r.slice();
        while (c.length && !c[c.length - 1]) c.pop();
        if (c.length > 3 && /^(q|s)?\d{1,3}[.)]?$/i.test(c[0])) c.shift();
        if (c.length < 4) continue;
        q = c[0]; ans = c[c.length - 1]; opts = c.slice(1, -1).slice(0, 4);
      }
      while (opts.length < 4) opts.push('');
      if (!q || opts.filter(Boolean).length < 2) continue;
      out.push({ q: q, o: opts, a: answerIndex(ans, opts) });
    }
    return out;
  }

   
  function text(lines){
    const L = [];
    lines.forEach(raw => {
      let s = String(raw);
      const f = s.split(/\t|\|/).map(clean);
      if (f.length >= 4 && f.filter(Boolean).length >= 4){
        const r = rows([f]);
        if (r.length && r[0].a >= 0){ L.push({ row: r[0] }); return; }
      }
      s = clean(s);
      if (!s) return;
      if (/^\*?\s*\(?[A-Ca-cأبج]\s*[.)]/.test(s) && /\s\*?\(?[B-Db-dبجد]\s*[.)]\s/.test(s)){
        s.split(/\s+(?=\*?\(?[B-Db-dبجد]\s*[.)])/).forEach(x => L.push({ s: x }));
      } else L.push({ s: s });
    });
    const numbered = L.some(x => x.s && NUM.test(x.s));
    const out = [], byNum = {};
    let cur = null, inKey = false;
    const flush = () => {
      if (cur){
        while (cur.o.length < 4) cur.o.push('');
        if (cur.o.filter(Boolean).length >= 2){
          const item = { q: cur.q, o: cur.o, a: cur.ans !== null ? answerIndex(cur.ans, cur.o) : cur.mark };
          out.push(item);
          if (cur.n) byNum[cur.n] = item;
        }
      }
      cur = null;
    };
    const num = s => Number(String(s).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 0x660));
    const fresh = (q, n) => ({ q: q, n: n, o: [], ans: null, mark: -1 });
    L.forEach(x => {
      if (x.row){ flush(); out.push(x.row); return; }
      const s = x.s;
      if (KEYHEAD.test(s)){ flush(); inKey = true; return; }
      if (inKey){
        const re = /([0-9٠-٩]{1,3})\s*[.)\-:–]?\s*([A-Da-dأابجد])(?![^\s,;.])/g;
        let m;
        while ((m = re.exec(s))){ const it = byNum[num(m[1])]; if (it && it.a < 0) it.a = answerIndex(m[2], it.o); }
        return;
      }
      let m;
      if ((m = s.match(ANS))){ if (cur && cur.o.length) cur.ans = m[1]; return; }
      if (cur && (m = s.match(OPT))){
        const i = LETTERS[m[2].toUpperCase()];
        let v = m[3];
        if (m[1] || MARK.test(v)){ cur.mark = i; v = v.replace(MARK, ''); }
        cur.o[i] = clean(v);
        for (let k = 0; k < i; k++) if (!cur.o[k]) cur.o[k] = '';
        return;
      }
      if ((m = s.match(NUM))){ flush(); cur = fresh(m[2], num(m[1])); return; }
      if (!cur){ if (!numbered) cur = fresh(s, 0); return; }
      if (!cur.o.length) cur.q += ' ' + s;
      else if (!numbered || cur.ans !== null){ flush(); if (!numbered) cur = fresh(s, 0); }
      else cur.o[cur.o.length - 1] += ' ' + s;
    });
    flush();
    return out;
  }

   
  function html(markup){
    const doc = new DOMParser().parseFromString(markup, 'text/html');
    const result = [];
    doc.querySelectorAll('table').forEach(tb => {
      result.push.apply(result, rows(Array.from(tb.rows, r => Array.from(r.cells, c => c.textContent))));
      tb.remove();
    });
    const lines = [], L = 'ABCD';
    let n = 0;
    const own = li => { const c = li.cloneNode(true); c.querySelectorAll('ol,ul').forEach(x => x.remove()); return c; };
    const isBold = el => { const b = Array.from(el.querySelectorAll('strong'), x => x.textContent).join(''); return b.trim() && clean(b) === clean(el.textContent); };
    const option = (el, i) => lines.push((isBold(el) ? '*' : '') + L[i] + '. ' + el.textContent);
    function list(el){
      const items = Array.from(el.children).filter(c => c.tagName === 'LI');
      const nested = items.some(li => li.querySelector('ol,ul'));
      const texts = items.map(li => clean(own(li).textContent));
      const looksOptions = !nested && items.length >= 2 && items.length <= 4 && !texts.some(t => /[?؟]$/.test(t) || NUM.test(t) || OPT.test(t));
      if (looksOptions){ items.forEach((li, i) => option(own(li), i)); return; }
      items.forEach(li => {
        const t = clean(own(li).textContent);
        if (t){ if (OPT.test(t) || ANS.test(t)) lines.push(t); else lines.push(NUM.test(t) ? t : (++n) + '. ' + t); }
        const sub = li.querySelector('ol,ul');
        if (sub) Array.from(sub.children).slice(0, 4).forEach((c, i) => {
          const v = own(c);
          if (OPT.test(clean(v.textContent))) lines.push((isBold(v) ? '*' : '') + clean(v.textContent)); else option(v, i);
        });
      });
    }
    Array.from(doc.body.children).forEach(el => {
      if (el.tagName === 'OL' || el.tagName === 'UL') list(el);
      else {
        const c = el.cloneNode(true);
        c.querySelectorAll('br').forEach(b => b.replaceWith('\n'));
        const parts = c.textContent.split('\n');
        parts.forEach(p => {
          const t = clean(p);
          lines.push(parts.length === 1 && OPT.test(t) && isBold(el) ? '*' + t : p);
        });
      }
    });
    return result.concat(text(lines));
  }

  function toLines(list){
    const f = s => clean(s).replace(/\|/g, '/');
    return list.map(x => [f(x.q)].concat(x.o.map(f), [x.a >= 0 ? 'ABCD'[x.a] : '?']).join(' | ')).join('\n');
  }
  return { rows: rows, text: text, html: html, toLines: toLines };
})();
