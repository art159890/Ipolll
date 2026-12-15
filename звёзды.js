// ===== Созвездия на фоне =====
(function () {
  let канвас = document.getElementById('фон');
  if (!канвас) {
    канвас = document.createElement('canvas');
    канвас.id = 'фон';
    канвас.className = 'фон';
    document.body.prepend(канвас);
  }
  const перо = канвас.getContext('2d');
  let точки = [];

  function подогнать() {
    канвас.width = window.innerWidth;
    канвас.height = window.innerHeight;
    const количество = Math.min(110, Math.floor(канвас.width * канвас.height / 22000));
    точки = [];
    for (let i = 0; i < количество; i++) {
      точки.push({
        x: Math.random() * канвас.width,
        y: Math.random() * канвас.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        р: Math.random() * 1.8 + 0.6
      });
    }
  }
  подогнать();
  window.addEventListener('resize', подогнать);

  function рисовать() {
    перо.clearRect(0, 0, канвас.width, канвас.height);
    for (const т of точки) {
      т.x += т.vx; т.y += т.vy;
      if (т.x < 0 || т.x > канвас.width) т.vx *= -1;
      if (т.y < 0 || т.y > канвас.height) т.vy *= -1;
    }
    for (let i = 0; i < точки.length; i++) {
      for (let j = i + 1; j < точки.length; j++) {
        const dx = точки[i].x - точки[j].x, dy = точки[i].y - точки[j].y;
        const д = Math.sqrt(dx * dx + dy * dy);
        if (д < 130) {
          перо.strokeStyle = 'rgba(255,217,100,' + ((1 - д / 130) * 0.28) + ')';
          перо.lineWidth = 1;
          перо.beginPath();
          перо.moveTo(точки[i].x, точки[i].y);
          перо.lineTo(точки[j].x, точки[j].y);
          перо.stroke();
        }
      }
    }
    for (const т of точки) {
      перо.beginPath();
      перо.arc(т.x, т.y, т.р, 0, Math.PI * 2);
      перо.fillStyle = 'rgba(255,236,180,0.8)';
      перо.fill();
    }
    requestAnimationFrame(рисовать);
  }
  рисовать();
})();

// ===== Загрузка с шестерёнкой =====
function загрузка(секунд, потом) {
  const плашка = document.createElement('div');
  плашка.className = 'плашка';
  const зубья = [0, 45, 90, 135].map(a =>
    '<rect x="47" y="4" width="6" height="12" rx="3" transform="rotate(' + a + ' 50 50)"/>' +
    '<rect x="47" y="84" width="6" height="12" rx="3" transform="rotate(' + a + ' 50 50)"/>'
  ).join('');
  плашка.innerHTML =
    '<div class="центр-загрузки">' +
    '<svg class="шестерёнка" viewBox="0 0 100 100">' +
    '<g fill="none" stroke="#ffd964" stroke-width="5" stroke-linecap="round">' +
    '<circle cx="50" cy="50" r="24"/><circle cx="50" cy="50" r="8"/>' + зубья +
    '</g></svg>' +
    '<p class="текст-загрузки">Загрузка… <span>' + секунд + '</span></p>' +
    '<div class="полоса"><div class="полоса-заполнение"></div></div>' +
    '</div>';
  document.body.appendChild(плашка);
  let осталось = секунд;
  const счётчик = плашка.querySelector('.текст-загрузки span');
  const полоса = плашка.querySelector('.полоса-заполнение');
  const таймер = setInterval(() => {
    осталось--;
    счётчик.textContent = Math.max(осталось, 0);
    полоса.style.width = ((секунд - осталось) / секунд * 100) + '%';
    if (осталось <= 0) { clearInterval(таймер); потом(); }
  }, 1000);
}

// ===== Экран пароля =====
function спроситьПароль(верный, куда, заголовок) {
  const плашка = document.createElement('div');
  плашка.className = 'плашка';
  плашка.innerHTML =
    '<div class="карточка-входа">' +
    '<div class="знак">∑</div>' +
    '<p class="надпись">' + (заголовок || 'вход по паролю') + '</p>' +
    '<input type="password" class="поле-пароля" placeholder="пароль" autocomplete="off">' +
    '<button class="кнопка кнопка-войти">Войти</button>' +
    '<p class="ошибка"></p>' +
    '</div>';
  document.body.appendChild(плашка);
  const поле = плашка.querySelector('.поле-пароля');
  const ошибка = плашка.querySelector('.ошибка');
  setTimeout(() => поле.focus(), 120);
  function попробовать() {
    if (поле.value === верный) { window.location.href = куда; }
    else { ошибка.textContent = 'не тот пароль'; поле.value = ''; }
  }
  плашка.querySelector('.кнопка-войти').addEventListener('click', попробовать);
  поле.addEventListener('keydown', e => { if (e.key === 'Enter') попробовать(); });
}

// ===== Искры вверх =====
function искры(x, count) {
  for (let i = 0; i < count; i++) {
    const h = document.createElement('div');
    h.className = 'искра';
    h.textContent = '✦';
    h.style.left = (x + Math.random() * 160 - 80) + 'px';
    h.style.animationDuration = (3 + Math.random() * 3) + 's';
    h.style.fontSize = (10 + Math.random() * 14) + 'px';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 7000);
  }
}

// ===== Защита: правая кнопка, F12, горячие клавиши =====
document.addEventListener('contextmenu', e => { e.preventDefault(); return false; });
document.addEventListener('keydown', e => {
  if (e.key === 'F12') { e.preventDefault(); return false; }
  if (e.ctrlKey && e.shiftKey &&
      (e.key === 'I' || e.key === 'J' || e.key === 'C' ||
       e.code === 'KeyI' || e.code === 'KeyJ' || e.code === 'KeyC')) { e.preventDefault(); return false; }
  if (e.ctrlKey && (e.key === 'u' || e.key === 'U' || e.code === 'KeyU')) { e.preventDefault(); return false; }
});
