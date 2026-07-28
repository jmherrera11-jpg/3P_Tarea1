/* ============ 1. ANIMACIÓN DE ENTRADA AL HACER SCROLL ============ */
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('in-view');
      observer.unobserve(entry.target);
    }
  });
}, { threshold:0.15 });
revealEls.forEach(el=>observer.observe(el));

/* ============ 2. VIDEO: activar sonido solo con clic del usuario ============ */
const heroVideo = document.getElementById('heroVideo');
const playVideoBtn = document.getElementById('playVideoBtn');
playVideoBtn.addEventListener('click', ()=>{
  heroVideo.muted = !heroVideo.muted;
  heroVideo.play();
  playVideoBtn.textContent = heroVideo.muted ? '▶ Reproducir con audio' : '🔇 Silenciar video';
});

/* ============ 3. REPRODUCTOR DE AUDIO PERSONALIZADO ============ */
const narration = document.getElementById('narration');
const playPauseBtn = document.getElementById('playPauseBtn');
const muteBtn = document.getElementById('muteBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');

playPauseBtn.addEventListener('click', ()=>{
  if(narration.paused){
    narration.play();
    playPauseBtn.textContent = '⏸';
  }else{
    narration.pause();
    playPauseBtn.textContent = '▶';
  }
});
muteBtn.addEventListener('click', ()=>{
  narration.muted = !narration.muted;
  muteBtn.textContent = narration.muted ? '🔇' : '🔊';
});
narration.addEventListener('timeupdate', ()=>{
  const pct = (narration.currentTime / narration.duration) * 100 || 0;
  progressFill.style.width = pct + '%';
});
progressBar.addEventListener('click', (e)=>{
  const rect = progressBar.getBoundingClientRect();
  const ratio = (e.clientX - rect.left) / rect.width;
  narration.currentTime = ratio * narration.duration;
});

/* ============ 4. EFECTO DE SONIDO INTERACTIVO (sintetizado, sin archivos) ============ */
function playClickTone(freq){
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.15, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
  osc.connect(gain).connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.25);
}
document.getElementById('reportBtn').addEventListener('click', ()=> playClickTone(440));
document.getElementById('trustBtn').addEventListener('click', ()=> playClickTone(220));