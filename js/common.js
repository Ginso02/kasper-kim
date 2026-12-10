(() => {
  if (!document.querySelector('.site-footer')) {
    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.innerHTML = '<div><span class="eyebrow">Continue exploring</span><h2 class="footer-heading">Stay<br>curious.</h2></div><div class="footer-links"><a href="./project.html">Works</a><a href="./art-lab.html">Art Lab</a><a href="./about.html">About</a><a href="./news.html">Journal</a><a href="./contact.html">Contact</a></div><div class="footer-bottom"><span>© 2024 Kasper Kim</span><a href="#top">Back to top ↑</a></div>';
    document.body.id ||= 'top';
    document.body.appendChild(footer);
  }
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    const close = () => { nav.classList.remove('open'); document.body.classList.remove('menu-open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = 'Menu +'; };
    toggle.addEventListener('click', () => {
      const open = !nav.classList.contains('open');
      nav.classList.toggle('open', open); document.body.classList.toggle('menu-open', open);
      toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? 'Close ×' : 'Menu +';
      if (open) nav.querySelector('a')?.focus();
    });
    nav.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { close(); toggle.focus(); } });
  }
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) items.forEach(el => el.classList.add('visible'));
  else {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), {threshold:.1});
    items.forEach(el => observer.observe(el));
  }
})();
