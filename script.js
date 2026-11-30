/**
 * Rajaji Wild Trails — Interactive Booking & UI Logic
 */
(() => {
  // Update this number to Jeeshan Malik's active WhatsApp number (with country code, no '+')
  const WHATSAPP_NUMBER = '919876543210';

  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const bookingForm = document.getElementById('safari-booking-form');
  const zoneSelect = document.getElementById('safari-zone');
  const packageSelect = document.getElementById('safari-package');
  const dateInput = document.getElementById('safari-date');
  const formError = document.getElementById('form-error');
  const formConfirmation = document.getElementById('form-confirmation');
  const inquiryPreview = document.getElementById('inquiry-preview');
  const manualWaLink = document.getElementById('manual-wa-link');
  const copyInquiryBtn = document.getElementById('copy-inquiry-btn');
  const currentYearEl = document.getElementById('current-year');

  if (currentYearEl) {
    currentYearEl.textContent = String(new Date().getFullYear());
  }

  // Prevent selecting past dates
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    if (!dateInput.value) {
      dateInput.value = today;
    }
  }

  // Mobile navigation toggle
  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  function scrollToBookingForm() {
    const target = document.getElementById('book-safari');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  // Pre-select safari zone from zone cards
  document.querySelectorAll('.select-zone-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const zone = btn.getAttribute('data-zone');
      if (zone && zoneSelect) {
        zoneSelect.value = zone;
      }
      scrollToBookingForm();
    });
  });

  // Pre-select package from package cards
  document.querySelectorAll('.select-pkg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkg = btn.getAttribute('data-package');
      if (pkg && packageSelect) {
        packageSelect.value = pkg;
      }
      scrollToBookingForm();
    });
  });

  // Form validation & WhatsApp inquiry builder
  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (formError) formError.hidden = true;
      if (formConfirmation) formConfirmation.hidden = true;

      const name = document.getElementById('guest-name')?.value.trim() || '';
      const phone = document.getElementById('guest-phone')?.value.trim() || '';
      const zone = zoneSelect?.value || 'Chilla Range';
      const pkg = packageSelect?.value || 'Standard Jungle Jeep Safari (3 Hours)';
      const date = dateInput?.value || '';
      const slot = document.getElementById('safari-slot')?.value || '';
      const guests = document.getElementById('guest-count')?.value || '2';
      const pickup = document.getElementById('pickup-needed')?.value || '';
      const notes = document.getElementById('guest-notes')?.value.trim() || '';

      const digitsOnly = phone.replace(/\D/g, '');
      if (!name || digitsOnly.length < 10 || !date) {
        if (formError) {
          formError.textContent =
            'Please enter your name, a valid 10-digit WhatsApp/phone number, and your preferred safari date.';
          formError.hidden = false;
        }
        return;
      }

      const lines = [
        'Hello Jeeshan, I would like to book a Rajaji National Park Jeep Safari:',
        `• Name: ${name}`,
        `• Phone: ${phone}`,
        `• Zone: ${zone}`,
        `• Package: ${pkg}`,
        `• Date: ${date}`,
        `• Slot: ${slot}`,
        `• Guests: ${guests}`,
        `• Pickup: ${pickup}`,
      ];

      if (notes) {
        lines.push(`• Notes: ${notes}`);
      }

      const message = lines.join('\n');
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

      if (inquiryPreview) inquiryPreview.textContent = message;
      if (manualWaLink) manualWaLink.href = waUrl;
      if (formConfirmation) formConfirmation.hidden = false;

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  // Copy inquiry text fallback
  if (copyInquiryBtn && inquiryPreview) {
    copyInquiryBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(inquiryPreview.textContent || '');
        copyInquiryBtn.textContent = 'Copied!';
        setTimeout(() => {
          copyInquiryBtn.textContent = 'Copy Inquiry Text';
        }, 2000);
      } catch {
        copyInquiryBtn.textContent = 'Select & Copy Manually';
      }
    });
  }
})();
