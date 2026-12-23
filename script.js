// ==============================================================
// ANUKSHA'S BIRTHDAY WEBSITE INTERACTIVE LOGIC
// ==============================================================
document.addEventListener('DOMContentLoaded', () => {
  initBackgroundCanvas();
  initCandleBlowing();
  initEnvelope();
  initGiftBox();
  initMusicPlayer();
  initHeartClickEffects();
});
/* --------------------------------------------------------------
   1. BACKGROUND PARTICLES (Floating Hearts & Sparkles)
   -------------------------------------------------------------- */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
  const particles = [];
  const particleCount = 45;
  const colors = ['#ff758f', '#ff8fa3', '#e2afff', '#f7cad0', '#ffffff'];
  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = height + Math.random() * 100;
      this.size = Math.random() * 12 + 6;
      this.speedY = Math.random() * 1.2 + 0.5;
      this.speedX = Math.sin(Math.random() * Math.PI) * 0.8;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.opacity = Math.random() * 0.7 + 0.3;
      this.rotation = Math.random() * 360;
      this.rotationSpeed = (Math.random() - 0.5) * 1.5;
      this.isHeart = Math.random() > 0.4;
    }
    update() {
      this.y -= this.speedY;
      this.x += Math.sin(this.y * 0.01) * 0.5;
      this.rotation += this.rotationSpeed;
      if (this.y < -30) {
        this.reset();
      }
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = this.color;
      if (this.isHeart) {
        // Draw Heart Shape
        ctx.beginPath();
        const topCurveHeight = this.size * 0.3;
        ctx.moveTo(0, topCurveHeight);
        ctx.bezierCurveTo(0, 0, -this.size / 2, 0, -this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(-this.size / 2, (this.size + topCurveHeight) / 2, 0, this.size, 0, this.size);
        ctx.bezierCurveTo(0, this.size, this.size / 2, (this.size + topCurveHeight) / 2, this.size / 2, topCurveHeight);
        ctx.bezierCurveTo(this.size / 2, 0, 0, 0, 0, topCurveHeight);
        ctx.closePath();
        ctx.fill();
      } else {
        // Draw Soft Sparkle/Circle
        ctx.beginPath();
        ctx.arc(0, 0, this.size / 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }
  animate();
}
/* --------------------------------------------------------------
   2. CANDLE BLOWING & CONFETTI ENGINE
   -------------------------------------------------------------- */
function initCandleBlowing() {
  const candles = document.querySelectorAll('.candle');
  const blowBtn = document.getElementById('blowBtn');
  const wishMessage = document.getElementById('wishMessage');
  function blowOutAllCandles() {
    let unlitCount = 0;
    candles.forEach((candle) => {
      candle.setAttribute('data-lit', 'false');
      unlitCount++;
    });
    wishMessage.textContent = '🎉 Wish Sent to the Stars! Happy Birthday dear! 🌟';
    wishMessage.style.color = '#ff4d6d';
    // Fire explosion confetti
    triggerCelebration();
  }
  // Click individual candle to extinguish
  candles.forEach((candle) => {
    candle.addEventListener('click', () => {
      candle.setAttribute('data-lit', 'false');
      checkAllUnlit();
    });
  });
  function checkAllUnlit() {
    const remaining = document.querySelectorAll('.candle[data-lit="true"]');
    if (remaining.length === 0) {
      blowOutAllCandles();
    } else {
      wishMessage.textContent = `Blow out the remaining candles! (${remaining.length} left) 🕯️`;
    }
  }
  if (blowBtn) {
    blowBtn.addEventListener('click', blowOutAllCandles);
  }
}
function triggerCelebration() {
  if (typeof confetti === 'function') {
    // Left side burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6, x: 0.2 },
      colors: ['#ff758f', '#e2afff', '#f7cad0', '#ffffff']
    });
    // Right side burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6, x: 0.8 },
      colors: ['#ff758f', '#e2afff', '#f7cad0', '#ffffff']
    });
    // Heart shaped burst in center
    setTimeout(() => {
      confetti({
        particleCount: 50,
        spread: 100,
        origin: { y: 0.4 },
        shapes: ['circle'],
        colors: ['#ff4d6d', '#ff758f', '#e2afff']
      });
    }, 300);
  }
}
/* --------------------------------------------------------------
   3. ENVELOPE OPEN / CLOSE
   -------------------------------------------------------------- */
