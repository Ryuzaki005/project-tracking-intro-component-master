(() => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  const iconOpen = document.querySelector('.icon-open');
  const iconClose = document.querySelector('.icon-close');
  const navLinks = nav.querySelectorAll('a');

  function openNav() {
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    iconOpen.hidden = true;
    iconClose.hidden = false;
  }

  function closeNav() {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    iconOpen.hidden = false;
    iconClose.hidden = true;
    toggle.focus();
  }

  function toggleNav() {
    if (nav.classList.contains('is-open')) {
      closeNav();
    } else {
      openNav();
    }
  }

  toggle.addEventListener('click', toggleNav);

  // Close on click outside
  document.addEventListener('click', (e) => {
    if (nav.classList.contains('is-open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
      closeNav();
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      closeNav();
    }
  });

  // Focus trap
  nav.addEventListener('keydown', (e) => {
    if (!nav.classList.contains('is-open')) return;
    if (e.key !== 'Tab') return;

    const focusable = Array.from(navLinks);
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
})();
