// TV Dart – najbliższe turnieje klubu z terminarza panelu LSDD (ekran „czekam”).
// Przez serwer, bo terminarz jest w innej domenie. Bez danych ekran pokazuje zwykłe „Czekam na turniej”.
const ADRES = String(process.env.URL_LSDD || 'https://lsdd.vercel.app').trim().replace(/\/+$/, '');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const r = await fetch(ADRES + '/api/dane?plik=kalendarz', { signal: AbortSignal.timeout(8000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const k = await r.json();
    const dzis = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Warsaw' });
    const lista = (Array.isArray(k.wydarzenia) ? k.wydarzenia : [])
      .filter((w) => w && w.tytul && /^\d{4}-\d{2}-\d{2}$/.test(w.data || '') && w.data >= dzis && (w.rodzaj === 'turniej' || /^t_/.test(w.id || '')))
      .sort((a, b) => (a.data + (a.godzina || '')).localeCompare(b.data + (b.godzina || '')))
      .slice(0, 3)
      .map((w) => ({ id: w.id || '', tytul: String(w.tytul), data: w.data, godzina: w.godzina || '' }));
    return res.status(200).json({ ok: true, lista });
  } catch (e) {
    return res.status(200).json({ ok: false, lista: [] });
  }
};
