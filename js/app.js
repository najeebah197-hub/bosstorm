const IS_SCREEN = VIEW === 'screen';
 
const LIB = {
  qr: 'https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js',
  xlsx: 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',
  docx: 'https://cdn.jsdelivr.net/npm/mammoth@1.8.0/mammoth.browser.min.js',
  pdf: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js',
  pdfw: 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js'
};

 
const I18N = {
  ms: {
    pickHero:'Pilih jantina, kemudian pilih watak', lives:'Nyawa', outTitle:'Anda tersungkur!', outSub:'Nyawa habis. Markah anda dikekalkan. Tonton rakan-rakan sehingga tamat.', allDown:'SEMUA TERSUNGKUR!',
    w_axe:'Kapak Perisai Emas',tooSlow:'⏰ Terlalu lambat! Bos menyerang',
    w_katana:'Pedang Teal', w_solar:'Paladin Belati Suria', w_whip:'Pahlawan Cemeti Hijau', w_knight:'Kesatria Api', w_bowv:'Pemanah Ungu', w_bowp:'Pemanah Hijab Ungu', w_pink:'Pedang Merah Jambu', w_mage:'Ahli Sihir Teal', hudClass:'KELAS', waitStu:'Menunggu pelajar…', scrPin:'PIN guru', scrPinNeed:'Masukkan PIN guru untuk mula',
    title:'1 Kelas Lawan 1 Bos', subtitle:'Pilih wira anda dan tumpaskan Bos!', nicknamePh:'Nama anda', boy:'Lelaki', girl:'Perempuan',
    join:'Sertai', rename:'✏️ Tukar nama', saveName:'Simpan', teacher:'Guru', logout:'Keluar', results:'Markah', hello:'Hai, {name}!', waiting:'Menunggu guru menekan Mula…',
    joined:'pelajar sudah join', gcount:'Lelaki: {l} · Perempuan: {p}', combo:'KOMBO', time:'MASA', bossRage:'BOS MENGAMUK!',
    question:'Soalan', loadingQ:'Memuatkan soalan…', correct:'Tepat!', wrong:'Salah! Bos menyerang, nyawa −1', crit:'KRITIKAL!', damage:'markah',
    score:'Markah', rank:'Kedudukan', right:'Betul', wrongs:'Salah', accuracy:'Ketepatan', leaderboard:'Papan Markah', scanToJoin:'Imbas untuk sertai',
    winTitle:'BOS TUMPAS!', winSub:'Hebat! Satu kelas berjaya!', timeUp:'MASA TAMAT!', stopped:'PERMAINAN TAMAT', loseSub:'Bos masih berdiri. Cuba lagi!',
    timeTaken:'Masa', totalCorrect:'Jawapan tepat', maxCombo:'Kombo tertinggi', finalBlow:'Pukulan terakhir', allScores:'Markah semua pemain', name:'Nama',
    yourScore:'Markah anda', waitNext:'Tunggu guru untuk pusingan seterusnya.',
    errName:'Nama mesti 2–16 aksara.', errTaken:'Nama sudah digunakan. Pilih nama lain.', errGender:'Pilih Lelaki atau Perempuan.', errHero:'Pilih watak anda.', errFull:'Bilik permainan sudah penuh.',
    errNet:'Masalah sambungan. Cuba lagi…', kicked:'Anda telah dikeluarkan. Sila sertai semula.', noQ:'Tiada soalan. Sila maklumkan guru.', confirmLeave:'Keluar dari permainan?',
    st_LOBBY:'LOBI', st_PLAYING:'BERTEMPUR', st_WON:'BOS TUMPAS', st_ENDED:'TAMAT',
    tPanel:'Panel Guru', tClose:'Tutup', tPin:'Masukkan PIN guru', tEnter:'Masuk', tWrongPin:'PIN salah.',
    tGame:'Permainan', tSettings:'Tetapan', tQBank:'Soalan', tPlayers:'Markah Pemain', tDuration:'Masa bertempur', minutes:'Minit', minN:'{n} minit', noLimit:'Tiada had masa', custom:'Pilih sendiri…',
    tStart:'▶ MULA', tRestart:'🔄 Main Semula', tStop:'⏹ Tamatkan', tNewSession:'🆕 Sesi Baharu', tSync:'Simpan ke Database', tScreen:'Paparan Projektor', tOpenSheet:'Google Sheet',
    dlXlsx:'Markah (Excel)', dlCsv:'Markah (CSV)', dlAll:'Semua sesi (Excel)', noScores:'Belum ada markah.',
    tHp:'Nyawa Bos (HP)', tDmg:'Markah asas setiap jawapan tepat', tBossName:'Nama Bos', tLang:'Bahasa lalai', tJoinUrl:'Pautan kod QR (kosongkan = automatik)', tNewPin:'PIN baharu (kosong = kekal)', tSave:'Simpan',
    tHpNote:'Panduan: HP ≈ bil. pelajar × bil. soalan seorang × markah asas. Cth: 30 × 8 × 10 = 2400.',
    impTitle:'📂 Muat naik soalan: Excel, Word atau PDF', impHelp:'Soalan akan dipaparkan dalam kotak di bawah untuk disemak. Kemudian tekan "Ganti semua" atau "Tambah".', tpl:'Templat Excel',
    impReading:'Membaca fail…', impDone:'{n} soalan dibaca. Semak, kemudian simpan.', impFix:'{n} soalan dibaca. {bad} tiada jawapan (ditanda "?"): gantikan dengan A, B, C atau D.', impNone:'Tiada soalan dikesan. Gunakan templat Excel atau format: 1. Soalan / A. … / B. … / Jawapan: B. PDF imbasan (gambar) tidak boleh dibaca.', impFail:'Fail tidak dapat dibaca.',
    tQHelp:'Satu soalan setiap baris: Soalan | A | B | C | D | Jawapan', tReplace:'Ganti semua', tAppend:'Tambah', tQCount:'Soalan dalam bank: {n}',
    tQSaved:'Disimpan: {n} soalan. Diabaikan: {bad} baris.', tNoValid:'Tiada baris yang sah. Bank soalan tidak diubah.', tSaved:'Disimpan!', tKick:'Buang',
    tConfirmRestart:'Mulakan pusingan baharu? Markah semasa disimpan dahulu, kemudian diset semula.', tConfirmNew:'Sesi baharu? Semua pemain dikeluarkan (rekod kekal dalam database).',
    tConfirmStop:'Tamatkan permainan sekarang?', tConfirmKick:'Buang {name}?', tConfirmReplace:'Ganti seluruh bank soalan?', tNoQ:'Tambah soalan dahulu.', tNoPlayers:'Belum ada pemain.'
  },
  en: {
    pickHero:'Choose boy or girl, then your hero', lives:'Lives', outTitle:'You are down!', outSub:'No lives left. Your score is kept. Cheer your classmates on.', allDown:'EVERYONE IS DOWN!',
    w_axe:'Golden Axe & Shield',tooSlow:'⏰ Too slow! The Boss attacks',
    w_katana:'Teal Blade', w_solar:'Solar Dagger Paladin', w_whip:'Emerald Whip Warrior', w_knight:'Flame Knight', w_bowv:'Violet Archer', w_bowp:'Violet Hijab Archer', w_pink:'Pink Sword', w_mage:'Teal Mage', w_gold:'Golden Sword', hudClass:'CLASS', waitStu:'Waiting for students…', scrPin:'Teacher PIN', scrPinNeed:'Enter the teacher PIN to start',
    title:'1 Class vs 1 Boss', subtitle:'Pick your hero and defeat the Boss!', nicknamePh:'Your name', boy:'Boy', girl:'Girl',
    join:'Join', rename:'✏️ Change name', saveName:'Save', teacher:'Teacher', logout:'Leave', results:'Scores', hello:'Hi, {name}!', waiting:'Waiting for the teacher to press Start…',
    joined:'students joined', gcount:'Boys: {l} · Girls: {p}', combo:'COMBO', time:'TIME', bossRage:'BOSS ENRAGED!',
    question:'Question', loadingQ:'Loading question…', correct:'Correct!', wrong:'Wrong! The Boss strikes, −1 life', crit:'CRITICAL!', damage:'points',
    score:'Score', rank:'Rank', right:'Correct', wrongs:'Wrong', accuracy:'Accuracy', leaderboard:'Leaderboard', scanToJoin:'Scan to join',
    winTitle:'BOSS DEFEATED!', winSub:'Amazing! The whole class won!', timeUp:'TIME IS UP!', stopped:'GAME OVER', loseSub:'The Boss is still standing. Try again!',
    timeTaken:'Time', totalCorrect:'Correct answers', maxCombo:'Highest combo', finalBlow:'Final blow', allScores:'All player scores', name:'Name',
    yourScore:'Your score', waitNext:'Wait for the teacher to start the next round.',
    errName:'Name must be 2–16 characters.', errTaken:'That name is taken.', errGender:'Choose Boy or Girl.', errHero:'Choose your hero.', errFull:'The game room is full.',
    errNet:'Connection problem. Try again…', kicked:'You were removed. Please join again.', noQ:'No questions. Please tell your teacher.', confirmLeave:'Leave the game?',
    st_LOBBY:'LOBBY', st_PLAYING:'BATTLE', st_WON:'BOSS DEFEATED', st_ENDED:'ENDED',
    tPanel:'Teacher Panel', tClose:'Close', tPin:'Enter teacher PIN', tEnter:'Enter', tWrongPin:'Wrong PIN.',
    tGame:'Game', tSettings:'Settings', tQBank:'Questions', tPlayers:'Player Scores', tDuration:'Battle time', minutes:'Minutes', minN:'{n} minutes', noLimit:'No time limit', custom:'Custom…',
    tStart:'▶ START', tRestart:'🔄 Play Again', tStop:'⏹ End', tNewSession:'🆕 New Session', tSync:'Save to Database', tScreen:'Projector View', tOpenSheet:'Google Sheet',
    dlXlsx:'Scores (Excel)', dlCsv:'Scores (CSV)', dlAll:'All sessions (Excel)', noScores:'No scores yet.',
    tHp:'Boss HP', tDmg:'Base points per correct answer', tBossName:'Boss name', tLang:'Default language', tJoinUrl:'QR code link (blank = automatic)', tNewPin:'New PIN (blank = keep)', tSave:'Save',
    tHpNote:'Tip: HP ≈ students × questions each × base points. E.g. 30 × 8 × 10 = 2400.',
    impTitle:'📂 Upload questions: Excel, Word or PDF', impHelp:'Questions appear in the box below for checking. Then press "Replace all" or "Add".', tpl:'Excel template',
    impReading:'Reading file…', impDone:'{n} questions read. Check, then save.', impFix:'{n} questions read. {bad} have no answer (marked "?"): replace with A, B, C or D.', impNone:'No questions found. Use the Excel template or: 1. Question / A. … / B. … / Answer: B. Scanned (image) PDFs cannot be read.', impFail:'Could not read the file.',
    tQHelp:'One question per line: Question | A | B | C | D | Answer', tReplace:'Replace all', tAppend:'Add', tQCount:'Questions in bank: {n}',
    tQSaved:'Saved: {n} questions. Skipped: {bad} lines.', tNoValid:'No valid lines. The question bank was not changed.', tSaved:'Saved!', tKick:'Remove',
    tConfirmRestart:'Start a new round? Current scores are saved, then reset.', tConfirmNew:'New session? All players are removed (records stay in the database).',
    tConfirmStop:'End the game now?', tConfirmKick:'Remove {name}?', tConfirmReplace:'Replace the whole question bank?', tNoQ:'Add questions first.', tNoPlayers:'No players yet.'
  },
  ar: {
    pickHero:'اختر ولدًا أو بنتًا ثم البطل', lives:'الأرواح', outTitle:'لقد سقطت!', outSub:'انتهت أرواحك. نقاطك محفوظة. شجّع زملاءك.', allDown:'سقط الجميع!',
    w_axe:'الفأس والدرع الذهبي',tooSlow:'⏰ بطيء جدًا! الوحش يهاجم',
    w_katana:'السيف الفيروزي', w_solar:'فارس الخناجر الشمسية', w_whip:'محاربة السوط الزمردي', w_knight:'فارس اللهب', w_bowv:'رامي بنفسجي', w_bowp:'رامية بنفسجية', w_pink:'السيف الوردي', w_mage:'الساحرة الفيروزية', w_gold:'السيف الذهبي', hudClass:'الصف', waitStu:'في انتظار الطلاب…', scrPin:'رمز المعلم', scrPinNeed:'أدخل رمز المعلم للبدء',
    title:'فصل واحد ضد زعيم واحد', subtitle:'اختر بطلك واهزم الزعيم!', nicknamePh:'اسمك', boy:'ولد', girl:'بنت',
    join:'انضم', rename:'✏️ تغيير الاسم', saveName:'حفظ', teacher:'المعلم', logout:'خروج', results:'النقاط', hello:'مرحبًا، {name}!', waiting:'في انتظار المعلم لبدء اللعبة…',
    joined:'طالب انضم', gcount:'الأولاد: {l} · البنات: {p}', combo:'كومبو', time:'الوقت', bossRage:'الزعيم غاضب!',
    question:'السؤال', loadingQ:'جارٍ تحميل السؤال…', correct:'إجابة صحيحة!', wrong:'خطأ! الزعيم يهاجم، −1 روح', crit:'ضربة حرجة!', damage:'نقطة',
    score:'النقاط', rank:'الترتيب', right:'صحيح', wrongs:'خطأ', accuracy:'الدقة', leaderboard:'لوحة المتصدرين', scanToJoin:'امسح الرمز للانضمام',
    winTitle:'هُزم الزعيم!', winSub:'رائع! انتصر الفصل كله!', timeUp:'انتهى الوقت!', stopped:'انتهت اللعبة', loseSub:'الزعيم ما زال واقفًا. حاولوا مرة أخرى!',
    timeTaken:'الوقت', totalCorrect:'الإجابات الصحيحة', maxCombo:'أعلى كومبو', finalBlow:'الضربة القاضية', allScores:'نقاط جميع اللاعبين', name:'الاسم',
    yourScore:'نقاطك', waitNext:'انتظر المعلم لبدء الجولة التالية.',
    errName:'يجب أن يتكون الاسم من 2 إلى 16 حرفًا.', errTaken:'هذا الاسم مستخدم.', errGender:'اختر ولد أو بنت.', errHero:'اختر بطلك.', errFull:'غرفة اللعبة ممتلئة.',
    errNet:'مشكلة في الاتصال. حاول مرة أخرى…', kicked:'تمت إزالتك. انضم من جديد.', noQ:'لا توجد أسئلة. أخبر المعلم.', confirmLeave:'هل تريد الخروج؟',
    st_LOBBY:'الانتظار', st_PLAYING:'المعركة', st_WON:'هُزم الزعيم', st_ENDED:'انتهت',
    tPanel:'لوحة المعلم', tClose:'إغلاق', tPin:'أدخل الرقم السري', tEnter:'دخول', tWrongPin:'الرقم السري غير صحيح.',
    tGame:'اللعبة', tSettings:'الإعدادات', tQBank:'الأسئلة', tPlayers:'نقاط اللاعبين', tDuration:'وقت المعركة', minutes:'دقائق', minN:'{n} دقائق', noLimit:'بلا حد زمني', custom:'وقت آخر…',
    tStart:'▶ ابدأ', tRestart:'🔄 العب مرة أخرى', tStop:'⏹ إنهاء', tNewSession:'🆕 جلسة جديدة', tSync:'حفظ في قاعدة البيانات', tScreen:'شاشة العرض', tOpenSheet:'جدول Google',
    dlXlsx:'النقاط (Excel)', dlCsv:'النقاط (CSV)', dlAll:'كل الجلسات (Excel)', noScores:'لا توجد نقاط بعد.',
    tHp:'صحة الزعيم', tDmg:'النقاط الأساسية لكل إجابة صحيحة', tBossName:'اسم الزعيم', tLang:'اللغة الافتراضية', tJoinUrl:'رابط رمز QR (فارغ = تلقائي)', tNewPin:'رقم سري جديد (فارغ = بلا تغيير)', tSave:'حفظ',
    tHpNote:'نصيحة: الصحة ≈ عدد الطلاب × عدد الأسئلة × النقاط الأساسية.',
    impTitle:'📂 تحميل الأسئلة: Excel أو Word أو PDF', impHelp:'تظهر الأسئلة في المربع أدناه للمراجعة، ثم اضغط "استبدال الكل" أو "إضافة".', tpl:'قالب Excel',
    impReading:'جارٍ قراءة الملف…', impDone:'تمت قراءة {n} سؤال. راجع ثم احفظ.', impFix:'تمت قراءة {n} سؤال. {bad} بلا إجابة (علامة "?"): ضع A أو B أو C أو D.', impNone:'لم يتم العثور على أسئلة. استخدم قالب Excel.', impFail:'تعذرت قراءة الملف.',
    tQHelp:'سؤال واحد في كل سطر: السؤال | أ | ب | ج | د | الإجابة', tReplace:'استبدال الكل', tAppend:'إضافة', tQCount:'عدد الأسئلة: {n}',
    tQSaved:'تم الحفظ: {n} سؤال. تم تجاهل: {bad} سطر.', tNoValid:'لا توجد أسطر صالحة. لم يتغير بنك الأسئلة.', tSaved:'تم الحفظ!', tKick:'إزالة',
    tConfirmRestart:'بدء جولة جديدة؟', tConfirmNew:'بدء جلسة جديدة؟ سيتم إخراج جميع اللاعبين.', tConfirmStop:'إنهاء اللعبة الآن؟',
    tConfirmKick:'إزالة {name}؟', tConfirmReplace:'استبدال بنك الأسئلة بالكامل؟', tNoQ:'أضف أسئلة أولًا.', tNoPlayers:'لا يوجد لاعبون بعد.'
  }
};

 
const $ = s => document.querySelector(s);
const $$ = s => Array.prototype.slice.call(document.querySelectorAll(s));
const store = {
  get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
  set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} },
  del(k){ try{ localStorage.removeItem(k); }catch(e){} }
};
 
