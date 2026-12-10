/* ==========================================================================
   CINEMATIC INTRO CONTROLLER
   Runs once per browser session; bypassed automatically for reduced-motion
   or when JavaScript is unavailable.
   ========================================================================== */
(function () {
  const curtain = document.getElementById('intro-curtain');
  const skipBtn = document.getElementById('intro-skip');
  const root = document.documentElement;

  if (!root.classList.contains('intro-active') || !curtain) {
    return;
  }

  let finished = false;
  let expandTimer = null;
  let closeTimer = null;

  function completeIntro(immediate) {
    if (finished) return;
    finished = true;
    clearTimeout(expandTimer);
    clearTimeout(closeTimer);

    try {
      sessionStorage.setItem('amar_intro_seen', '1');
    } catch (_) {
      // Ignore storage restrictions
    }

    if (immediate) {
      root.classList.remove('intro-active');
      curtain.setAttribute('aria-hidden', 'true');
      return;
    }

    curtain.classList.add('is-expanding');
    setTimeout(function () {
      curtain.classList.add('is-leaving');
      setTimeout(function () {
        root.classList.remove('intro-active');
        curtain.setAttribute('aria-hidden', 'true');
      }, 520);
    }, 280);
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', function () {
      completeIntro(true);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !finished) {
      completeIntro(true);
    }
  });

  expandTimer = setTimeout(function () {
    completeIntro(false);
  }, 1950);

  // Failsafe in case timers are throttled
  closeTimer = setTimeout(function () {
    completeIntro(true);
  }, 3200);
})();
