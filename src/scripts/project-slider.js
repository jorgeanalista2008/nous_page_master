const slider = document.querySelector('.project-slider');
const track = slider?.querySelector('.project-grid');
const controls = slider?.querySelector('.slider-controls');
const previous = slider?.querySelector('[data-direction="previous"]');
const next = slider?.querySelector('[data-direction="next"]');

if (track && controls && previous && next) {
  let animation = 0;
  let target = 0;

  const updateControls = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    controls.hidden = maxScroll <= 1;
    previous.disabled = track.scrollLeft <= 1 && !animation;
    next.disabled = track.scrollLeft >= maxScroll - 1 && !animation;
  };

  const stopAnimation = () => {
    cancelAnimationFrame(animation);
    animation = 0;
    track.style.scrollSnapType = '';
    target = track.scrollLeft;
  };

  const move = (direction) => {
    const card = track.querySelector('.project-card');
    if (!card) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const start = track.scrollLeft;
    const destination = Math.max(0, Math.min(maxScroll, (animation ? target : start) + direction * step));
    cancelAnimationFrame(animation);
    target = destination;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      track.scrollLeft = destination;
      animation = 0;
      updateControls();
      return;
    }

    // El ajuste automático se desactiva durante la animación para evitar que
    // el navegador compita con el desplazamiento calculado fotograma a fotograma.
    track.style.scrollSnapType = 'none';
    const duration = 480;
    let started;
    const animate = (time) => {
      if (started === undefined) started = time;
      const progress = Math.min((time - started) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      track.scrollLeft = start + (destination - start) * eased;
      if (progress < 1) {
        animation = requestAnimationFrame(animate);
      } else {
        animation = 0;
        track.style.scrollSnapType = '';
        updateControls();
      }
    };
    animation = requestAnimationFrame(animate);
    updateControls();
  };

  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('pointerdown', stopAnimation, { passive: true });
  track.addEventListener('wheel', stopAnimation, { passive: true });
  track.addEventListener('scroll', updateControls, { passive: true });
  window.addEventListener('resize', () => { stopAnimation(); updateControls(); }, { passive: true });
  if ('ResizeObserver' in window) new ResizeObserver(updateControls).observe(track);
  updateControls();
}