const YT_ID = '78NXvS_Eqbk';   
const SND = {
  ctx: null, last: {},
  on: store.get('kb_snd') !== null ? store.get('kb_snd') === '1' : VIEW !== 'screen',   
  ac(){
    try {
      if (!this.ctx){ const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; this.ctx = new A(); }
      if (this.ctx.state === 'suspended') this.ctx.resume();
    } catch(e) { return null; }
    return this.ctx;
  },
  tone(f, d, type, v, to, at){
    const x = this.ac(); if (!x) return;
    const t0 = x.currentTime + (at || 0), o = x.createOscillator(), g = x.createGain();
    o.type = type || 'square'; o.frequency.setValueAtTime(f, t0);
    if (to) o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t0 + d);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v || .15, t0 + .012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g); g.connect(x.destination); o.start(t0); o.stop(t0 + d + .03);
  },
  noise(d, v, f, kind, at){
    const x = this.ac(); if (!x) return;
    const n = Math.max(1, Math.floor(x.sampleRate * d)), buf = x.createBuffer(1, n, x.sampleRate), a = buf.getChannelData(0);
    for (let i = 0; i < n; i++) a[i] = (Math.random()*2 - 1) * (1 - i/n);
    const s = x.createBufferSource(), fl = x.createBiquadFilter(), g = x.createGain(), t0 = x.currentTime + (at || 0);
    s.buffer = buf; fl.type = kind || 'lowpass'; fl.frequency.value = f || 1200;
    g.gain.setValueAtTime(v || .2, t0); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    s.connect(fl); fl.connect(g); g.connect(x.destination); s.start(t0);
  },
  mus: { timer: null, next: 0, step: 0 },
  yt: { p: null, ready: false, failed: false, playing: false, tries: 0 },
  ytLoad(){
    const y = this.yt;
    if (y.p || y.failed) return;
    y.p = 'loading';
    const box = document.createElement('div');
    box.id = 'ytBox'; box.innerHTML = '<div id="ytMount"></div>';
    document.body.appendChild(box);
    window.onYouTubeIframeAPIReady = () => {
      try {
        y.p = new YT.Player('ytMount', { width: '200', height: '113', videoId: YT_ID,
          playerVars: { controls: 0, loop: 1, playlist: YT_ID, playsinline: 1, disablekb: 1, rel: 0, modestbranding: 1 },
          events: {
            onReady: () => { y.ready = true; try { y.p.setVolume(70); } catch(e) {} if (y.want) this.ytPlay(true); },
            onStateChange: e => { y.playing = e.data === 1; if (e.data === 1){ y.started = true; this.musicOn(false, true); } },
            onError: () => { y.failed = true; y.playing = false; musicSync(); }
          } });
      } catch(e) { y.failed = true; y.p = null; }
    };
    const s = document.createElement('script');
    s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { y.failed = true; y.p = null; musicSync(); };
    document.head.appendChild(s);
    setTimeout(() => { if (!y.playing && y.want){ y.failed = true; musicSync(); } }, 9000);   
  },
  ytPlay(on){
    const y = this.yt; y.want = on;
    if (on){ this.ytLoad(); }
    if (!y.ready || !y.p || y.p === 'loading') return;
    try { on ? y.p.playVideo() : y.p.pauseVideo(); } catch(e) {}
    document.getElementById('ytBox').classList.toggle('on', on);
  },
  musicOn(want, onlyStopSynth){
    const m = this.mus;
    if (onlyStopSynth){ if (m.timer){ clearInterval(m.timer); m.timer = null; } return; }
    if (!this.yt.failed){ this.ytPlay(!!(want && this.on)); if (!want || !this.on){ if (m.timer){ clearInterval(m.timer); m.timer = null; } } return; }
    if (!want || !this.on){ if (m.timer){ clearInterval(m.timer); m.timer = null; } return; }
    if (m.timer) return;
    const x = this.ac(); if (!x) return;
    m.next = x.currentTime + .1; m.step = 0;
    const BASS = [55,55,0,55,65,0,55,0,49,49,0,49,58,0,49,0], LEAD = [220,262,330,262,220,262,392,330,196,247,294,247,196,247,349,294];
    m.timer = setInterval(() => {
      while (m.next < x.currentTime + .45){
        const at = m.next - x.currentTime, i = m.step % 16;
        if (BASS[i]) this.tone(BASS[i], .17, 'square', .045, 0, at);
        if (i % 4 === 0) this.tone(130, .14, 'sine', .13, 42, at);
        if (i % 4 === 2) this.noise(.05, .05, 5000, 'highpass', at);
        if (i % 2 === 1) this.noise(.03, .025, 7000, 'highpass', at);
        if (i % 2 === 0) this.tone(LEAD[i], .12, 'sawtooth', .022, 0, at);
        m.next += .19; m.step++;
      }
    }, 90);
  },
  seq(notes, type, step, v, len){ notes.forEach((n, i) => this.tone(n, len || step*1.4, type || 'square', v || .12, 0, i*step)); },
  play(name){
    const T = this.tone.bind(this), N = this.noise.bind(this);
    switch (name){
      case 'click': T(720, .05, 'square', .07); T(1080, .05, 'square', .05, 0, .03); break;
      case 'round': T(110, .5, 'sawtooth', .2, 80); T(165, .5, 'sawtooth', .12, 120); break;
      case 'fight': this.seq([392, 523, 659, 784], 'square', .09, .13); N(.35, .2, 3000, 'highpass', .25); T(98, .5, 'sawtooth', .2, 60, .3); break;
      case 'slash': N(.16, .22, 3500, 'highpass'); T(900, .12, 'triangle', .08, 250); break;
      case 'hit': T(190, .14, 'sawtooth', .22, 55); N(.12, .25, 1400); break;
      case 'bow': T(520, .14, 'triangle', .14, 180); N(.14, .08, 2500, 'highpass', .02); break;
      case 'magic': T(380, .25, 'sine', .15, 1100); T(760, .25, 'sine', .08, 1600, .04); break;
      case 'hurt': N(.3, .3, 700); T(120, .3, 'sawtooth', .22, 40); break;
      case 'slam': T(80, .45, 'sine', .4, 28); N(.4, .35, 500); T(60, .3, 'square', .12, 30, .05); break;
      case 'ko': this.seq([494, 392, 294, 196], 'square', .13, .13); break;
      case 'bossdown': T(210, .9, 'sawtooth', .25, 35); N(.7, .3, 600, 'lowpass', .1); break;
      case 'correct': this.seq([523, 659, 784], 'sine', .07, .16); break;
      case 'wrong': T(230, .3, 'sawtooth', .15, 110); T(170, .35, 'square', .08, 80, .1); break;
      case 'tick': T(1000, .06, 'square', .08); break;
      case 'win': this.seq([523, 659, 784, 1047, 784, 1047, 1319], 'square', .13, .14, .3); T(131, 1.1, 'triangle', .2, 0, .02); break;
      case 'lose': this.seq([392, 370, 330, 294, 262, 196], 'triangle', .26, .2, .5); break;
    }
  }
};
function sfx(name){
  if (!SND.on) return;
  const now = Date.now();
  if (SND.last[name] && now - SND.last[name] < 60) return;
  SND.last[name] = now;
  try { SND.play(name); } catch(e) {}
}
function musicSync(){ if (!IS_SCREEN) return;   
  if (SND.yt.failed) SND.ytPlay(false); SND.musicOn(!!(S.st && S.st.status === 'PLAYING' && !document.hidden)); }
