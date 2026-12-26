// Panggil fungsi Apps Script melalui doPost (lihat Api.gs).
// text/plain wajib: application/json mencetuskan preflight CORS yang ditolak Apps Script.
async function callApi(fn, args){
  const res = await fetch(GAS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ fn: fn, args: args })
  });
  const out = await res.json();
  if (!out.ok) throw new Error(out.error || 'API');
  return out.result;
}
