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

function burst(x, y, strength = 1) {
  const colors = ['#fff4bd', '#f5d98e', '#e8c77e', '#ffffff', '#d9a84e', '#f2b9a7', '#ffd56a'];
  const count = Math.round(90 * strength);
  for (let i = 0; i < count; i++) {
    const angle = Math.PI * 2 * i / count + (Math.random() - .5) * .12;
    const speed = (2 + Math.random() * 5.2) * strength;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: .007 + Math.random() * .009,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 1.2 + Math.random() * 2.4,
      trail: true
    });
  }
}

function launchFireworks() {
  const portraitArea = innerWidth < 520 ? .48 : .68;
  const isMobile = innerWidth < 520;
  const sideCount = isMobile ? 3 : 5;

  for (let i = 0; i < sideCount; i++) {
    setTimeout(() => {
      const leftSide = i % 2 === 0;
      const x = leftSide
        ? innerWidth * (.08 + Math.random() * .20)
        : innerWidth * (.72 + Math.random() * .20);
      const y = innerHeight * (.12 + Math.random() * (portraitArea - .12));
      burst(x, y, isMobile ? .72 : 1);
    }, i * 220);
  }

  setTimeout(() => burst(innerWidth * .50, innerHeight * .18, isMobile ? .55 : .78), 250);
}

function animate() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) {
    const oldX = p.x;
    const oldY = p.y;
    p.x += p.vx;
    p.y += p.vy;
    p.vy += .018;
    p.vx *= .988;
    p.vy *= .988;
    p.life -= p.decay;

    ctx.globalAlpha = Math.max(p.life, 0);
    ctx.strokeStyle = p.color;
    ctx.lineWidth = p.size;
    ctx.shadowBlur = 10;
    ctx.shadowColor = p.color;

    if (p.trail) {
      ctx.beginPath();
      ctx.moveTo(oldX, oldY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    } else {
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.shadowBlur = 0;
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
  if (document.body.classList.contains('page_two')) {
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
setInterval(() => launchFireworks(), 4200);