document.addEventListener('visibilitychange', () => musicSync());
function paintSnd(){
  const b = document.getElementById('btnSnd'); if (!b) return;
  b.textContent = SND.on ? '🔊' : '🔇';
  b.classList.toggle('pulse', !SND.on && VIEW === 'screen');
}
const S = {
  lang: store.get('kb_lang') || 'ms', userLang: !!store.get('kb_lang'),
  pid: store.get('kb_pid'), token: store.get('kb_token'), name: store.get('kb_name'), g: store.get('kb_g'),
  h: store.get('kb_h') === null ? null : Number(store.get('kb_h')), lives:{}, pending:{}, band:null, sawPlaying:false, endAt:0,
  st:null, session:null, ver:-1, lastSeq:null, combo:0, offset:0,
  q:null, busy:false, loadingQ:false, wasIn:false, endKey:null, endClosed:false,
  pin:null, td:null, tTimer:null, pollTimer:null, netFail:0, squad:[], zeroPolled:null, missing:0
};

function el(tag, cls, text){ const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
function t(k, vars){
  let s = (I18N[S.lang] && I18N[S.lang][k]) || I18N.ms[k] || k;
  if (vars) Object.keys(vars).forEach(v => { s = s.split('{'+v+'}').join(vars[v]); });
  return s;
}
function run(fn){
  const args = Array.prototype.slice.call(arguments, 1);
  return new Promise((res, rej) => {
    let done = false;
    const to = setTimeout(() => { if (!done){ done = true; rej(new Error('TIMEOUT')); } }, fn === 'downloadScores' || fn === 'saveQuestions' ? 90000 : 20000);
    const ok = v => { if (!done){ done = true; clearTimeout(to); res(v); } };
    const bad = e => { if (!done){ done = true; clearTimeout(to); rej(e); } };
    callApi(fn, args).then(ok, bad);
  });
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
 
async function runRetry(){
  for (let i = 0; ; i++){
    try {
      const r = await run.apply(null, arguments);
      if (r && r.err === 'BUSY' && i < 4){ await sleep(300 * (i + 1) + Math.random() * 700); continue; }
      return r;
    }
    catch(e){ if (i >= 3) throw e; await sleep(500 * (i + 1) + Math.random() * 900); }
  }
}
let toastT;
function toast(msg){ const e=$('#toast'); e.textContent=msg; e.classList.add('show'); clearTimeout(toastT); toastT=setTimeout(()=>e.classList.remove('show'),3200); }
function retrigger(e, cls){ e.classList.remove(cls); void e.offsetWidth; e.classList.add(cls); }
function letter(i){ return (S.lang==='ar' ? ['أ','ب','ج','د'] : ['A','B','C','D'])[i]; }
function fmtTime(sec){ sec=Math.max(0,Math.ceil(sec)); const m=Math.floor(sec/60), s=sec%60; return m+':'+(s<10?'0':'')+s; }
const MAX_LIVES = 3;
 
const HEROES = {
  L: [ { w:'katana', n:'katana', c:'#2fe0ea', i:'⚔️', m:1 }, { w:'great', n:'knight', c:'#ff4a2f', i:'🗡️', m:1 }, { w:'bow', n:'bowv', c:'#a855f7', i:'🏹' }, { w:'axe', n:'axe', c:'#ffcf3f', i:'🪓', m:1 }, { w:'dagger', n:'solar', c:'#ffb02e', i:'🗡️', m:1 } ],
  P: [ { w:'bow', n:'bowp', c:'#a855f7', i:'🏹' }, { w:'sword', n:'pink', c:'#ff2d9a', i:'⚔️', m:1 }, { w:'staff', n:'mage', c:'#2fe0d0', i:'🔮' }, { w:'axe', n:'axe', c:'#ffcf3f', i:'🪓', m:1 }, { w:'whip', n:'whip', c:'#9cff3a', i:'🌿', m:1 } ]
};
const hero = (g, h) => HEROES[g === 'P' ? 'P' : 'L'][h || 0];
const art = (g, h) => (g === 'P' ? 'girl' : 'boy') + (h ? h : '');
const kind = g => g === 'P' ? 'girl' : 'boy';
const hearts = l => l > 0 ? '❤'.repeat(l) : '✖';

function applyLang(){
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang==='ar' ? 'rtl' : 'ltr';
  $$('[data-i]').forEach(e => { e.textContent = t(e.dataset.i); });
  $$('[data-ph]').forEach(e => { e.placeholder = t(e.dataset.ph); });
  $$('#langs button').forEach(b => b.classList.toggle('on', b.dataset.lang===S.lang));
  document.title = t('title');
  fillDurations();
  renderPicker();
  if (S.st) renderAll(S.st);
  if (S.q && !S.busy) renderQ(S.q);
  if (S.td) tRender(S.td, false);
}

function show(id){
  ['vLogin','vLobby','vPlay'].forEach(x => $('#'+x).classList.toggle('hidden', x!==id));
  $('#arena').classList.toggle('hidden', id==='vLogin');
  $('#btnLeave').classList.toggle('hidden', !S.pid);
}

 
const SPOTS_SCREEN = [[35,3,42],[21,3,42],[7,3,42],[49,3,38],[42,28,33],[28,28,33],[14,28,33],[55,28,30]];
const POSES = ['idle','run','atk','down'];
const wait = ms => new Promise(r => setTimeout(r, ms));
const meta = (key, pose) => ((ASET.meta || {})[key] || {})[pose] || [1, 50, .5];

function setPose(n, p){
  n._pose = p;
  n.classList.remove('pose-idle','pose-run','pose-atk','pose-down');
  n.classList.add('pose-' + p);
}
 
function buildPoses(f, key){
  const body = f.querySelector('.body');
  POSES.forEach(pose => {
    const src = ASET[key + '_' + pose];
    if (!src) return;
    const m = meta(key, pose);
    const img = el('img', 'p-' + pose); img.alt = ''; img.src = src;
    img.style.height = m[0] * 100 + '%';
    img.style.setProperty('--tx', '-' + m[1] + '%');
    if (pose === 'idle') img.style.animationDelay = (-Math.random()*2.4) + 's';
    body.appendChild(img);
  });
  f._seq = 0;
  setPose(f, 'idle');
}
 
function mv(node, to, ms, ease, mid){
  const body = node.querySelector('.body');
  const from = getComputedStyle(body).transform;
  body.getAnimations().forEach(a => a.cancel());
  body.style.transform = to;
  body.animate([{ transform: from }].concat(mid || [], [{ transform: to }]), { duration: ms, easing: ease || 'ease-out' });
}
function stopMoves(node){ node.querySelector('.body').getAnimations().forEach(a => a.cancel()); }
 
function clampDx(node, dx){
  const img = node.querySelector('.p-down'), W = $('#arena').clientWidth;
  const half = img ? img.getBoundingClientRect().width / 2 : 0;
  return Math.round(Math.max(half + 4 - node.offsetLeft, Math.min(W - half - 4 - node.offsetLeft, dx)) * 1);
}

function makeHero(p, x, y, size, isMe){
  const f = el('div', 'fighter ' + kind(p.g) + (isMe ? ' me' : ''));
  f.style.left = x + '%'; f.style.bottom = y + '%'; f.style.height = size + '%';
  f._z = y > 15 ? 3 : 5; f.style.zIndex = f._z;
  f.appendChild(el('div','shadow'));
  f.appendChild(el('div','body'));
  buildPoses(f, art(p.g, p.h));
  const tag = el('div','tag'); tag.dir = 'auto'; f.appendChild(tag);
  return f;
}

 
function setSquad(list){
  const box = $('#heroes');
  while (S.squad.length > list.length) S.squad.pop().node.remove();
  list.forEach((p, i) => {
    const key = p.n + '|' + p.g + '|' + (p.h || 0);
    const old = S.squad[i];
    if (old && old.key === key) return;
    const spot = IS_SCREEN ? SPOTS_SCREEN[i] : [20, 4, 52];
    const node = makeHero(p, spot[0], spot[1], spot[2], !IS_SCREEN);
    if (old) old.node.replaceWith(node); else box.appendChild(node);
    S.squad[i] = { key: key, n: p.n, g: p.g, h: p.h || 0, node: node, used: 0 };
  });
  S.squad.forEach(syncHero);
}

 
function syncHero(x){
  const lives = S.lives[x.n] === undefined ? MAX_LIVES : S.lives[x.n];
  const node = x.node;
  if (node._falling || S.pending[x.n]) return;
  node.querySelector('.tag').textContent = x.n + ' ' + hearts(lives);
  if (lives <= 0 && !node.classList.contains('out')){
    node._seq++; stopMoves(node);
    node.classList.add('down', 'out', 'gone');
    setPose(node, 'down');
    const dx = clampDx(node, -node.offsetWidth - 20);
    node.querySelector('.body').style.transform = 'translate(' + dx + 'px,0)';
  } else if (lives > 0 && node.classList.contains('down')){
    node.classList.remove('down', 'out', 'gone');
    setPose(node, 'idle');
    node.querySelector('.body').style.transform = '';
  }
}

function squadFor(f){
  const found = S.squad.find(x => x.n === f.n);
  if (found) return found;
  const free = S.squad.filter(x => !x.node._falling && !S.pending[x.n]).sort((a, b) => (b.node.classList.contains('out') - a.node.classList.contains('out')) || (a.used - b.used))[0];
  if (!free) return null;
  setSquad(S.squad.map(x => x === free ? { n: f.n, g: f.g, h: f.h } : { n: x.n, g: x.g, h: x.h }));
  return S.squad.find(x => x.n === f.n);
}

function arenaBox(){ return $('#arena').getBoundingClientRect(); }
 
function feet(node){
  const a = arenaBox();
  return { x: node.offsetLeft, y: node.offsetTop + node.offsetHeight, h: node.offsetHeight, W: a.width, H: a.height };
}
function fxAdd(cls, x, y, ms, color){
  const e = el('div', 'fx ' + cls);
  e.style.left = x + 'px'; e.style.top = y + 'px';
  if (color) e.style.setProperty('--c', color);
  $('#fxLayer').appendChild(e);
  if (ms) setTimeout(() => e.remove(), ms);
  return e;
}
function popup(x, y, cls, main, sub){
  const p = el('div', 'pop ' + cls, main);
  p.style.left = x + 'px'; p.style.top = y + 'px';
  if (sub){ const s = el('small', '', sub); s.dir = 'auto'; p.appendChild(s); }
  $('#fxLayer').appendChild(p);
  setTimeout(() => p.remove(), 1400);
}
function fly(cls, from, to, ms, color, done){
  const shot = fxAdd(cls, from.x, from.y, 0, color);
  const ang = cls.indexOf('arrow') === 0 ? Math.atan2(to.y - from.y, to.x - from.x) : 0;
  shot.animate([
    { transform:'translate(0,0) rotate(' + ang + 'rad) scale(.7)' },
    { transform:'translate(' + (to.x-from.x) + 'px,' + (to.y-from.y) + 'px) rotate(' + ang + 'rad) scale(1.15)' }
  ], { duration: ms, easing:'ease-in', fill:'forwards' }).onfinish = () => { shot.remove(); done(); };
}
function dust(x, y, n){
  for (let i = 0; i < (n || 3); i++){
    const d = fxAdd('dust', x + (Math.random()-.5)*40, y - 4, 520);
    d.animate([{ transform:'translate(0,0) scale(.4)', opacity:.8 }, { transform:'translate(' + ((Math.random()-.5)*70) + 'px,-26px) scale(1.5)', opacity:0 }], { duration: 500 });
  }
}
 
function slashFx(w, color, x, y, size, i){
  const sw = fxAdd('swing', x, y, 300, color);
  sw.style.width = sw.style.height = size + 'px';
  sw.style.margin = (-size/2) + 'px 0 0 ' + (-size/2) + 'px';
  const a = (i % 2 ? 1 : -1);
  sw.animate([
    { transform:'rotate(' + (-90*a - 30) + 'deg) scale(.6)', opacity:.2 },
    { transform:'rotate(' + (70*a) + 'deg) scale(1.15)', opacity:1 }
  ], { duration: 260, easing:'ease-in', fill:'forwards' });
  const sp = fxAdd('spark', x + (Math.random()-.5)*30, y + (Math.random()-.5)*50, 260, color);
  sp.animate([{ transform:'scale(.2) rotate(0deg)', opacity:1 }, { transform:'scale(1.3) rotate(50deg)', opacity:0 }], { duration: 260 });
}

 
function bossHit(hr, crit, last, dmg, name, to){
  const boss = $('#bossF');
  sfx('hit');
  retrigger(boss, 'hit');
  setTimeout(() => boss.classList.remove('hit'), 380);
  fxAdd('burst', to.x, to.y, 480, crit ? '#ffcf3f' : hr.c);
  if (last){
    retrigger($('#arena'), 'quake');
    popup(to.x - 30 + Math.random()*60, to.y - 50, crit ? 'crit' : '', (crit ? '💥 ' : '') + '-' + dmg, (crit ? t('crit') + ' ' : '') + (name || ''));
  }
}

 
async function heroAttack(g, h, node, dmg, crit, name){
  if ($('#arena').classList.contains('hidden') || (node && node.classList.contains('down'))) return;
  const hr = hero(g, h), a = arenaBox(), boss = $('#bossF'), b = feet(boss);
  const to = { x: b.x - b.h*0.1, y: b.y - b.h*(0.42 + Math.random()*0.25) };
  const shotClass = hr.w === 'staff' ? 'orb' : hr.w === 'bow' ? 'arrow' : null;
  if (!node){
    sfx(hr.w === 'staff' ? 'magic' : hr.m ? 'slash' : 'bow');
    fly(shotClass || 'wave', { x: a.width*0.03, y: a.height*(0.45 + Math.random()*0.3) }, to, 340, hr.c, () => { bossHit(hr, crit, true, dmg, name, to); if (crit) bossFall(false); });
    return;
  }
  const tk = ++node._seq, live = () => node._seq === tk;
  const p = feet(node), body = node.querySelector('.body');
  node._busy = true;
  node.style.zIndex = 7;
  const done = () => { if (!live()) return; setPose(node, 'idle'); node.style.zIndex = node._z; node._busy = false; };
  if (hr.m){
    const stop = b.x - b.h*0.36 - p.h*0.5;
    const reach = Math.max(0, stop - p.x);
    setPose(node, 'run');
    mv(node, 'translate(' + reach + 'px,0)', 380, 'cubic-bezier(.5,0,.9,.6)');
    dust(p.x, p.y, 3);
    await wait(380); if (!live()) return;
    setPose(node, 'atk');
    mv(node, 'translate(' + (reach + 18) + 'px,0)', 110, 'ease-out');
    const hits = 3;
    for (let i = 0; i < hits; i++){
      if (i) await wait(150);
      if (!live()) return;
      const sx = to.x - b.h*0.12 + Math.random()*20, sy = to.y + (Math.random()-.5)*40;
      slashFx(hr.w, hr.c, sx, sy, p.h*0.7, i); sfx('slash');
      bossHit(hr, crit && i === hits - 1, i === hits - 1, dmg, name, { x: sx, y: sy });
    }
    if (crit) bossFall(false);
    await wait(260); if (!live()) return;
    setPose(node, 'idle');
    mv(node, 'translate(0,0)', 480, 'ease-in-out', [{ transform:'translate(' + reach*0.5 + 'px,' + (-p.h*0.3) + 'px)', offset:.5 }]);
    await wait(480);
    done();
  } else {
    setPose(node, 'atk');
    mv(node, 'translate(0,0)', 800, 'ease-out', [{ transform:'translate(-10px,-' + p.h*0.05 + 'px)', offset:.2 }, { transform:'translate(14px,-' + p.h*0.08 + 'px)', offset:.5 }]);
    const shots = 3;
    for (let i = 0; i < shots; i++){
      if (i) await wait(170);
      if (!live()) return;
      const last = i === shots - 1, tt = { x: to.x, y: to.y + (Math.random()-.5)*50 };
      sfx(hr.w === 'staff' ? 'magic' : 'bow');
      fly(shotClass || 'wave', { x: p.x + p.h*0.42, y: p.y - p.h*0.62 }, tt, 280, hr.c, () => { bossHit(hr, crit && last, last, dmg, name, tt); if (crit && last) bossFall(false); });
    }
    await wait(560); if (!live()) return;
    done();
  }
}

 
async function knockDown(node, lives){
  const tk = ++node._seq, live = () => node._seq === tk;
  node._falling = true; node._busy = false;
  node.classList.remove('attacking');
  node.style.zIndex = 7;
  const p = feet(node), W = p.W;
  const cur = (new DOMMatrix(getComputedStyle(node.querySelector('.body')).transform)).m41 || 0;
  node.classList.add('hurt');
  sfx('slam'); sfx('hurt');
  stopMoves(node);
  fxAdd('burst', p.x + cur, p.y - p.h*0.5, 480, '#ff5a2f');
  retrigger($('#arena'), 'quake');
  await wait(130); if (!live()) return;
  node.classList.remove('hurt');
  setPose(node, 'down'); node.classList.add('down');
  const dx = clampDx(node, cur - W*0.07);
  mv(node, 'translate(' + dx + 'px,0)', 680, 'ease-in', [
    { transform:'translate(' + (cur - W*0.025) + 'px,' + (-p.h*0.62) + 'px) rotate(-14deg)', offset:.42 },
    { transform:'translate(' + (cur + (dx - cur)*0.8) + 'px,' + (-p.h*0.12) + 'px) rotate(6deg)', offset:.8 }
  ]);
  popup(p.x, p.y - p.h*0.85, 'miss', '💔 −1');
  const tag = node.querySelector('.tag');
  tag.textContent = tag.textContent.replace(/\s*[❤✖]+$/, '') + ' ' + hearts(lives);
  await wait(690); if (!live()) return;
  dust(p.x + dx, p.y, 5);
  retrigger($('#arena'), 'quake');
  body_bounce(node, dx);
  if (lives <= 0){
    node.classList.add('out'); node._falling = false; node.style.zIndex = node._z;
    const ko = fxAdd('ko', p.x + dx, p.y - p.h*0.55, 1500);
    ko.textContent = 'K.O.'; sfx('ko');
    await wait(1500); if (!live()) return;
    node.classList.add('gone');          
    return;
  }
  const stars = fxAdd('stars', p.x + dx, p.y - p.h*0.5, 1300); stars.textContent = '💫⭐';
  await wait(1500); if (!live()) return;
  setPose(node, 'idle');
  mv(node, 'translate(0,0)', 560, 'ease-out', [{ transform:'translate(' + dx*0.4 + 'px,' + (-p.h*0.2) + 'px)', offset:.5 }]);
  node.classList.remove('down');
  await wait(560); if (!live()) return;
  node._falling = false; node.style.zIndex = node._z;
}
function body_bounce(node, dx){
  node.querySelector('.body').animate([{ transform:'translate(' + dx + 'px,0)' }, { transform:'translate(' + dx + 'px,-12px)', offset:.4 }, { transform:'translate(' + dx + 'px,0)' }], { duration: 260 });
}

 
async function bossStrike(node, lives){
  const boss = $('#bossF'), arena = $('#arena');
  if (arena.classList.contains('hidden') || !node || node.classList.contains('down')) return;
  node._falling = true;
  const b = feet(boss), p = feet(node);
  if (boss._busy || boss._down){          
    fly('fireball', { x: b.x - b.h*0.2, y: b.y - b.h*0.65 }, { x: p.x, y: p.y - p.h*0.5 }, 420, null, () => knockDown(node, lives));
    return;
  }
  const tk = ++boss._seq, live = () => boss._seq === tk;
  boss._busy = true;
  boss.style.zIndex = 6;
  const dx = Math.min(0, p.x + b.h*0.42 + p.h*0.18 - b.x);
  const dy = p.y - b.y;
  setPose(boss, 'run');
  mv(boss, 'translate(' + dx + 'px,' + dy + 'px)', 520, 'cubic-bezier(.45,0,.85,.55)');
  dust(b.x, b.y, 3);
  await wait(520); if (!live()) return;
  setPose(boss, 'atk');
  mv(boss, 'translate(' + (dx - 14) + 'px,' + dy + 'px)', 120, 'ease-out');
  await wait(230); if (!live()) return;
  fxAdd('shock', p.x + 20, p.y - 4, 700);
  fxAdd('slamfx', b.x + dx - b.h*0.3, b.y + dy - b.h*0.1, 500);
  knockDown(node, lives);
  await wait(620); if (!live()) return;
  setPose(boss, 'idle');
  mv(boss, 'translate(0,0)', 560, 'ease-in-out', [{ transform:'translate(' + dx*0.5 + 'px,' + (dy*0.5 - b.h*0.24) + 'px)', offset:.5 }]);
  await wait(560); if (!live()) return;
  boss.style.zIndex = ''; boss._busy = false;
}

 
function bossFall(forGood){
  const boss = $('#bossF');
  if (boss._busy && !forGood) return;
  if (boss._down){ if (forGood){ boss._forGood = true; boss.classList.add('dead'); } return; }
  boss._seq++; boss._busy = false;
  boss._down = true; boss._forGood = forGood;
  boss.classList.add('knocked');
  const b = feet(boss);
  const cur = (new DOMMatrix(getComputedStyle(boss.querySelector('.body')).transform)).m41 || 0;
  stopMoves(boss);
  setPose(boss, 'down');
  boss._sc = .8;
  const dx = clampDx(boss, cur + b.W*0.04);
  mv(boss, 'translate(' + dx + 'px,0)', 760, 'ease-in', [
    { transform:'translate(' + (cur + 18) + 'px,' + (-b.h*0.3) + 'px) rotate(10deg)', offset:.4 },
    { transform:'translate(' + (cur + (dx-cur)*0.8) + 'px,' + (-b.h*0.08) + 'px) rotate(-4deg)', offset:.8 }
  ]);
  setTimeout(() => { if (boss._down){ sfx('bossdown'); retrigger($('#arena'), 'quake'); fxAdd('shock', b.x + dx, b.y - 6, 700); dust(b.x + dx, b.y, 6); } }, 760);
  if (forGood){ boss.classList.add('dead'); return; }
  clearTimeout(boss._up);
  boss._up = setTimeout(() => {
    if (boss._forGood) return;
    mv(boss, 'translate(0,0)', 600, 'ease-out');
    bossStand(true);
  }, 1900);
}
function bossStand(keepMove){
  const boss = $('#bossF');
  clearTimeout(boss._up);
  boss._down = false; boss._forGood = false; boss._sc = 1;
  setPose(boss, 'idle');
  if (!keepMove){ stopMoves(boss); boss.querySelector('.body').style.transform = ''; }
  boss.classList.remove('dead', 'knocked');
}

 
function flourish(node, ms){
  if (!node || node._busy || node._falling || node.classList.contains('down')) return;
  node._busy = true;
  const h = node.offsetHeight;
  setPose(node, 'atk');
  mv(node, 'translate(0,0)', ms, 'ease-out', [{ transform:'translate(10px,' + (-h*0.07) + 'px)', offset:.4 }]);
  setTimeout(() => { if (!node._falling){ setPose(node, 'idle'); } node._busy = false; }, ms);
}
 
function ambient(){
  const st = S.st, boss = $('#bossF');
  if (!st || st.status !== 'LOBBY' || document.hidden || $('#arena').classList.contains('hidden') || !S.squad.length) return;
  flourish(S.squad[Math.random()*S.squad.length|0].node, 900);
  if (Math.random() < .35 && !boss._busy && !boss._down) flourish(boss, 1000);
}

 
function banner(text, cls, ms){
  const b = $('#banner');
  b.textContent = text; b.className = 'banner ' + (cls || '');
  retrigger(b, 'show');
  clearTimeout(b._t);
  b._t = setTimeout(() => b.classList.remove('show'), ms || 1100);
}
function roundIntro(){
  banner('ROUND 1', 'r1', 1000); sfx('round');
  setTimeout(() => { banner('FIGHT!', 'fight', 1000); sfx('fight'); }, 1050);
}

 
function setPort(elx, key){
  if (elx._pk === key) return;
  elx._pk = key;
  const m = meta(key, 'idle');
  elx.style.backgroundImage = ASET[key + '_idle'] ? 'url(' + ASET[key + '_idle'] + ')' : 'none';
  elx.style.backgroundPosition = m[1] + '% 0%';
}
function renderHud(st){
  const pl = $('#plFill');
  if (IS_SCREEN){
    const total = st.players || 0, alive = st.alive === undefined ? total : st.alive;
    const pct = total ? alive/total*100 : 100;
    $('#pName').textContent = t('hudClass');
    pl.style.width = pct + '%';
    pl.className = 'fill ' + (pct>50 ? 'g' : pct>20 ? 'y' : 'r');
    $('#plTxt').textContent = '🛡 ' + alive + ' / ' + total;
    $('#plPort').classList.add('hidden');
  } else {
    const l = st.me ? st.me.lives : MAX_LIVES;
    $('#pName').textContent = S.name || '';
    pl.style.width = (l/MAX_LIVES*100) + '%';
    pl.className = 'fill ' + (l >= 3 ? 'g' : l === 2 ? 'y' : 'r');
    $('#plTxt').textContent = l > 0 ? '❤'.repeat(l) : 'K.O.';
    $('#plPort').classList.remove('hidden');
    setPort($('#plPort'), art((st.me && st.me.g) || S.g || 'L', st.me ? st.me.h : S.h || 0));
  }
}

 
async function poll(){
  if (S.polling && Date.now() - S.pollAt < 15000) return;   
  S.polling = true; S.pollAt = Date.now();
  clearTimeout(S.pollTimer);
  let wait = 2500;
  try {
    const sent = Date.now();
    const wantQ = !IS_SCREEN && !!S.pid && !S.q && !S.busy && !!S.st && S.st.status === 'PLAYING';
    const st = await run('getState', S.pid || '', S.ver >= 0 ? S.ver : -1, S.session || '', S.token || '', wantQ);
    if (st && st.q && wantQ && !S.q && !S.busy){ st.q._rcv = Date.now(); S.pendingQ = st.q; }
    S.netFail = 0;
    if (st && st.same){
      S.offset = st.now - Date.now();
      wait = IS_SCREEN ? 2000 : (S.st && S.st.pollMs) || 2500;
      if (S.pendingQ && !S.q && !S.busy && !S.loadingQ && S.st && S.st.status === 'PLAYING'){ const q = S.pendingQ; S.pendingQ = null; renderQ(q); }
    } else {
      onState(st);
      wait = IS_SCREEN ? 2000 : st.pollMs || 2500;
    }
  } catch(e) {
    if (++S.netFail >= 3) toast(t('errNet'));
    wait = 3000;
  } finally {
    S.polling = false;
    clearTimeout(S.pollTimer);
    S.pollTimer = setTimeout(poll, wait * (0.85 + Math.random()*0.3));
  }
}
 
setInterval(() => {
  const n = Date.now();
  if (S.loadingQ && S.loadingAt && n - S.loadingAt > 12000){ S.loadingQ = false; if (S.st && S.st.status === 'PLAYING' && !S.q && !S.busy) loadQ(); }
  if (S.busy && S.busyAt && n - S.busyAt > 25000 && S.q){ S.busy = false; const o = $('#opts'); if (o) o.classList.remove('locked'); }
  if (S.pollTimer && S.pollAt && n - S.pollAt > 30000) { S.polling = false; poll(); }
}, 1000);
['online','focus'].forEach(ev => window.addEventListener(ev, () => { S.polling = false; poll(); }));
document.addEventListener('visibilitychange', () => { if (!document.hidden){ S.polling = false; poll(); } });

 
let _flushAt = 0;
function bgFlush(force){
  const n = Date.now();
  if (!force && n - _flushAt < 11000) return;
  _flushAt = n;
  run('flushSheets').catch(() => {});
}
setInterval(() => {
  if (!(IS_SCREEN || (S.pin && !$('#vTeacher').classList.contains('hidden')))) return;
  const st = S.st; if (!st) return;
  if (st.status === 'PLAYING' || (st.status !== 'LOBBY' && S.flushedEnd !== st.session + st.endedAt)){
    if (st.status !== 'PLAYING') S.flushedEnd = st.session + st.endedAt;
    bgFlush(st.status !== 'PLAYING');
  }
}, 4000);

function onState(st){
  if (st.session !== S.session){
    S.session = st.session; S.ver = -1; S.lastSeq = null; S.q = null; S.pendingQ = null; S.busy = false; S.lives = {}; S.pending = {}; S.band = null;
  }
  if (st.ver < S.ver) return;
  S.ver = st.ver; S.st = st; S.offset = st.now - Date.now();
  if (!S.userLang && st.defaultLang && st.defaultLang !== S.lang){ S.lang = st.defaultLang; applyLang(); }
  noteLives(st);
  playFeed(st);
  const prev = S.prevStatus; S.prevStatus = st.status;
  if (!IS_SCREEN && prev === 'PLAYING' && (st.status === 'WON' || st.status === 'ENDED')) setTimeout(() => bgFlush(true), Math.random() * 4000);
  musicSync();
  if (prev === 'LOBBY' && st.status === 'PLAYING') roundIntro();
  else if (prev === 'PLAYING' && (st.status === 'WON' || st.status === 'ENDED')) { setTimeout(() => sfx(st.status === 'WON' ? 'win' : 'lose'), st.status === 'WON' ? 1400 : 300); banner(st.reason === 'time' ? 'TIME UP!' : 'K.O.!', 'ko', 2400); }
  renderAll(st);
}

function noteLives(st){
  if (st.status === 'LOBBY'){ S.lives = {}; return; }
  (st.top || []).concat(st.board || []).forEach(p => { if (p.l !== undefined) S.lives[p.n] = p.l; });
  (st.feed || []).slice().reverse().forEach(f => { if (f.l !== undefined) S.lives[f.n] = f.l; });
  if (st.me) S.lives[st.me.name] = st.me.lives;
}

function playFeed(st){
  const feed = st.feed || [];
  const top = feed.length ? feed[0].i : 0;
  if (S.lastSeq !== null && st.status !== 'LOBBY'){
    const fresh = feed.filter(f => f.i > S.lastSeq && (IS_SCREEN || f.n !== S.name)).reverse().slice(-6);
    fresh.forEach((f, i) => {
      
      const hurt = IS_SCREEN && !f.ok;
      if (hurt){ squadFor(f); S.pending[f.n] = (S.pending[f.n] || 0) + 1; }
      setTimeout(() => {
        if (hurt) S.pending[f.n] = Math.max(0, (S.pending[f.n] || 1) - 1);
        const x = IS_SCREEN ? squadFor(f) : null;
        if (x) x.used = Date.now();
        if (f.ok) heroAttack(f.g, f.h, x && x.node, f.d, f.c, f.n);
        else if (x) bossStrike(x.node, f.l);
      }, 150 + i * 420);
    });
  }
  S.lastSeq = Math.max(S.lastSeq || 0, top);
}

function renderArena(st){
  $('#bossName').textContent = st.bossName;
  setHp(st.hp, st.maxHp, st.status);
  setCombo(st.combo);
  renderHud(st);
  tick();
  if (!IS_SCREEN){
    if (S.name) setSquad([{ n: S.name, g: (st.me && st.me.g) || S.g || 'L', h: st.me ? st.me.h : S.h || 0 }]);
    return;
  }
  const gone = st.gone || [];
  gone.forEach(n => { delete S.lives[n]; delete S.pending[n]; });
  let list = st.status === 'LOBBY' ? (st.names || []).slice(0, 8) : S.squad.filter(x => gone.indexOf(x.n) < 0).map(x => ({ n: x.n, g: x.g, h: x.h }));
  if (st.status !== 'LOBBY' && list.length < Math.min(8, st.players)){
    (st.top || []).forEach(p => { if (list.length < 8 && gone.indexOf(p.n) < 0 && !list.some(x => x.n === p.n)) list.push({ n: p.n, g: p.g, h: p.h }); });
  }
  if (!st.players) list = [];
  setSquad(list);
}

function tick(){
  const st = S.st;
  if (!st) return;
  const box = $('#timer');
  let text, low = false;
  if (st.status === 'PLAYING' && st.endsAt){
    const left = Math.min((st.endsAt - Date.now() - S.offset)/1000, st.duration*60);
    text = fmtTime(left); low = left <= 20;
    if (left <= -3 && S.zeroPolled !== st.endsAt){ S.zeroPolled = st.endsAt; poll(); }
  } else if (st.status === 'LOBBY') text = st.duration ? fmtTime(st.duration*60) : '∞';
  else if (st.status === 'PLAYING') text = '∞';
  else text = st.startedAt && st.endedAt ? fmtTime((st.endedAt - st.startedAt)/1000) : '--:--';
  $('#timeNum').textContent = text;
  box.classList.toggle('low', low);
}

function setHp(hp, max, status){
  const pct = max ? Math.max(0, Math.min(100, hp/max*100)) : 0;
  const f = $('#hpFill');
  f.style.width = pct+'%';
  $('#hpGhost').style.width = pct+'%';
  f.className = 'fill ' + (pct>50 ? 'g' : pct>20 ? 'y' : 'r');
  $('#hpTxt').textContent = '❤ ' + Math.max(0,hp) + ' / ' + max;
  const b = $('#bossF');
  const rage = pct<=25 && hp>0 && status==='PLAYING';
  b.classList.toggle('rage', rage);
  $('#rageTag').classList.toggle('hidden', !rage);
  const band = Math.ceil(pct/25);
  if (hp <= 0 && status === 'WON'){
    if (!b._forGood && !b._dying) b._dying = setTimeout(() => { b._dying = null; bossFall(true); }, 700);
  } else {
    if (b._forGood || b._dying){ clearTimeout(b._dying); b._dying = null; bossStand(); }
    
    if (status === 'PLAYING' && S.band !== null && band < S.band) setTimeout(() => bossFall(false), 750);
  }
  S.band = band;
}
function setCombo(c){
  $('#comboNum').textContent = 'x'+c;
  if (c > S.combo) retrigger($('#combo'),'bump');
  const hb = $('#hits');
  if (c >= 2 && S.st && S.st.status === 'PLAYING'){ hb.textContent = c + ' HITS!'; hb.classList.remove('hidden'); if (c > S.combo) retrigger(hb, 'show'); }
  else hb.classList.add('hidden');
  S.combo = c;
}

 
function renderAll(st){
  const over = st.status === 'WON' || st.status === 'ENDED';
  if (IS_SCREEN) renderScreen(st);
  else {
    if (!S.pid){ show('vLogin'); hideEnd(); $('#btnResult').classList.add('hidden'); return; }
    if (!st.me){
      
      if (++S.missing > 2){ if (S.wasIn) toast(t('kicked')); leave(); }
      return;
    }
    S.missing = 0; S.wasIn = true; S.g = st.me.g; S.h = st.me.h;
    showLives(st.me.lives);
    $('#mScore').textContent = st.me.score;
    $('#mRank').textContent = '#' + st.me.rank;
    $('#mCorrect').textContent = st.me.correct;
    $('#mWrong').textContent = st.me.wrong;
    $('#myAcc').textContent = t('accuracy') + ': ' + st.me.acc + '%';
    if (st.status !== 'PLAYING' || st.me.lives > 0) $('#outBox').classList.add('hidden');
    if (st.status === 'LOBBY'){ S.q = null; S.busy = false; show('vLobby'); renderLobby(st); }
    else {
      show('vPlay');
      if (st.status === 'PLAYING' && st.me.lives <= 0){ if (!S.busy) showOut(); }
      else if (st.status === 'PLAYING'){ if (!S.q && !S.loadingQ && !S.busy){ if (S.pendingQ){ const q = S.pendingQ; S.pendingQ = null; renderQ(q); } else loadQ(); } }
      else { S.q = null; $('#qBox').classList.add('hidden'); $('#qLoading').classList.add('hidden'); }
    }
  }
  renderArena(st);
  if (st.status === 'PLAYING') S.sawPlaying = true;
  $('#btnResult').classList.toggle('hidden', !over);
  if (over) showEnd(st); else hideEnd();
}

function renderLobby(st){
  if (!IS_SCREEN && document.activeElement !== $('#inRename') && $('#renameForm').classList.contains('hidden')) $('#renameErr').textContent = '';
  $('#lobbyHello').textContent = IS_SCREEN ? t('title') : t('hello', {name: S.name || ''});
  $('#lobbyCount').textContent = st.players;
  $('#lobbyGender').textContent = t('gcount', {l: st.boys, p: st.girls});
  const box = $('#lobbyNames');
  const sig = (S.name || '') + '|' + S.lang + '|' + (st.names || []).map(p => p.n + p.g).join(',');
  if (box._sig === sig) return;
  box._sig = sig;
  box.innerHTML = '';
  (st.names || []).forEach(p => {
    const c = el('span', 'chip ' + p.g + (!IS_SCREEN && S.name === p.n ? ' me' : ''), p.n);
    c.dir = 'auto';
    box.appendChild(c);
  });
}

function renderScreen(st){
  const lobby = st.status === 'LOBBY';
  const fighting = st.status === 'PLAYING';
  document.body.classList.toggle('fighting', fighting);
  $('#side').classList.toggle('hidden', fighting);              
  $('#qrCard').classList.toggle('hidden', !lobby);              
  $('#side').classList.toggle('playing', !lobby);
  document.body.classList.toggle('lobbying', lobby);
  $('#arena').classList.remove('hidden');
  $('#vLogin').classList.add('hidden');
  $('#vPlay').classList.add('hidden');
  $('#vLobby').classList.toggle('hidden', !lobby);
  $('#screenStart').classList.toggle('hidden', st.status === 'PLAYING');
  $('#btnScreenStart').disabled = !st.players || S.starting;
  $('#btnScreenStart').textContent = !st.players ? t('waitStu') : lobby ? t('tStart') + ' (' + st.players + ')' : t('tRestart');
  $('#scrCount').textContent = '👥 ' + st.players + ' · ' + t('gcount', {l: st.boys, p: st.girls});
  if (lobby && !S.durTouched && document.activeElement !== $('#durScreen')) setDuration($('#durScreen'), st.duration);
  $('#endAgain').classList.toggle('hidden', !IS_SCREEN);
  $('#endAgain').textContent = t('tRestart');
  if (lobby) renderLobby(st);
  $('#lbBox').classList.toggle('hidden', lobby || fighting);   
  $('#sCount').textContent = st.players;
  const lb = $('#lb'); lb.innerHTML = '';
  (st.top || []).forEach((p, i) => {
    const li = el('li');
    const nm = el('span','nm', p.n); nm.dir = 'auto';
    li.append(el('span','rk', i+1), nm, el('span','sc','⭐ ' + p.s));
    lb.appendChild(li);
  });
}

function showLives(l){
  $('#mLives').innerHTML = '❤'.repeat(Math.max(0, l)) + '<i>' + '❤'.repeat(Math.max(0, MAX_LIVES - l)) + '</i>';
}
function showOut(){
  S.q = null;
  $('#qBox').classList.add('hidden'); $('#qLoading').classList.add('hidden');
  $('#outBox').classList.remove('hidden');
}

 
async function loadQ(){
  if (S.loadingQ) return;
  S.loadingQ = true; S.loadingAt = Date.now();
  $('#qBox').classList.add('hidden');
  $('#qLoading').classList.remove('hidden');
  $('#qLoading').textContent = t('loadingQ');
  try {
    const r = await runRetry('nextQuestion', S.pid, S.token);
    S.loadingQ = false;
    if (r.err) return handleErr(r);
    r.q._rcv = Date.now();
    renderQ(r.q);
  } catch(e) {
    S.loadingQ = false;
    toast(t('errNet'));
  }
}

function handleErr(r){
  if (r.err === 'NO_PLAYER'){ toast(t('kicked')); leave(); return; }
  if (r.err === 'OUT'){ showOut(); return; }
  if (r.err === 'NO_Q'){
    $('#qLoading').classList.remove('hidden'); $('#qBox').classList.add('hidden');
    $('#qLoading').textContent = t('noQ');
    return;
  }
  if (r.err === 'BUSY'){ setTimeout(() => { if (S.st && S.st.status === 'PLAYING' && !S.q && !S.busy) loadQ(); }, 900); return; }
  S.q = null; setTimeout(poll, 600);
}

function renderQ(q){
  S.q = q; S.busy = false;
  S.qDeadline = (q._rcv || Date.now()) + (q.left === undefined ? 40000 : q.left);
  $('#qLoading').classList.add('hidden');
  $('#qBox').classList.remove('hidden');
  $('#qNo').textContent = t('question') + ' ' + q.no;
  $('#qText').textContent = q.q;
  const box = $('#opts');
  box.innerHTML = ''; box.classList.remove('locked');
  q.o.forEach((o, i) => {
    const b = el('button', 'opt c' + i);
    b.dataset.k = o.k;
    const ot = el('span','ot', o.t); ot.dir = 'auto';
    b.append(el('span','ol', letter(i)), ot);
    b.onclick = () => answer(o.k, b);
    box.appendChild(b);
  });
  const fb = $('#fb'); fb.className = 'fb'; fb.textContent = '';
}

async function answer(k, btn){
  if (S.busy || !S.q) return;
  S.busy = true; S.busyAt = Date.now();
  const q = S.q;
  const box = $('#opts');
  box.classList.add('locked');
  if (btn) btn.classList.add('picked');
  if (btn) sfx('tick');
  try {
    const r = await runRetry('submitAnswer', S.pid, S.token, q.id, k);
    if (r.err){
      if (r.err === 'STALE'){ if (r.next){ r.next._rcv = Date.now(); renderQ(r.next); } else { S.q = null; S.busy = false; loadQ(); } return; }
      if (r.err === 'BUSY'){ S.busy = false; box.classList.remove('locked'); if (btn) btn.classList.remove('picked'); toast(t('errNet')); return; }
      if (r.err === 'EARLY'){ S.busy = false; S.qDeadline = Date.now() + 2500; box.classList.remove('locked'); return; }
      S.busy = false; handleErr(r); return;
    }
    $$('#opts .opt').forEach(b => {
      if (Number(b.dataset.k) === r.correctKey) b.classList.add('right');
      else if (b === btn) b.classList.add('wrong');
    });
    const fb = $('#fb');
    $('#arena').scrollIntoView({ block:'nearest' });
    if (r.ok){
      sfx('correct');
      fb.className = 'fb ok';
      fb.textContent = '✅ ' + t('correct') + '  +' + r.dmg + ' ' + t('damage') + (r.crit ? '  💥 ' + t('crit') : '');
      heroAttack(S.g, S.h, S.squad[0] && S.squad[0].node, r.dmg, r.crit, '');
    } else {
      sfx('wrong');
      fb.className = 'fb no';
      fb.textContent = k === -1 ? t('tooSlow') : '❌ ' + t('wrong');
      S.lives[S.name] = r.lives;
      bossStrike(S.squad[0] && S.squad[0].node, r.lives);
    }
    showLives(r.lives);
    $('#mScore').textContent = r.me.score;
    $('#mCorrect').textContent = r.me.correct;
    $('#mWrong').textContent = r.me.wrong;
    $('#myAcc').textContent = t('accuracy') + ': ' + r.me.acc + '%';
    if (r.session === S.session && r.ver >= S.ver){
      setHp(r.hp, r.maxHp, r.status);
      setCombo(r.combo);
    }
    if (r.status === 'WON' || r.status === 'ENDED'){ S.q = null; setTimeout(poll, 900); return; }
    if (r.next) r.next._rcv = Date.now();
    setTimeout(() => {
      if (r.lives <= 0){ S.busy = false; showOut(); }
      else if (r.next) renderQ(r.next);
      else { S.q = null; S.busy = false; loadQ(); }
    }, r.ok ? 220 : 520);
  } catch(e) {
    toast(t('errNet'));
    S.busy = false;
    box.classList.remove('locked');
    if (S.q && S.qDeadline && Date.now() - S.qDeadline > 3000){ S.q = null; loadQ(); }
    if (btn) btn.classList.remove('picked');
  }
}

 
function qTick(){
  const bar = $('#qBar');
  if (!S.q || S.busy || !S.qDeadline || $('#qBox').classList.contains('hidden')){ return; }
  const left = Math.max(0, S.qDeadline - Date.now());
  bar.style.transform = 'scaleX(' + (left/40000) + ')';
  const sec = Math.ceil(left/1000);
  if (S._lastSec !== sec){
    if (sec <= 5 && sec > 0) sfx('tick');
    S._lastSec = sec;
    $('#qSec').textContent = '⏱ ' + sec;
    $('#qSec').classList.toggle('low', sec <= 10);
    bar.parentNode.classList.toggle('low', sec <= 10);
  }
  if (left <= 0 && S.st && S.st.status === 'PLAYING') answer(-1, null);
}

 
function fillBoard(table, list, extra){
  table.innerHTML = '';
  const head = table.insertRow();
  ['#', t('name'), t('score'), '✅', '❌', '%', '❤'].forEach(h => head.appendChild(el('th','',h)));
  if (extra) head.appendChild(el('th'));
  list.forEach((p, i) => {
    const tr = table.insertRow();
    tr.insertCell().textContent = i+1;
    const nm = tr.insertCell(); nm.className = 'nm'; nm.dir = 'auto'; nm.textContent = hero(p.g, p.h).i + ' ' + p.n;
    [p.s, p.c, p.w, p.a, p.l].forEach(v => tr.insertCell().textContent = v);
    if (extra) extra(tr.insertCell(), p, tr);
  });
}

function showEnd(st){
  const key = st.session + st.status + st.endedAt;
  if (S.endKey !== key){
    S.endKey = key; S.endClosed = false;
    
    S.endAt = Date.now() + (S.sawPlaying ? 3200 : 0);
    S.sawPlaying = false; S.confetti = st.status === 'WON';
    stopConfetti();
    if (S.endAt > Date.now()) setTimeout(() => { if (S.endKey === key && S.st) showEnd(S.st); }, 3250);
  }
  if (S.endClosed || Date.now() < S.endAt) return;
  $('#vEnd').classList.remove('hidden');
  if (S.confetti){ S.confetti = false; startConfetti(); }
  const won = st.status === 'WON';
  $('#endTitle').textContent = won ? '🏆 ' + t('winTitle') : t(st.reason === 'time' ? 'timeUp' : st.reason === 'dead' ? 'allDown' : 'stopped');
  $('#endTitle').classList.toggle('lose', !won);
  $('#endSub').textContent = t(won ? 'winSub' : 'loseSub');
  $('#wTime').textContent = st.startedAt && st.endedAt ? fmtTime((st.endedAt - st.startedAt)/1000) : '-';
  $('#wCorrect').textContent = st.correct;
  $('#wCombo').textContent = 'x' + st.maxCombo;
  $('#wFinal').textContent = st.finalBlow || '-';
  const pod = $('#podium'); pod.innerHTML = '';
  ['🥇','🥈','🥉'].forEach((m, i) => {
    const p = (st.top || [])[i]; if (!p) return;
    const d = el('div','pod p' + (i+1));
    const img = el('img'); img.alt = ''; img.src = (i === 0 && ASET[art(p.g, p.h) + '_atk']) || ASET[art(p.g, p.h) + '_idle'] || '';
    const nm = el('div','nm', p.n); nm.dir = 'auto';
    d.append(img, nm, el('div','small','⭐ ' + p.s), el('div','bar', m));
    pod.appendChild(d);
  });
  const me = $('#endMe');
  if (!IS_SCREEN && st.me){
    me.classList.remove('hidden'); me.innerHTML = '';
    const img = el('img'); img.alt = ''; img.src = ASET[art(st.me.g, st.me.h) + '_atk'] || ASET[art(st.me.g, st.me.h) + '_idle'] || '';
    const d = el('div');
    d.append(el('div','', t('yourScore')), el('div','big', '⭐ ' + st.me.score),
      el('div','', t('rank') + ' #' + st.me.rank + ' / ' + st.players),
      el('div','small', '✅ ' + st.me.correct + ' · ❌ ' + st.me.wrong + ' · ' + st.me.acc + '%'));
    me.append(img, d);
  } else me.classList.add('hidden');
  fillBoard($('#board'), st.board || []);
  if (!IS_SCREEN && st.me){
    const row = $('#board').rows[st.me.rank];
    if (row) row.classList.add('me');
  }
}
function hideEnd(){
  $('#vEnd').classList.add('hidden');
  S.endKey = null;
  stopConfetti();
}

const cf = { raf:null, parts:[], end:0 };
function startConfetti(){
  const c = $('#confetti'), ctx = c.getContext('2d');
  c.width = innerWidth; c.height = innerHeight;
  const colors = ['#ffd23f','#ff4f6d','#3b82f6','#10b981','#a855f7','#ffffff'];
  const np = init => ({ x:Math.random()*c.width, y:init ? -Math.random()*c.height : -20, w:6+Math.random()*8, h:8+Math.random()*10,
    vy:2+Math.random()*4, vx:-2+Math.random()*4, r:Math.random()*6, vr:-.2+Math.random()*.4, col:colors[Math.random()*colors.length|0] });
  cf.end = Date.now() + 7000;
  cf.parts = Array.from({length:150}, () => np(true));
  cancelAnimationFrame(cf.raf);
  (function loop(){
    ctx.clearRect(0, 0, c.width, c.height);
    cf.parts.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy; p.r += p.vr;
      if (p.y > c.height + 20){ if (Date.now() < cf.end) cf.parts[i] = np(false); else p.dead = true; }
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.col;
      ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); ctx.restore();
    });
    cf.parts = cf.parts.filter(p => !p.dead);
    if (cf.parts.length) cf.raf = requestAnimationFrame(loop);
  })();
}
function stopConfetti(){
  cancelAnimationFrame(cf.raf); cf.parts = [];
  const c = $('#confetti'); c.getContext('2d').clearRect(0, 0, c.width, c.height);
}

 
function pickGender(g){
  if (S.g !== g) S.h = null;
  S.g = g;
  renderPicker();
}
 
