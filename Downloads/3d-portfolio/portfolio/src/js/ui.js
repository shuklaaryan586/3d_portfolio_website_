export function initUI() {
  // --- Loader with counter
  const loader = document.getElementById('loader');
  const num = document.getElementById('loader-num');
  let pct = 0;
  const tick = setInterval(() => {
    pct = Math.min(pct + Math.ceil(Math.random() * 18), 100);
    num.textContent = pct;
    if (pct >= 100) {
      clearInterval(tick);
      setTimeout(() => loader.classList.add('hidden'), 300);
    }
  }, 90);

  // --- Mobile nav toggle
  const toggle = document.getElementById('nav-toggle');
  const navList = document.querySelector('#nav ul');
  toggle.addEventListener('click', () => navList.classList.toggle('open'));
  navList.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => navList.classList.remove('open'))
  );

  // --- Active link highlighting via IntersectionObserver
  const sections = document.querySelectorAll('main section');
  const navLinks = document.querySelectorAll('[data-nav]');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((l) => l.classList.remove('active'));
          const match = document.querySelector(`[data-nav][href="#${entry.target.id}"]`);
          if (match) match.classList.add('active');
        }
      });
    },
    { rootMargin: '-45% 0px -45% 0px' }
  );
  sections.forEach((s) => observer.observe(s));

  // --- Simple reveal-on-scroll for projects & skills
  const revealEls = document.querySelectorAll('.project, .skill-group, .about-stats li');
  revealEls.forEach((el) => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity .6s ease, transform .6s ease';
  });
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = 'translateY(0)';
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));
}
