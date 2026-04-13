// if (btn.style.position !== 'fixed') {
//   const rect = btn.getBoundingClientRect();

//   // placeholder에 버튼 크기 고정
//   const placeholder = document.getElementById('btn-no-placeholder');
//   placeholder.style.width  = bw + 'px';
//   placeholder.style.height = bh + 'px';

//   btn.style.transition = 'none';
//   btn.style.position = 'fixed';
//   btn.style.left = rect.left + 'px';
//   btn.style.top  = rect.top  + 'px';

//   requestAnimationFrame(() => {
//     requestAnimationFrame(() => {
//       btn.style.transition = 'left 0.4s ease, top 0.4s ease';
//       btn.style.left = x + 'px';
//       btn.style.top  = y + 'px';
//     });
//   });
// }

// ── Stars background ──────────────────────────────────────────
function createStars() {
  const container = document.querySelector('.stars');
  for (let i = 0; i < 80; i++) {
    const s = document.createElement('div');
    s.className = 'star';
    const size = Math.random() * 2.5 + 0.5;
    s.style.cssText = `
      width: ${size}px; height: ${size}px;
      top: ${Math.random() * 100}%;
      left: ${Math.random() * 100}%;
      --duration: ${Math.random() * 3 + 2}s;
      animation-delay: ${Math.random() * 4}s;
    `;
    container.appendChild(s);
  }
}

// ── "아니오" button – run away ─────────────────────────────────
function moveNoButton() {
  const btn = document.getElementById('btn-no');
  const margin = 20;
  const bw = btn.offsetWidth;
  const bh = btn.offsetHeight;
  const maxX = window.innerWidth  - bw - margin;
  const maxY = window.innerHeight - bh - margin;
  const x = Math.random() * maxX + margin / 2;
  const y = Math.random() * maxY + margin / 2;

  if (btn.style.position !== 'fixed') {
    // 첫 이동: 현재 위치를 fixed 좌표로 먼저 고정한 뒤 이동
    const rect = btn.getBoundingClientRect();
    btn.style.transition = 'none';
    btn.style.position = 'fixed';
    btn.style.left = rect.left + 'px';
    btn.style.top  = rect.top  + 'px';

    // 한 프레임 뒤에 transition 켜고 이동
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        btn.style.transition = 'left 0.4s ease, top 0.4s ease';
        btn.style.left = x + 'px';
        btn.style.top  = y + 'px';
      });
    });
  } else {
    btn.style.left = x + 'px';
    btn.style.top  = y + 'px';
  }
}

// ── Heart explosion ────────────────────────────────────────────
const HEARTS = ['❤️','💕','💖','💗','💓','💝','💞','🌹','✨','💘'];

function launchHearts() {
  const overlay = document.getElementById('heart-overlay');
  overlay.style.display = 'block';

  const count = 120;
  for (let i = 0; i < count; i++) {
    spawnHeart(overlay, i);
  }

  // Keep raining
  let cycles = 0;
  const rain = setInterval(() => {
    cycles++;
    for (let i = 0; i < 30; i++) spawnHeart(overlay, i + cycles * 30);
    if (cycles > 12) clearInterval(rain);
  }, 600);
}

function spawnHeart(overlay, idx) {
  const el = document.createElement('span');
  el.className = 'heart-particle';
  el.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];

  const size   = Math.random() * 1.8 + 0.9;
  const left   = Math.random() * 100;
  const delay  = (Math.random() * 1.5).toFixed(2);
  const dur    = (Math.random() * 2.5 + 2).toFixed(2);
  const rotS   = (Math.random() * 60 - 30).toFixed(0) + 'deg';
  const rotM   = (Math.random() * 40 - 20).toFixed(0) + 'deg';
  const rotE   = (Math.random() * 80 - 40).toFixed(0) + 'deg';
  const dist   = (window.innerHeight * (Math.random() * 0.5 + 0.7)).toFixed(0) + 'px';

  el.style.cssText = `
    left: ${left}%;
    top: ${(Math.random() * 30 - 10).toFixed(0)}%;
    font-size: ${size}rem;
    --fall-duration: ${dur}s;
    --delay: ${delay}s;
    --rot-start: ${rotS};
    --rot-mid: ${rotM};
    --rot-end: ${rotE};
    --fall-dist: ${dist};
  `;
  overlay.appendChild(el);

  // cleanup
  const total = (parseFloat(dur) + parseFloat(delay)) * 1000 + 200;
  setTimeout(() => el.remove(), total);
}

// ── "예" button ────────────────────────────────────────────────
function onYes() {
  launchHearts();
  setTimeout(() => {
    const msg = document.getElementById('yes-message');
    msg.classList.add('show');
    // Continuous hearts behind the message
    setInterval(() => {
      const overlay = document.getElementById('heart-overlay');
      for (let i = 0; i < 10; i++) spawnHeart(overlay, i);
    }, 800);
  }, 700);
}

// ── Init ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  createStars();

  const btnNo  = document.getElementById('btn-no');
  const btnYes = document.getElementById('btn-yes');

  btnNo.addEventListener('mouseenter', moveNoButton);
  btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveNoButton();
  }, { passive: false });
  btnNo.addEventListener('click', moveNoButton);

  btnYes.addEventListener('click', onYes);
  btnYes.addEventListener('touchend', (e) => {
    e.preventDefault();
    onYes();
  });
});