const PICK_MAXH = (() => { let m = 1; ['boy','boy1','boy2','boy3','boy4','girl','girl1','girl2','girl3','girl4'].forEach(k => { const x = ((ASET.meta || {})[k] || {}).idle; if (x && x[0] > m) m = x[0]; }); return m; })();
function renderPicker(){
  $$('.gbtn').forEach(b => b.classList.toggle('on', b.dataset.g === S.g));
  const box = $('#heroPick'); box.innerHTML = '';
  const g = S.g || 'L';
  HEROES[g].forEach((hr, i) => {
    const b = el('button', 'hcard' + (S.g && S.h === i ? ' on' : ''));
    const key = art(g, i), box2 = el('div', 'hbox');
    const img = el('img'); img.alt = ''; img.src = ASET[key + '_idle'] || '';
    img.style.height = '100%';
    box2.appendChild(img);
    b.append(box2, el('span', '', t('w_' + hr.n)));
    b.onclick = () => { S.g = g; S.h = i; renderPicker(); };
    box.appendChild(b);
  });
}
async function join(){
  const name = $('#inName').value.replace(/\s+/g,' ').trim();
  const err = $('#loginErr');
  if (name.length < 2 || name.length > 16){ err.textContent = t('errName'); return; }
  if (!S.g){ err.textContent = t('errGender'); return; }
  if (S.h === null){ err.textContent = t('errHero'); return; }
  $('#btnJoin').disabled = true; err.textContent = '';
  try {
    const r = await runRetry('joinGame', name, S.g, S.token || '', S.h);
    if (!r.ok) err.textContent = t({ NAME_TAKEN:'errTaken', GENDER:'errGender', FULL:'errFull' }[r.err] || 'errName');
    else {
      S.pid = r.id; S.token = r.token; S.name = r.name; S.g = r.g; S.h = r.h; S.wasIn = false; S.missing = 0; S.ver = -1; S.lastSeq = null; S.polling = false;
      store.set('kb_pid', r.id); store.set('kb_token', r.token); store.set('kb_name', r.name); store.set('kb_g', r.g); store.set('kb_h', r.h);
      show('vLobby');
      poll();
    }
  } catch(e) { err.textContent = t('errNet'); }
  $('#btnJoin').disabled = false;
}
async function renameMe(){
  const name = $('#inRename').value.replace(/\s+/g,' ').trim(), err = $('#renameErr');
  if (name.length < 2 || name.length > 16){ err.textContent = t('errName'); return; }
  if (name === S.name){ $('#renameForm').classList.add('hidden'); return; }
  $('#btnSaveName').disabled = true; err.textContent = '';
  try {
    const r = await runRetry('renameMe', S.pid, S.token, name);
    if (r.ok){ S.name = r.name; store.set('kb_name', r.name); $('#renameForm').classList.add('hidden'); S.ver = -1; renderLobby(S.st || {players:0,boys:0,girls:0,names:[]}); poll(); }
    else if (r.err === 'NO_PLAYER'){ toast(t('kicked')); leave(); }
    else err.textContent = t({ NAME_TAKEN:'errTaken' }[r.err] || 'errName');
  } catch(e){ err.textContent = t('errNet'); }
  $('#btnSaveName').disabled = false;
}
function leave(){
  S.pendingQ = null;
  S.pid = null; S.name = null; S.q = null; S.busy = false; S.wasIn = false; S.missing = 0; S.ver = -1;
  store.del('kb_pid'); store.del('kb_name');
  hideEnd();
  show('vLogin');
}

 
const libs = {};
function loadLib(key){
  if (!libs[key]) libs[key] = new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = LIB[key]; s.onload = res;
    s.onerror = () => { delete libs[key]; s.remove(); rej(new Error('lib ' + key)); };
    document.head.appendChild(s);
  });
  return libs[key];
}
async function drawQR(box, url){
  if (box.dataset.url === url) return;
  box.dataset.url = url;
  try {
    await loadLib('qr');
    const q = qrcode(0, 'M'); q.addData(url); q.make();
    box.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  } catch(e) {
    box.innerHTML = '';
    const img = el('img'); img.alt = 'QR';
    img.src = 'https://api.qrserver.com/v1/create-qr-code/?size=400x400&data=' + encodeURIComponent(url);
    box.appendChild(img);
  }
}

 
function fillDurations(){
  $$('.durSel').forEach(sel => {
    const cur = sel.value || '5';
    sel.innerHTML = '';
    [1,2,3,5,10,15,20,30].forEach(n => sel.add(new Option('⏱ ' + t('minN', {n:n}), n)));
    sel.add(new Option('∞ ' + t('noLimit'), 0));
    if (sel.id === 'durTeacher') sel.add(new Option('✎ ' + t('custom'), 'x'));
    setDuration(sel, cur);
  });
}
function setDuration(sel, v){
  v = String(v);
  if (!Array.from(sel.options).some(o => o.value === v)) sel.add(new Option('⏱ ' + t('minN', {n:v}), v), 0);
  sel.value = v;
}
function chosenDuration(sel){
  return sel.value === 'x' ? ($('#durCustom').value || '5') : sel.value;
}

