// ===== ПАРОЛЬ И КУДА ИДЁМ =====
const ПАРОЛЬ_1 = 'математикаикик';
const СТРАНИЦА_ПИ = 'pi.html';

// ===== Бусины со словом МАТЕМАТИКА =====
const слово = 'МАТЕМАТИКА';
const контейнер = document.getElementById('бусины');
слово.split('').forEach((буква, i) => {
  const бусина = document.createElement('div');
  бусина.className = 'бусина';
  бусина.style.setProperty('--з', (i * 0.12) + 's');
  бусина.innerHTML =
    '<span class="ниточка"></span>' +
    '<span class="шарик">' + буква + '</span>';
  контейнер.appendChild(бусина);
});

// ===== Кнопка «Начать» =====
document.getElementById('начать').addEventListener('click', () => {
  загрузка(10, () => спроситьПароль(ПАРОЛЬ_1, СТРАНИЦА_ПИ, 'вход в проект'));
});
