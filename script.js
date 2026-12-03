const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

const audio = document.getElementById('loveAudio');
const musicBtn = document.getElementById('musicBtn');
let musicPlaying = false;
musicBtn.addEventListener('click', async () => {
  if (!musicPlaying) {
    try {
      await audio.play();
      musicPlaying = true;
      musicBtn.innerHTML = '♫ <span>Pause</span>';
    } catch (e) {
      alert('Add your own royalty-free music.mp3 file to this folder, then try again.');
    }
  } else {
    audio.pause();
    musicPlaying = false;
    musicBtn.innerHTML = '♫ <span>Music</span>';
  }
});

document.getElementById('surpriseBtn').addEventListener('click', () => {
  const message = document.getElementById('surpriseMessage');
  message.classList.toggle('show');
  if (message.classList.contains('show')) {
    message.scrollIntoView({behavior:'smooth', block:'center'});
    burstHearts();
  }
});

function burstHearts() {
  const symbols = ['♥','♡','✦'];
  for (let i=0; i<18; i++) {
    const heart = document.createElement('span');
    heart.textContent = symbols[Math.floor(Math.random()*symbols.length)];
    heart.style.cssText = `position:fixed;left:${Math.random()*100}vw;top:85vh;z-index:99;color:#ff8eb3;font-size:${14+Math.random()*22}px;pointer-events:none;transition:transform 2.2s ease,opacity 2.2s ease;`;
    document.body.appendChild(heart);
    requestAnimationFrame(() => {
      heart.style.transform = `translateY(-${250+Math.random()*450}px) rotate(${Math.random()*90-45}deg)`;
      heart.style.opacity = '0';
    });
    setTimeout(() => heart.remove(), 2300);
  }
}

document.getElementById('photoInput').addEventListener('change', event => {
  const gallery = document.getElementById('gallery');
  [...event.target.files].forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const url = URL.createObjectURL(file);
    const card = document.createElement('div');
    card.className = 'photo-card';
    const img = document.createElement('img');
    img.src = url;
    img.alt = 'A special memory';
    card.appendChild(img);
    gallery.insertBefore(card, gallery.firstChild);
  });
});