function openT(){
  $('#vTeacher').classList.remove('hidden');
  if (S.pin) tLogin(S.pin);
  else {
    $('#tLoginBox').classList.remove('hidden'); $('#tBox').classList.add('hidden');
    setTimeout(() => $('#inPin').focus(), 50);
  }
}
function closeT(){ $('#vTeacher').classList.add('hidden'); clearInterval(S.tTimer); }

async function tLogin(pin){
  $('#pinErr').textContent = '';
  $('#btnPin').disabled = true;
  try {
    const d = await runRetry('teacherLogin', pin);
    if (!d || d.err === 'PIN') throw new Error('PIN');
    S.pin = pin;
    $('#tLoginBox').classList.add('hidden'); $('#tBox').classList.remove('hidden');
    tRender(d, true);
    clearInterval(S.tTimer); S.tTimer = setInterval(tPoll, 4000);
  } catch(e) {
    S.pin = null;
    $('#tLoginBox').classList.remove('hidden'); $('#tBox').classList.add('hidden');
    $('#pinErr').textContent = e.message === 'PIN' ? t('tWrongPin') : t('errNet');
  }
  $('#btnPin').disabled = false;
}
async function tPoll(){
  if ($('#vTeacher').classList.contains('hidden') || !S.pin) return;
  try {
    const d = await run('teacherPoll', S.pin);
    if (d && d.err === 'PIN'){ S.pin = null; clearInterval(S.tTimer); openT(); return; }
    tRender(d, false);
  } catch(e) {}
}

