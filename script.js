// Personal surprise page switching
const surpriseBtn = document.getElementById('surpriseBtn');
const openingPage = document.getElementById('openingPage');
const surprisePage = document.getElementById('surprisePage');
const backBtn = document.getElementById('backBtn');

surpriseBtn.addEventListener('click', () => {
  openingPage.classList.add('hidden');
  surprisePage.classList.remove('hidden');
  document.body.classList.remove('page-one');
  document.body.classList.add('page-two');
  launchFireworks();
  updatePortraitPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

backBtn.addEventListener('click', () => {
  surprisePage.classList.add('hidden');
  openingPage.classList.remove('hidden');
  document.body.classList.remove('page-two');
  document.body.classList.add('page-one');
  updatePortraitPage();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Gentle floating golden sparkles
const sparkleLayer = document.querySelector('.sparkles');
for (let i = 0; i < 55; i++) {
  const dot = document.createElement('span');
  dot.className = 'sparkle';
  dot.style.left = Math.random() * 100 + '%';
  dot.style.top = Math.random() * 100 + '%';
  dot.style.setProperty('--duration', (2 + Math.random() * 4) + 's');
  dot.style.animationDelay = (Math.random() * 5) + 's';
  sparkleLayer.appendChild(dot);
}

// Fireworks animation
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
let particles = [];

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr;
  canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function burst(x, y) {
  const colors = ['#f5d98e', '#e8c77e', '#ffffff', '#d9a84e', '#f2b9a7'];
  for (let i = 0; i < 65; i++) {
    const angle = Math.PI * 2 * i / 65;
    const speed = 1.2 + Math.random() * 4.2;
    particles.push({
      x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
      life: 1, decay: .009 + Math.random() * .012,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 1 + Math.random() * 2
    });
  }
}

function launchFireworks() {
  for (let i = 0; i < 7; i++) {
    setTimeout(() => burst(innerWidth * (.15 + Math.random() * .7), innerHeight * (.15 + Math.random() * .48)), i * 260);
  }
}

function animate() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += .025;
    p.vx *= .992;
    p.vy *= .992;
    p.life -= p.decay;
    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  requestAnimationFrame(animate);
}
animate();

// Fixed hosted song — lovely-song.mp3 may be replaced anytime with the same filename
const backgroundMusic = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');
const musicIcon = document.getElementById('musicIcon');
const musicStatus = document.getElementById('musicStatus');

backgroundMusic.src = 'audio/lovely-song.mp3?v=2026-new-song';
backgroundMusic.load();

function playLovelySong() {
  backgroundMusic.play().then(() => {
    musicIcon.textContent = '❚❚';
    musicStatus.textContent = 'Music on';
  }).catch(() => {
    musicIcon.textContent = '▶';
    musicStatus.textContent = 'Tap to play';
  });
}

surpriseBtn.addEventListener('click', playLovelySong);

musicBtn.addEventListener('click', () => {
  if (backgroundMusic.paused) {
    playLovelySong();
  } else {
    backgroundMusic.pause();
    musicIcon.textContent = '▶';
    musicStatus.textContent = 'Music off';
  }
});

// Portrait crossfade and page switch
const portraitA = document.querySelector('.portrait-a');
const portraitB = document.querySelector('.portrait-b');
let showingPortraitA = true;

function updatePortraitPage() {
  if (document.body.classList.contains('page-two')) {
    portraitA.src = 'images/nancy-second.jpeg';
    portraitB.src = 'images/nancy-second.jpeg..jpeg';
  } else {
    portraitA.src = 'images/nancy.jpg';
    portraitB.src = 'images/nancy.jpg.jpeg';
  }
}

function crossfadePortrait() {
  if (window.matchMedia('(max-width: 520px)').matches) {
    portraitA.classList.add('active');
    portraitB.classList.remove('active');
    return;
  }
  portraitA.classList.toggle('active', showingPortraitA);
  portraitB.classList.toggle('active', !showingPortraitA);
  showingPortraitA = !showingPortraitA;
}

updatePortraitPage();
setInterval(crossfadePortrait, 5200);

setTimeout(() => launchFireworks(), 900);
setInterval(() => launchFireworks(), 6500);
