// ==========================================================
// CCC PROFESSIONAL PORTFOLIO — script.js
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- footer year ---------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- mobile nav toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', isOpen);
  });
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------- scroll progress bar ---------- */
  const progressBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + '%';

    // scroll-to-top visibility
    scrollTopBtn.classList.toggle('visible', scrollTop > 500);
  });

  /* ---------- scroll to top ---------- */
  const scrollTopBtn = document.getElementById('scrollTop');
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- skill bars: animate on scroll into view ---------- */
  const skillChips = document.querySelectorAll('.skill-chip');
  skillChips.forEach(chip => {
    const bar = chip.querySelector('.skill-bar div');
    if (bar) chip.style.setProperty('--w', bar.style.width);
  });

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  skillChips.forEach(chip => skillObserver.observe(chip));

  /* ---------- generic scroll-reveal for sections ---------- */
  const revealTargets = document.querySelectorAll('.about-block, .project-card, .cert-card, .gallery-item');
  revealTargets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  });
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealTargets.forEach(el => revealObserver.observe(el));

  /* ---------- gallery tabs ---------- */
  const tabButtons = document.querySelectorAll('.tab-btn');
  const projectImgs = document.getElementById('projectImgs');
  const certImgs = document.getElementById('certImgs');
  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.dataset.tab;
      projectImgs.style.display = tab === 'projectImgs' ? 'grid' : 'none';
      certImgs.style.display = tab === 'certImgs' ? 'grid' : 'none';
    });
  });

  /* ---------- contact form (front-end only demo) ---------- */
  const contactForm = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // NOTE: This is a static front-end form. To actually receive messages,
    // connect this to a backend/service (e.g. Formspree, EmailJS, or your own API)
    // and replace this block with the real submit logic.
    formNote.textContent = 'Thank you! Your message has been noted. (Connect this form to an email service to receive real messages.)';
    contactForm.reset();
  });

  /* ---------- active nav link highlight on scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.getAttribute('id');
      const link = document.querySelector(`.main-nav a[href="#${id}"]`);
      if (!link) return;
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.style.color = '');
        link.style.color = 'var(--navy)';
      }
    });
  }, { rootMargin: '-40% 0px -50% 0px' });
  sections.forEach(sec => navObserver.observe(sec));

});