function tRender(d, full){
  S.td = Object.assign({}, S.td || {}, d);
  const td = S.td, st = td.state;
  if (td.joinUrl && !isOldLink(td.joinUrl)) JOIN_URL = td.joinUrl;
  drawQR($('#qrTeacher'), JOIN_URL);
  $('#tJoinUrl').textContent = JOIN_URL;
  if (IS_SCREEN){ drawQR($('#qrScreen'), JOIN_URL); $('#joinUrl').textContent = JOIN_URL; }
  $('#tCount').textContent = st.players;
  $('#tGender').textContent = t('gcount', {l: st.boys, p: st.girls});
  $('#tStatus').textContent = t('st_' + st.status) + '  ·  ❤ ' + st.hp + '/' + st.maxHp + '  ·  ' + st.session;
  $('#tStart').textContent = st.status === 'LOBBY' ? t('tStart') : t('tRestart');
  $('#tStart').disabled = !st.players;
  $('#tStop').classList.toggle('hidden', st.status !== 'PLAYING');
  $('#tScreen').href = APP_URL + '?view=screen' + (td.screenKey ? '&k=' + encodeURIComponent(td.screenKey) : '');
  if (td.sheetUrl) $('#tSheet').href = td.sheetUrl;
  $('#tQCount').textContent = t('tQCount', {n: td.qCount});
  if (full && d.settings){
    const s = d.settings;
    $('#sHp').value = s.HP_MAX; $('#sDmg').value = s.DAMAGE; $('#sBoss').value = s.BOSS_NAME;
    $('#sLang').value = s.LANG; $('#sUrl').value = s.JOIN_URL || ''; $('#sPin').value = '';
    setDuration($('#durTeacher'), s.DURATION);
    setDuration($('#durScreen'), s.DURATION);
    $('#durCustom').classList.add('hidden');
  }
  if (full && typeof d.qText === 'string') $('#sQ').value = d.qText;
  const table = $('#tPlayers');
  if (!td.players.length){ table.innerHTML = ''; table.insertRow().insertCell().textContent = t('tNoPlayers'); return; }
  fillBoard(table, td.players, (cell, p) => {
    const b = el('button','btn danger mini', t('tKick'));
    b.onclick = () => { if (confirm(t('tConfirmKick', {name: p.n}))) tAct('kickPlayer', [p.id]); };
    cell.appendChild(b);
  });
}

