/* ===========================
   MAIN JS INTERACTIVO
=========================== */

/* ===== CURSOR NEON ===== */
const cursor = document.createElement('div');
cursor.id = 'cursor';
document.body.appendChild(cursor);

cursor.style.position = 'fixed';
cursor.style.width = '20px';
cursor.style.height = '20px';
cursor.style.background = '#0ff';
cursor.style.borderRadius = '50%';
cursor.style.pointerEvents = 'none';
cursor.style.mixBlendMode = 'screen';
cursor.style.transition = 'transform 0.1s ease-out';
cursor.style.zIndex = '9999';

document.addEventListener('mousemove', e => {
  cursor.style.transform = `translate(${e.clientX - 10}px, ${e.clientY - 10}px)`;
});

/* ===== GLITCH DYNAMICO EN HOVER ===== */
document.querySelectorAll('.glitch-hover').forEach(el => {
  el.addEventListener('mousemove', e => {
    el.style.textShadow = `
      0 0 10px #00ffff,
      ${e.offsetX/10}px ${e.offsetY/10}px 20px #ff00ff,
      ${-e.offsetX/15}px ${-e.offsetY/15}px 15px #00ff00
    `;
  });
  el.addEventListener('mouseleave', () => {
    el.style.textShadow = '0 0 10px #00ffff';
  });
});

/* ===== ANIMACIONES AL SCROLL ===== */
const scrollElements = document.querySelectorAll('.project_card, section h2');

const scrollObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('animate-in');
    }
  });
}, { threshold: 0.3 });

scrollElements.forEach(el => scrollObserver.observe(el));
