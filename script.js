document.getElementById('year').textContent = new Date().getFullYear();

const out = document.getElementById('demoOut');
const log = document.getElementById('demoLog');
const btnCat = document.getElementById('btnCat');
const btnNum = document.getElementById('btnNum');

function logLine(msg) {
  const t = new Date().toLocaleTimeString();
  log.textContent += `[${t}] ${msg}\n`;
  log.scrollTop = log.scrollHeight;
}

function setLoading() {
  out.className = 'demo-out loading';
  out.textContent = 'Отправляю запрос...';
}

async function request(url, pick, label) {
  setLoading();
  logLine(`GET ${url}`);
  const started = performance.now();
  try {
    const res = await fetch(url);
    logLine(`HTTP ${res.status} ${res.statusText}`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    const ms = Math.round(performance.now() - started);
    const value = pick(data);
    out.className = 'demo-out';
    out.textContent = value;
    logLine(`${label}: ответ получен за ${ms} мс`);
  } catch (err) {
    out.className = 'demo-out error';
    out.textContent = 'Не удалось получить данные. Попробуй ещё раз.';
    logLine('Ошибка: ' + err.message);
  }
}

btnCat.addEventListener('click', () => {
  request(
    'https://catfact.ninja/fact',
    (d) => d.fact,
    'cat-fact'
  );
});

btnNum.addEventListener('click', () => {
  request(
    'https://api.adviceslip.com/advice',
    (d) => d.slip.advice,
    'advice'
  );
});
