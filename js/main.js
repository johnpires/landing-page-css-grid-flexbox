/**
 * DevFlow Landing Page — JavaScript
 * Curso: Landing Page Moderna com CSS Grid, Flexbox e Animações
 * https://destinodev.com/cursos/landing-page-css-grid-flexbox
 */

// =============================================
// 1. MENU HAMBURGER (MOBILE)
// =============================================

const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

if (navToggle && navLinks) {
  // Abre/fecha o menu ao clicar no botão hamburger
  navToggle.addEventListener('click', () => {
    const isOpen = navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    // Bloqueia o scroll do body quando o menu está aberto
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Fecha o menu ao clicar em qualquer link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Fecha ao clicar fora do menu
  document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navLinks.contains(e.target)) {
      closeMenu();
    }
  });

  // Fecha ao pressionar Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });

  function closeMenu() {
    navToggle.classList.remove('open');
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
}

// =============================================
// 2. SCROLL ANIMATIONS (INTERSECTION OBSERVER)
// =============================================

const scrollObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Para de observar após animar — evita re-animação
        scrollObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  }
);

// Observa todos os elementos com a classe animate-on-scroll
document.querySelectorAll('.animate-on-scroll').forEach(el => {
  scrollObserver.observe(el);
});

// =============================================
// 3. NAVBAR: SOMBRA AO ROLAR
// =============================================

const navbar = document.querySelector('.navbar');

if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.4)';
    } else {
      navbar.style.boxShadow = 'none';
    }
  }, { passive: true });
}

// =============================================
// 4. SCROLL SUAVE PARA ÂNCORAS
// =============================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (href === '#') return;

    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      const navbarHeight = navbar ? navbar.offsetHeight : 0;
      const targetY = target.getBoundingClientRect().top + window.scrollY - navbarHeight - 16;
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  });
});

// =============================================
// 5. NEWSLETTER FORM
// =============================================

const newsletterForm = document.querySelector('.newsletter-form');

if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    const btn   = newsletterForm.querySelector('button');

    if (!input.value || !input.value.includes('@')) {
      input.style.borderColor = '#ef4444';
      setTimeout(() => { input.style.borderColor = ''; }, 2000);
      return;
    }

    btn.textContent = 'Inscrito! ✓';
    btn.disabled = true;
    btn.style.background = '#22c55e';
    input.value = '';

    setTimeout(() => {
      btn.textContent = 'Assinar';
      btn.disabled = false;
      btn.style.background = '';
    }, 3000);
  });
}
