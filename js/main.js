/* ==========================================================================
   SHARED SITE INTERACTIONS — NAV, REVEALS, MODAL, CLIPBOARD
   ========================================================================== */
(function () {
  document.documentElement.classList.add('js-ready');

  // 1. Sticky Navigation Scroll Transition
  const header = document.getElementById('site-header');
  function updateHeaderState() {
    if (!header) return;
    if (window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });

  // 2. Mobile Navigation Drawer
  const navToggle = document.getElementById('nav-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  function setMenuOpen(isOpen) {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.classList.toggle('is-open', isOpen);
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener('click', function () {
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });
  }

  // 3. IntersectionObserver Scroll Reveals
  const revealNodes = document.querySelectorAll('.reveal');
  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealNodes.forEach(function (node) {
      node.classList.add('is-visible');
    });
  } else {
    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealNodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  // 4. CV Summary Modal (Privacy-Safe, Accessible)
  const cvModal = document.getElementById('cv-modal');
  const openCvTriggers = document.querySelectorAll('[data-open-cv]');
  const closeCvTrigger = document.getElementById('cv-modal-close');
  let lastFocusedEl = null;

  function openCvModal() {
    if (!cvModal) return;
    lastFocusedEl = document.activeElement;
    cvModal.classList.add('is-open');
    cvModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeCvTrigger) closeCvTrigger.focus();
  }

  function closeCvModal() {
    if (!cvModal) return;
    cvModal.classList.remove('is-open');
    cvModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  openCvTriggers.forEach(function (btn) {
    btn.addEventListener('click', openCvModal);
  });

  if (closeCvTrigger) {
    closeCvTrigger.addEventListener('click', closeCvModal);
  }

  if (cvModal) {
    cvModal.addEventListener('click', function (event) {
      if (event.target === cvModal) closeCvModal();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && cvModal.classList.contains('is-open')) {
        closeCvModal();
      }
    });
  }

  // 5. Copy-to-Clipboard Email Helper
  document.querySelectorAll('[data-copy-text]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const text = btn.getAttribute('data-copy-text');
      const feedbackId = btn.getAttribute('data-feedback-target');
      const feedbackEl = feedbackId ? document.getElementById(feedbackId) : null;

      if (!text || !navigator.clipboard) return;
      navigator.clipboard.writeText(text).then(function () {
        if (feedbackEl) {
          feedbackEl.textContent = 'Copied ' + text + ' to clipboard.';
          setTimeout(function () {
            feedbackEl.textContent = '';
          }, 3000);
        }
      });
    });
  });

  // 6. Dynamic Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
