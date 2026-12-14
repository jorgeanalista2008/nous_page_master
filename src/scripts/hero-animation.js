const canvas = document.querySelector('#code-canvas');
const hero = document.querySelector('.hero');
const context = canvas?.getContext('2d');

if (canvas && hero && context) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const symbols = ['</>', '{ }', '=>', '01', '[ ]', '&&', 'const', '()', '/>', '+='];
  const pointer = { x: -1000, y: -1000 };
  let width = 0;
  let height = 0;
  let particles = [];
  let frame = 0;
  let visible = true;
  let lastTime = 0;

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.max(18, Math.min(48, Math.floor(width * height / 14500)));
    particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      drift: (Math.random() - 0.5) * 0.2,
      speed: 0.14 + Math.random() * 0.28,
      size: 11 + Math.random() * 9,
      opacity: 0.16 + Math.random() * 0.27,
      symbol: symbols[index % symbols.length],
      phase: Math.random() * Math.PI * 2,
    }));
    if (reducedMotion.matches) draw(0, false);
  }

  function draw(time, animate = true) {
    context.clearRect(0, 0, width, height);
    const delta = lastTime ? Math.min((time - lastTime) / 16.67, 2) : 1;
    lastTime = time;
    for (const particle of particles) {
      if (animate) {
        particle.y -= particle.speed * delta;
        particle.x += (particle.drift + Math.sin(time * 0.0005 + particle.phase) * 0.12) * delta;
        if (particle.y < -25) { particle.y = height + 20; particle.x = Math.random() * width; }
        if (particle.x < -60) particle.x = width + 40;
        if (particle.x > width + 60) particle.x = -40;
      }
      const dx = particle.x - pointer.x;
      const dy = particle.y - pointer.y;
      const distance = Math.hypot(dx, dy);
      const influence = Math.max(0, 1 - distance / 190);
      const offset = influence * 25;
      const x = particle.x + (distance ? dx / distance * offset : 0);
      const y = particle.y + (distance ? dy / distance * offset : 0);
      context.font = `600 ${particle.size}px monospace`;
      context.fillStyle = `rgba(103, 196, 255, ${Math.min(0.8, particle.opacity + influence * 0.35)})`;
      context.fillText(particle.symbol, x, y);
      if (influence > 0.1 && !reducedMotion.matches) {
        context.beginPath();
        context.moveTo(x, y);
        context.lineTo(pointer.x, pointer.y);
        context.strokeStyle = `rgba(83, 181, 255, ${influence * 0.17})`;
        context.lineWidth = 1;
        context.stroke();
      }
    }
  }

  function tick(time) {
    draw(time);
    frame = requestAnimationFrame(tick);
  }

  function updatePlayback() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    if (reducedMotion.matches) draw(0, false);
    else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  }

  hero.addEventListener('pointermove', (event) => {
    if (reducedMotion.matches || event.pointerType === 'touch') return;
    const bounds = canvas.getBoundingClientRect();
    pointer.x = event.clientX - bounds.left;
    pointer.y = event.clientY - bounds.top;
  });
  hero.addEventListener('pointerleave', () => { pointer.x = -1000; pointer.y = -1000; });
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', updatePlayback);
  reducedMotion.addEventListener('change', updatePlayback);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; updatePlayback(); }).observe(hero);
  }
  resize();
  updatePlayback();
}
