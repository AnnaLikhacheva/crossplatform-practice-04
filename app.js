const el = id => document.getElementById(id);
const note = el('note');
note.value = localStorage.getItem('note') || '';
note.oninput = () => localStorage.setItem('note', note.value);
function network() {
  el('net').textContent = navigator.onLine ? 'В сети' : 'Без сети';
}
window.ononline = window.onoffline = network;
network();
async function load() {
  const response = await fetch('./function.wasm');
  const bytes = await response.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes);
  el('calc').disabled = false;
  document.querySelector('form').onsubmit = event => {
    event.preventDefault();
    const x = el('number').valueAsNumber;
    document.querySelector('output').value =
      x + '² = ' + instance.exports.square(x);
  };
}
load().catch(console.error);
const sw = navigator.serviceWorker;
async function version() {
  const keys = await caches.keys();
  el('status').textContent = 'Активный кэш: ' +
    (keys.find(k => k.startsWith('pwa-note-')) || 'создаётся');
}
sw.addEventListener('controllerchange', version);
sw.addEventListener('message', version);
sw.register('./service-worker.js').then(async registration => {
  await sw.ready;
  await version();
  el('update').onclick = async () => {
    try {
      await registration.update();
      await version();
    } catch { el('status').textContent = 'Проверьте соединение'; }
  };
});
