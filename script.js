const images  = [...document.querySelectorAll('.project a')];
const overlay = document.getElementById('lightbox');
const lbImg   = document.getElementById('lb-img');
let current   = 0;

function open(i) {
  current = i;
  lbImg.src = images[current].href;
  overlay.classList.add('open');
}

function close() {
  overlay.classList.remove('open');
}

function step(dir) {
  current = (current + dir + images.length) % images.length;
  lbImg.src = images[current].href;
}

images.forEach((a, i) => {
  a.addEventListener('click', e => { e.preventDefault(); open(i); });
});

document.getElementById('lb-close').addEventListener('click', close);
document.getElementById('lb-prev').addEventListener('click', e => { e.stopPropagation(); step(-1); });
document.getElementById('lb-next').addEventListener('click', e => { e.stopPropagation(); step(1); });
overlay.addEventListener('click', e => { if (e.target === overlay || e.target === lbImg) close(); });

document.addEventListener('keydown', e => {
  if (!overlay.classList.contains('open')) return;
  if (e.key === 'ArrowLeft')  step(-1);
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'Escape')     close();
});
