/* ==========================================================================
   SUBPAGE INTERACTIONS — PROJECT FILTERS, LIGHTBOX & CONTACT COMPOSE WORKFLOW
   ========================================================================== */
(function () {
  // 1. Project Category Filter (for confirmed project entries)
  const filterButtons = document.querySelectorAll('[data-filter]');
  const filterItems = document.querySelectorAll('[data-category]');

  if (filterButtons.length && filterItems.length) {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const target = btn.getAttribute('data-filter');

        filterButtons.forEach(function (b) {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        filterItems.forEach(function (item) {
          const cat = item.getAttribute('data-category');
          const visible = target === 'all' || cat === target;
          item.style.display = visible ? '' : 'none';
        });
      });
    });
  }

  // 2. Responsive Full-Screen Image Viewer (Lightbox)
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastTrigger = null;

  function openLightbox(src, alt, title) {
    if (!lightbox || !lightboxImg) return;
    lastTrigger = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || title || 'Project preview';
    if (lightboxTitle) lightboxTitle.textContent = title || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll('[data-lightbox-src]').forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      openLightbox(
        trigger.getAttribute('data-lightbox-src'),
        trigger.getAttribute('data-lightbox-alt'),
        trigger.getAttribute('data-lightbox-title')
      );
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) {
        closeLightbox();
      }
    });
  }

  // 3. Static-Hosting Reliable Contact Enquiry Compose + Copy Workflow
  // Never falsely claims a message was submitted to a backend server.
  const contactForm = document.getElementById('contact-enquiry-form');
  const copyEnquiryBtn = document.getElementById('copy-enquiry-btn');
  const statusBox = document.getElementById('contact-form-status');

  function buildEnquiryPayload() {
    if (!contactForm) return null;
    const name = (document.getElementById('enquiry-name') || {}).value || '';
    const email = (document.getElementById('enquiry-email') || {}).value || '';
    const topic = (document.getElementById('enquiry-topic') || {}).value || 'General Enquiry';
    const message = (document.getElementById('enquiry-message') || {}).value || '';

    const subject = '[Portfolio Enquiry] ' + topic + (name ? ' — ' + name.trim() : '');
    const bodyLines = [
      'Name: ' + (name.trim() || 'Not provided'),
      'Reply Email: ' + (email.trim() || 'Not provided'),
      'Enquiry Type: ' + topic,
      '',
      'Message:',
      message.trim()
    ];
    return {
      subject: subject,
      body: bodyLines.join('\n'),
      fullText: 'To: amarshanmukh@gmail.com\nSubject: ' + subject + '\n\n' + bodyLines.join('\n')
    };
  }

  function showStatus(msg) {
    if (!statusBox) return;
    statusBox.textContent = msg;
    statusBox.classList.add('is-visible');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      const payload = buildEnquiryPayload();
      if (!payload) return;

      const mailtoUrl =
        'mailto:amarshanmukh@gmail.com?subject=' +
        encodeURIComponent(payload.subject) +
        '&body=' +
        encodeURIComponent(payload.body);

      showStatus(
        'Opening your default email client addressed to amarshanmukh@gmail.com. ' +
          'Because this is a static portfolio site, nothing is transmitted automatically in the background—please send the composed email or use "Copy Draft" below.'
      );
      window.location.href = mailtoUrl;
    });
  }

  if (copyEnquiryBtn) {
    copyEnquiryBtn.addEventListener('click', function () {
      if (contactForm && !contactForm.reportValidity()) return;
      const payload = buildEnquiryPayload();
      if (!payload || !navigator.clipboard) return;

      navigator.clipboard.writeText(payload.fullText).then(function () {
        showStatus(
          'Your formatted enquiry draft and recipient address (amarshanmukh@gmail.com) have been copied to your clipboard.'
        );
      });
    });
  }
})();
