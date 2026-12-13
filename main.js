{
  const d = document, root = d.documentElement;
  root.classList.add('js');
  const nav = d.querySelector('.nav');
  const bar = d.querySelector('.progress span');
  const hero = d.querySelector('.hero');

  const onScroll = () => {
    const max = root.scrollHeight - innerHeight;
    bar.style.setProperty('--p', max > 0 ? scrollY / max : 0);
    nav.classList.toggle('solid', scrollY > hero.offsetHeight * 0.8);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // reveal on scroll
  const reveals = d.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const ro = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); ro.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    reveals.forEach((el) => ro.observe(el));
  } else reveals.forEach((el) => el.classList.add('in'));

  // active chapter + nav surface
  const links = new Map([...d.querySelectorAll('.links a[href^="#"]')].map((a) => [a.getAttribute('href').slice(1), a]));
  const sections = d.querySelectorAll('section.chapter, footer.contact');
  const so = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      const a = links.get(e.target.id);
      if (a) a.setAttribute('aria-current', 'true');
      nav.classList.toggle('on-concrete', e.target.classList.contains('concrete'));
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach((s) => so.observe(s));

  // mobile menu
  const btn = d.querySelector('.menu-btn'), menu = d.getElementById('menu');
  const setMenu = (open) => { btn.setAttribute('aria-expanded', open); menu.hidden = !open; btn.textContent = open ? 'Close' : 'Menu'; };
  btn.addEventListener('click', () => setMenu(menu.hidden));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  d.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); btn.focus(); } });

  // YouTube facade
  d.querySelectorAll('.video').forEach((v) => {
    const a = v.querySelector('.video-facade');
    const warm = () => {
      if (v.dataset.warm) return; v.dataset.warm = 1;
      ['https://www.youtube-nocookie.com', 'https://i.ytimg.com'].forEach((h) => { const l = d.createElement('link'); l.rel = 'preconnect'; l.href = h; d.head.appendChild(l); });
    };
    a.addEventListener('pointerenter', warm, { once: true });
    a.addEventListener('focus', warm, { once: true });
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const f = d.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0&modestbranding=1`;
      f.title = 'Tortuga AgTech film';
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      a.replaceWith(f);
      f.focus();
    });
  });

  // copy email
  d.querySelectorAll('.copy').forEach((b) => b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'Copied'; }
    catch { b.textContent = b.dataset.copy; }
    setTimeout(() => (b.textContent = 'Copy email'), 2000);
  }));
}
