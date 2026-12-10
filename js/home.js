(() => {
  const heroTitle = document.querySelector('.hero-title');
  const gallery = document.querySelector('.gallery-section');
  const stage = document.querySelector('.gallery-stage');
  const track = document.querySelector('.gallery-track');
  const progress = document.querySelector('.gallery-progress span');
  const images = [...document.querySelectorAll('.panel-image img')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width: 800px)');
  let ticking = false;
  function update() {
    ticking = false;
    const active = !mobile.matches && !reduce.matches;
    gallery.classList.toggle('is-horizontal', active);
    if (!active) { track.style.transform = ''; progress.style.transform = ''; heroTitle.style.transform = ''; images.forEach(img => img.style.removeProperty('--parallax')); return; }
    const gutter = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    const max = Math.max(0, track.scrollWidth - innerWidth + gutter);
    const scrollRange = Math.max(1, stage.offsetHeight - innerHeight);
    const p = Math.min(1, Math.max(0, -stage.getBoundingClientRect().top / scrollRange));
    track.style.transform = `translate3d(${-p * max}px,0,0)`;
    progress.style.transform = `scaleX(${1 + 2 * p})`;
    heroTitle.style.transform = `translate3d(0,${Math.min(scrollY, innerHeight) * .13}px,0)`;
    images.forEach(img => {
      const rect = img.getBoundingClientRect();
      const offset = Math.max(-22, Math.min(22, (rect.top + rect.height / 2 - innerHeight / 2) * -.04));
      img.style.setProperty('--parallax', offset + 'px');
    });
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  addEventListener('scroll', request, {passive:true}); addEventListener('resize', request);
  reduce.addEventListener('change', request); mobile.addEventListener('change', request);
  request();
})();