function initEnvelope() {
  const envelope = document.getElementById('envelope');
  const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
  function toggleEnvelope() {
    envelope.classList.toggle('open');
    if (envelope.classList.contains('open')) {
      openEnvelopeBtn.innerHTML = '<i class="fa-solid fa-heart-circle-check"></i> Close Envelope';
      triggerCelebration();
    } else {
      openEnvelopeBtn.innerHTML = '<i class="fa-solid fa-heart"></i> Tap to Open Envelope';
    }
  }
  if (envelope) envelope.addEventListener('click', toggleEnvelope);
  if (openEnvelopeBtn) openEnvelopeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleEnvelope();
  });
}
/* --------------------------------------------------------------
   4. GIFT BOX & SURPRISE MODAL
   -------------------------------------------------------------- */
function initGiftBox() {
  const giftBox = document.getElementById('giftBox');
  const modal = document.getElementById('giftModal');
  const closeModal = document.getElementById('closeModal');
  if (giftBox) {
    giftBox.addEventListener('click', () => {
      giftBox.classList.add('opened');
      triggerCelebration();
      setTimeout(() => {
        modal.classList.add('active');
      }, 500);
    });
  }
  if (closeModal) {
    closeModal.addEventListener('click', () => {
      modal.classList.remove('active');
    });
  }
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('active');
    }
  });
}
/* --------------------------------------------------------------
   5. SYNTHESIZED AMBIENT MUSIC (Web Audio API - Sweet Melody)
   -------------------------------------------------------------- */
function initMusicPlayer() {
  const musicToggle = document.getElementById('musicToggle');
  let audioCtx = null;
  let isPlaying = false;
  let timerId = null;
  // Romantic melody note frequencies (C Major / A Minor pentatonic soft lullaby)
  const notes = [
    261.63, 329.63, 392.00, 523.25, // C4, E4, G4, C5
    440.00, 349.23, 329.63, 293.66, // A4, F4, E4, D4
    392.00, 440.00, 523.25, 659.25  // G4, A4, C5, E5
  ];
  let noteIndex = 0;
  function playSweetTone() {
    if (!isPlaying || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine'; // Soft sine wave
      osc.frequency.setValueAtTime(notes[noteIndex], audioCtx.currentTime);
      gain.gain.setValueAtTime(0, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.3);
      noteIndex = (noteIndex + 1) % notes.length;
    } catch (err) {
      console.log('Audio Context error:', err);
    }
  }
  musicToggle.addEventListener('click', () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (!isPlaying) {
      isPlaying = true;
      musicToggle.classList.add('playing');
      musicToggle.innerHTML = '<i class="fa-solid fa-volume-high"></i> <span class="music-text">Melody Playing ✨</span>';
      
      playSweetTone();
      timerId = setInterval(playSweetTone, 750);
    } else {
      isPlaying = false;
      musicToggle.classList.remove('playing');
      musicToggle.innerHTML = '<i class="fa-solid fa-music"></i> <span class="music-text">Play Melody</span>';
      if (timerId) clearInterval(timerId);
    }
  });
}
/* --------------------------------------------------------------
   6. CLICK HEART RIPPLE ANIMATION
   -------------------------------------------------------------- */
function initHeartClickEffects() {
  document.addEventListener('click', (e) => {
    // Avoid spawning on buttons to prevent clashing
    if (e.target.closest('button') || e.target.closest('a')) return;
    const heart = document.createElement('div');
    heart.innerHTML = '💖';
    heart.style.position = 'fixed';
    heart.style.left = e.clientX - 10 + 'px';
    heart.style.top = e.clientY - 10 + 'px';
    heart.style.fontSize = Math.random() * 10 + 16 + 'px';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '9999';
    heart.style.transition = 'all 1s ease-out';
    heart.style.opacity = '1';
    document.body.appendChild(heart);
    setTimeout(() => {
      heart.style.transform = `translate(${(Math.random() - 0.5) * 60}px, -60px) scale(1.4)`;
      heart.style.opacity = '0';
    }, 20);
    setTimeout(() => {
      heart.remove();
    }, 1000);
  });
}