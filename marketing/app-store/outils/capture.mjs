// Capture les écrans réels de l'app (compte démo) puis compose les visuels App Store.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [outDir, scratch] = process.argv.slice(2).map((p) => path.resolve(p)); // chemins absolus : Chrome refuse un profil en chemin relatif
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const PORT = 9333;
const BASE = 'http://localhost:5199';
const rawDir = path.join(outDir, 'brutes');
fs.mkdirSync(rawDir, { recursive: true });

const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${path.join(scratch, 'chrome-profile')}`,
  '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', 'about:blank',
], { stdio: 'ignore' });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let target;
for (let i = 0; i < 40 && !target; i++) {
  await sleep(500);
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
    target = list.find((t) => t.type === 'page');
  } catch { /* Chrome pas encore prêt */ }
}
if (!target) { chrome.kill(); throw new Error('Chrome ne répond pas'); }

const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener('open', r, { once: true }));
let seq = 0;
const pending = new Map();
ws.addEventListener('message', (e) => {
  const msg = JSON.parse(e.data);
  if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++seq;
  pending.set(id, (msg) => (msg.error ? reject(new Error(method + ': ' + msg.error.message)) : resolve(msg.result)));
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
  return r.result?.value;
};
const goto = async (url, wait = 6000) => { await send('Page.navigate', { url }); await sleep(wait); };
const settle = () => evaluate(`document.getAnimations().forEach(a => { try { a.finish() } catch (e) {} }); true`);
const shot = async (file) => {
  await settle();
  await sleep(300);
  const { data } = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(file, Buffer.from(data, 'base64'));
  console.log('ok', path.basename(file), fs.statSync(file).size);
};

try {
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 430, height: 932, deviceScaleFactor: 3, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  // Se présenter comme l'app iPhone (Capacitor), pour capturer exactement ce que voit l'App Store
  await send('Page.addScriptToEvaluateOnNewDocument', { source: `if (location.protocol.startsWith('http')) { window.webkit = window.webkit || {}; window.webkit.messageHandlers = { bridge: { postMessage() {} } }; }` });

  // Connexion avec le compte démo de l'app
  await goto(`${BASE}/auth`, 5000);
  await evaluate(`[...document.querySelectorAll('button')].find(b => b.innerText.includes('Essayer la démo'))?.click(); true`);
  let logged = false;
  for (let i = 0; i < 60 && !logged; i++) { await sleep(1000); logged = (await evaluate('location.pathname')) !== '/auth'; }
  if (!logged) throw new Error('Connexion démo impossible');
  await sleep(6000);

  await goto(`${BASE}/dashboard`, 8000);
  console.log('mode app iPhone :', await evaluate(`window.Capacitor?.getPlatform?.()`), '| lien abonnement visible :', await evaluate(`[...document.querySelectorAll('button,a')].some(b => /abonn/i.test(b.innerText))`));
  console.log('accueil :', await evaluate(`document.querySelector('main')?.innerText.replace(/\\s+/g,' ').slice(0,160)`));
  await shot(path.join(rawDir, '1-accueil.png'));

  await goto(`${BASE}/agenda`, 8000);
  console.log('agenda :', await evaluate(`[...document.querySelectorAll('span')].find(s => /rendez-vous$/.test(s.innerText))?.innerText`));
  // Cadrer sur les premiers rendez-vous de la journée
  await evaluate(`(() => { const c = document.querySelector('button.absolute.z-10'); if (c) { const y = c.getBoundingClientRect().top + scrollY - 420; scrollTo(0, Math.max(0, y)); } return true; })()`);
  await shot(path.join(rawDir, '2-agenda.png'));

  await goto(`${BASE}/pos`, 9000);
  console.log('caisse :', await evaluate(`(() => { const t = [...document.querySelectorAll('main button')].filter(b => b.className.includes('min-h-[104px]')); t[0]?.click(); t[0]?.click(); t[1]?.click(); t[3]?.click(); return t.length + ' tuiles'; })()`));
  await sleep(800);
  await shot(path.join(rawDir, '3-caisse.png'));

  await goto(`${BASE}/clients`, 10000);
  console.log('clients :', await evaluate(`document.querySelector('main p')?.innerText`));
  await shot(path.join(rawDir, '4-clients.png'));

  await goto(`${BASE}/dashboard`, 8000);
  await evaluate(`(() => { const h = [...document.querySelectorAll('main *')].find(e => e.childElementCount <= 1 && /CA sur 6 mois/.test(e.textContent || '') && e.textContent.length < 40); if (h) document.querySelector('header').style.background = '#FAF9FD'; scrollTo(0, h.getBoundingClientRect().top + scrollY - 104); return !!h; })()`);
  await sleep(3000);
  await shot(path.join(rawDir, '5-chiffres.png'));

  // Composition des visuels légendés (1290 × 2796 px)
  const shots = [
    ['1-accueil', 'Votre journée', 'en un coup d’œil'],
    ['2-agenda', 'Vos rendez-vous,', 'heure par heure'],
    ['3-caisse', 'Encaissez', 'en deux touchers'],
    ['4-clients', 'Vos clients,', 'toujours avec vous'],
    ['5-chiffres', 'Suivez votre', 'chiffre d’affaires'],
  ];
  const composeUrl = pathToFileURL(path.join(scratch, 'compose.html')).href;
  for (const [name, l1, l2] of shots) {
    const img = pathToFileURL(path.join(rawDir, name + '.png')).href;
    await goto(`${composeUrl}?img=${encodeURIComponent(img)}&l1=${encodeURIComponent(l1)}&l2=${encodeURIComponent(l2)}`, 2500);
    await evaluate(`document.fonts.ready.then(() => true)`);
    await shot(path.join(outDir, name + '.png'));
  }
} finally {
  ws.close();
  chrome.kill();
}
