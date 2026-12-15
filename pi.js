// ===== КОД И КУДА ИДЁМ =====
const ПАРОЛЬ_2 = 'симметрияокок';
const САЙТ_СИММЕТРИИ = 'symmetriya.html';

// ===== Появление разделов =====
const наблюдатель = new IntersectionObserver(записи => {
  записи.forEach(z => { if (z.isIntersecting) z.target.classList.add('виден'); });
}, { threshold: 0.08 });
document.querySelectorAll('.раздел').forEach(el => наблюдатель.observe(el));

// ===== Счётчик знаков π =====
const счётчикПи = document.getElementById('piDigits');
const ПИ_ТЕКСТ = '3,141592653589793';
let знаков = 1;
const таймер = setInterval(() => {
  знаков++;
  счётчикПи.textContent = ПИ_ТЕКСТ.slice(0, знаков);
  if (знаков >= ПИ_ТЕКСТ.length) clearInterval(таймер);
}, 200);

// ===== Клик по π — искры =====
const знак = document.getElementById('большойПи');
знак.addEventListener('click', () => искры(знак.getBoundingClientRect().left, 22));

// ===== Кнопка «Почта» =====
document.getElementById('почта').addEventListener('click', () => {
  загрузка(10, () => спроситьПароль(ПАРОЛЬ_2, САЙТ_СИММЕТРИИ, 'почта открывается по паролю'));
});

// ===== Периодические искры =====
setInterval(() => искры(Math.random() * window.innerWidth, 1), 900);
