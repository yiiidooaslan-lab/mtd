// Basit partikül animasyonu (arka planda)
// Dilersen hazır kütüphane (particles.js) ekleyebilirsin, burada vanilla JS ile minimal bir örnek var.

const canvas = document.createElement('canvas');
canvas.style.position = 'fixed';
canvas.style.top = 0;
canvas.style.left = 0;
canvas.style.width = '100vw';
canvas.style.height = '100vh';
canvas.style.zIndex = 0;
canvas.style.pointerEvents = 'none';
canvas.style.opacity = '0.18';
document.body.appendChild(canvas);

const ctx = canvas.getContext('2d');
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

const particles = Array.from({length: 28}).map(() => ({
  x: Math.random() * canvas.width,
  y: Math.random() * canvas.height,
  r: 12 + Math.random()*16,
  d: Math.random()*Math.PI*2,
  speed: 0.4 + Math.random()*0.6,
  color: Math.random()>0.5 ? '#ED3903' : '#2A3249',
}));

function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  particles.forEach(p => {
    p.x += Math.cos(p.d) * p.speed;
    p.y += Math.sin(p.d) * p.speed;
    p.d += Math.random()*0.04 - 0.02;
    if (p.x < 0 || p.x > canvas.width) p.x = Math.random()*canvas.width;
    if (p.y < 0 || p.y > canvas.height) p.y = Math.random()*canvas.height;
    ctx.beginPath();
    ctx.arc(p.x,p.y,p.r,0,2*Math.PI);
    ctx.fillStyle = p.color;
    ctx.fill();
  });
  requestAnimationFrame(animate);
}
animate();