async function tAct(fn, args, full, okMsg){
  try {
    const d = await run.apply(null, [fn, S.pin].concat(args || []));
    if (d && d.err === 'PIN'){ S.pin = null; clearInterval(S.tTimer); toast(t('tWrongPin')); openT(); return null; }
    if (d && d.err){ toast(t({ NO_Q:'tNoQ', NO_VALID:'tNoValid' }[d.err] || 'errNet')); return null; }
    if (d) tRender(d, !!full);
    if (okMsg) toast(okMsg);
    poll();
    return d;
  } catch(e) { toast(t('errNet')); return null; }
}

 
async function screenStart(){
  if (S.starting) return;
  const typed = $('#scrPin').value.trim();
  const cred = S.pin || typed || store.get('kb_scrpin') || SCREEN_KEY;
  const err = $('#scrErr');
  err.textContent = '';
  if (!cred){ $('#scrPinRow').classList.remove('hidden'); err.textContent = t('scrPinNeed'); $('#scrPin').focus(); return; }
  const st = S.st;
  if (st && st.status !== 'LOBBY') S.durTouched = true;
  S.starting = true; $('#btnScreenStart').disabled = true;
  try {
    const d = await runRetry('startGame', cred, chosenDuration($('#durScreen')));
    if (d && d.err === 'PIN'){
      S.pin = null; store.del('kb_scrpin');
      if (cred !== SCREEN_KEY || typed){ $('#scrPinRow').classList.remove('hidden'); err.textContent = t('tWrongPin'); }
      else { $('#scrPinRow').classList.remove('hidden'); err.textContent = t('scrPinNeed'); }
    } else if (d && d.err){ err.textContent = t({ NO_Q:'tNoQ' }[d.err] || 'errNet'); }
    else {
      if (typed){ store.set('kb_scrpin', typed); $('#scrPin').value = ''; $('#scrPinRow').classList.add('hidden'); }
      S.durTouched = false;
      poll();
    }
  } catch(e) { err.textContent = t('errNet'); }
  S.starting = false;
  if (S.st) $('#btnScreenStart').disabled = !S.st.players;
}

async function startFrom(sel){
  if (!S.pin){ openT(); return; }
  const st = S.st;
  if (st && st.status !== 'LOBBY' && !confirm(t('tConfirmRestart'))) return;
  $('#tStart').disabled = true;
  const d = await tAct('startGame', [chosenDuration(sel)]);
  if (d) closeT();
  $('#tStart').disabled = false;
}

 
const SCORE_HEAD = ['Sesi','Kedudukan','Nama','Jantina','Markah','Betul','Salah','Ketepatan (%)','Kombo Terbaik','Kerosakan','Kemas Kini','Watak','Nyawa Baki'];
function saveBlob(blob, name){
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; a.target = '_self';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
function csvText(rows){
  return '﻿' + rows.map(r => r.map(v => {
    let s = String(v == null ? '' : v);
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return '"' + s.split('"').join('""') + '"';
  }).join(',')).join('\r\n');
}
async function saveSheet(rows, name, widths){
  await loadLib('xlsx');
  const ws = XLSX.utils.aoa_to_sheet(rows);
  ws['!cols'] = widths.map(w => ({ wch: w }));
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, name.slice(0, 31));
  saveBlob(new Blob([XLSX.write(wb, { bookType:'xlsx', type:'array' })], { type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }), name + '.xlsx');
}
async function download(scope, format){
  const d = await tScores(scope);
  if (!d) return;
  if (!d.rows.length){ toast(t('noScores')); return; }
  const rows = [SCORE_HEAD].concat(d.rows.map(r => r.map((v, i) =>
    i === 3 ? (v === 'P' ? 'Perempuan' : 'Lelaki') : i === 11 ? I18N.ms['w_' + hero(r[3], v).n] : v)));
  const name = 'Markah_' + d.session;
  if (format === 'xlsx'){
    try { await saveSheet(rows, name, [18,10,20,11,9,7,7,13,13,11,19,16,12]); return; }
    catch(e) { toast(t('errNet') + ' (CSV)'); }
  }
  saveBlob(new Blob([csvText(rows)], { type:'text/csv;charset=utf-8' }), name + '.csv');
}
async function tScores(scope){
  try {
    const d = await runRetry('downloadScores', S.pin, scope);
    if (d.err){ toast(t('tWrongPin')); return null; }
    return d;
  } catch(e) { toast(t('errNet')); return null; }
}

 
async function pdfLines(buf){
  await loadLib('pdf');
  await loadLib('pdfw');
  const doc = await pdfjsLib.getDocument({ data: buf, isEvalSupported: false }).promise;
  const lines = [];
  for (let n = 1; n <= doc.numPages; n++){
    const content = await (await doc.getPage(n)).getTextContent();
    const rows = [];
    content.items.filter(i => i.str && i.str.trim()).forEach(i => {
      const y = i.transform[5];
      let row = rows.find(r => Math.abs(r.y - y) < 4);
      if (!row) rows.push(row = { y: y, items: [] });
      row.items.push({ x: i.transform[4], w: i.width, s: i.str });
    });
    rows.sort((a, b) => b.y - a.y).forEach(row => {
      const rtl = row.items.some(i => /[؀-ۿ]/.test(i.s));
      row.items.sort((a, b) => rtl ? b.x - a.x : a.x - b.x);
      let line = '', prev = null;
      row.items.forEach(i => {
        if (prev){
          const gap = rtl ? prev.x - (i.x + i.w) : i.x - (prev.x + prev.w);
          line += gap > 18 ? '\t' : gap > 1 ? ' ' : '';
        }
        line += i.s; prev = i;
      });
      lines.push(line);
    });
  }
  return lines;
}

async function readQuestions(file){
  const ext = file.name.split('.').pop().toLowerCase();
  if (ext === 'txt') return QParse.text((await file.text()).split(/\r?\n/));
  if (ext === 'csv'){
    await loadLib('xlsx');
    const wb = XLSX.read(await file.text(), { type:'string', raw:true });
    return QParse.rows(XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header:1, defval:'', raw:false }));
  }
  const buf = await file.arrayBuffer();
  if (ext === 'xlsx' || ext === 'xls'){
    await loadLib('xlsx');
    const wb = XLSX.read(buf, { type:'array' });
    return [].concat.apply([], wb.SheetNames.map(n => QParse.rows(XLSX.utils.sheet_to_json(wb.Sheets[n], { header:1, defval:'', raw:false }))));
  }
  if (ext === 'docx'){
    await loadLib('docx');
    return QParse.html((await mammoth.convertToHtml({ arrayBuffer: buf })).value);
  }
  if (ext === 'pdf') return QParse.text(await pdfLines(new Uint8Array(buf)));
  throw new Error('type');
}

async function importFile(){
  const input = $('#qFile'), msg = $('#impMsg');
  const file = input.files[0];
  if (!file) return;
  msg.textContent = t('impReading');
  try {
    const list = await readQuestions(file);
    if (!list.length) msg.textContent = t('impNone');
    else {
      $('#sQ').value = QParse.toLines(list);
      const bad = list.filter(x => x.a < 0).length;
      msg.textContent = t(bad ? 'impFix' : 'impDone', { n: list.length, bad: bad });
    }
  } catch(e) { console.error(e); msg.textContent = t('impFail'); }
  input.value = '';
}

function template(){
  saveSheet([
    ['Soalan','A','B','C','D','Jawapan'],
    ['5 × 7 = ?','30','35','40','45','B'],
    ['Ibu negara Brunei Darussalam ialah…','Bandar Seri Begawan','Kuala Belait','Tutong','Bangar','A'],
    ['كم عدد أيام الأسبوع؟','خمسة','ستة','سبعة','ثمانية','ج']
  ], 'Templat_Soalan', [46,20,20,20,20,10]).catch(() => toast(t('errNet')));
}

 
function bind(){
  $$('#langs button').forEach(b => b.onclick = () => {
    S.lang = b.dataset.lang; S.userLang = true; store.set('kb_lang', S.lang); applyLang();
  });
  $$('.gbtn').forEach(b => b.onclick = () => pickGender(b.dataset.g));
  $('#btnJoin').onclick = join;
  $('#inName').addEventListener('keydown', e => { if (e.key === 'Enter') join(); });
  $('#btnLeave').onclick = () => { if (confirm(t('confirmLeave'))){ const pid = S.pid, tk = S.token; if (pid) run('leaveGame', pid, tk).catch(() => {}); leave(); } };
  $('#btnRename').onclick = () => { $('#renameForm').classList.toggle('hidden'); $('#inRename').value = S.name || ''; $('#renameErr').textContent = ''; $('#inRename').focus(); };
  $('#btnSaveName').onclick = renameMe;
  $('#inRename').onkeydown = e => { if (e.key === 'Enter') renameMe(); };
  $('#btnTeacher').onclick = openT;
  $('#tClose').onclick = closeT;
  $('#endClose').onclick = () => { S.endClosed = true; $('#vEnd').classList.add('hidden'); stopConfetti(); };
  $('#btnResult').onclick = () => { S.endClosed = false; S.endAt = 0; if (S.st) showEnd(S.st); };
  $('#btnPin').onclick = () => tLogin($('#inPin').value.trim());
  $('#inPin').addEventListener('keydown', e => { if (e.key === 'Enter') tLogin($('#inPin').value.trim()); });
  $$('#tabs button').forEach(b => b.onclick = () => {
    $$('#tabs button').forEach(x => x.classList.toggle('on', x === b));
    $$('.tab').forEach(x => x.classList.toggle('hidden', x.id !== 'tab-' + b.dataset.tab));
  });
  $('#durTeacher').onchange = e => $('#durCustom').classList.toggle('hidden', e.target.value !== 'x');
  $('#tStart').onclick = () => startFrom($('#durTeacher'));
  $('#btnScreenStart').onclick = screenStart;
  $('#endAgain').onclick = () => { $('#vEnd').classList.add('hidden'); stopConfetti(); screenStart(); };
  $('#durScreen').onchange = () => { S.durTouched = true; };
  $('#scrPin').onkeydown = e => { if (e.key === 'Enter') screenStart(); };
  $('#tStop').onclick = () => { if (confirm(t('tConfirmStop'))) tAct('stopGame'); };
  $('#tNew').onclick = () => { if (confirm(t('tConfirmNew'))) tAct('newSession', [true]); };
  $('#tSync').onclick = () => tAct('forceSync', [], false, t('tSaved'));
  $('#dlXlsx').onclick = () => download('current', 'xlsx');
  $('#dlCsv').onclick = () => download('current', 'csv');
  $('#dlAll').onclick = () => download('all', 'xlsx');
  $('#qFile').onchange = importFile;
  $('#tplXlsx').onclick = template;
  $('#tSaveSet').onclick = async () => {
    const o = { HP_MAX: $('#sHp').value, DAMAGE: $('#sDmg').value, BOSS_NAME: $('#sBoss').value,
      LANG: $('#sLang').value, JOIN_URL: $('#sUrl').value.trim(), NEW_PIN: $('#sPin').value.trim() };
    const oldPin = S.pin;
    const d = await run('saveSettings', oldPin, o).catch(() => null);
    if (!d || d.err){ toast(t('errNet')); return; }
    if (o.NEW_PIN) S.pin = o.NEW_PIN.slice(0, 12);
    tRender(d, true); toast(t('tSaved')); poll();
  };
  const saveQ = async mode => {
    if (mode === 'replace' && !confirm(t('tConfirmReplace'))) return;
    const d = await tAct('saveQuestions', [$('#sQ').value, mode], true);
    if (d) toast(t('tQSaved', {n: d.added, bad: d.bad}));
  };
  $('#tQReplace').onclick = () => saveQ('replace');
  $('#tQAppend').onclick = () => saveQ('append');
}

function init(){
  paintSnd();
  $('#btnSnd').onclick = () => { SND.on = !SND.on; store.set('kb_snd', SND.on ? '1' : '0'); paintSnd(); musicSync(); if (SND.on){ SND.ac(); sfx('click'); } };
  document.addEventListener('pointerdown', () => { SND.ac(); musicSync(); }, true);
  document.addEventListener('click', e => { if (e.target.closest('button,.opt,.hcard,.gbtn') && !e.target.closest('#btnSnd')) sfx('click'); }, true);
  buildPoses($('#bossF'), 'boss');
  setPort($('#bossPort'), 'boss');
  if (ASET.arena) $('#arena').style.backgroundImage = 'url(' + ASET.arena + ')';
  if (IS_SCREEN){
    document.body.classList.add('screen');
    S.pid = null; S.name = null;
    drawQR($('#qrScreen'), JOIN_URL);
    $('#joinUrl').textContent = JOIN_URL;
  }
  bind();
  applyLang();
  if (!IS_SCREEN) show(S.pid ? 'vLobby' : 'vLogin');
  setInterval(tick, 250);
  setInterval(qTick, 200);
  setInterval(ambient, 2600);
  poll();
}
init();
