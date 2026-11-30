/**
 * Haridwar Tiger Safari — Interactive Booking & UI Logic
 */
(() => {
  const WHATSAPP_NUMBER = '919012887483';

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

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    if (!dateInput.value) {
      dateInput.value = today;
    }
  }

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

  document.querySelectorAll('.select-zone-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const zone = btn.getAttribute('data-zone');
      if (zone && zoneSelect) {
        zoneSelect.value = zone;
      }
      scrollToBookingForm();
    });
  });

  document.querySelectorAll('.select-pkg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkg = btn.getAttribute('data-package');
      if (pkg && packageSelect) {
        packageSelect.value = pkg;
      }
      scrollToBookingForm();
    });
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (formError) formError.hidden = true;
      if (formConfirmation) formConfirmation.hidden = true;

      const name = document.getElementById('guest-name')?.value.trim() || '';
      const phone = document.getElementById('guest-phone')?.value.trim() || '';
      const zone = zoneSelect?.value || 'Chilla Zone';
      const pkg = packageSelect?.value || 'Complete Jeep Safari Package (INR 3,500 - 5,000)';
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
        'Hello Haridwar Tiger Safari (Mr. Jeeshan Malik), I would like to book a Rajaji National Park Jeep Safari:',
        `• Name: ${name}`,
        `• Phone: ${phone}`,
        `• Zone: ${zone}`,
        `• Package: ${pkg}`,
        `• Date: ${date}`,
        `• Shift: ${slot}`,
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

/* Interactive Safari Cost Calculator */
(() => {
  const WHATSAPP_NUMBER = '919012887483';
  const visitorEl = document.getElementById('calc-visitor');
  const adultsEl = document.getElementById('calc-adults');
  const childrenEl = document.getElementById('calc-children');
  const pickupEl = document.getElementById('calc-pickup');
  const zoneEl = document.getElementById('calc-zone');

  if (!visitorEl || !adultsEl || !childrenEl || !pickupEl) return;

  const gypsyCostEl = document.getElementById('calc-gypsy-cost');
  const guideCostEl = document.getElementById('calc-guide-cost');
  const permitCostEl = document.getElementById('calc-permit-cost');
  const taxCostEl = document.getElementById('calc-tax-cost');
  const pickupCostEl = document.getElementById('calc-pickup-cost');
  const totalCostEl = document.getElementById('calc-total-cost');
  const perPersonEl = document.getElementById('calc-per-person');
  const waBtn = document.getElementById('calc-wa-btn');

  const formatINR = (num) => `₹${num.toLocaleString('en-IN')}`;

  function updateCalculator() {
    const isForeigner = visitorEl.value === 'foreigner';
    const adults = Math.max(1, Math.min(6, parseInt(adultsEl.value, 10) || 1));
    const children = Math.max(0, Math.min(4, parseInt(childrenEl.value, 10) || 0));
    const pickupFee = parseInt(pickupEl.value, 10) || 0;
    const zone = zoneEl ? zoneEl.value : 'Chilla Zone';

    const gypsyFee = 3000;
    const guideFee = 1000;
    const roadTax = isForeigner ? 500 : 250;
    const adultPermit = isForeigner ? 600 : 500;
    const childPermit = isForeigner ? 250 : 150;

    const permitTotal = adults * adultPermit + children * childPermit;
    const total = gypsyFee + guideFee + roadTax + permitTotal + pickupFee;
    const totalPeople = adults + children;
    const perPerson = Math.round(total / totalPeople);

    if (gypsyCostEl) gypsyCostEl.textContent = formatINR(gypsyFee);
    if (guideCostEl) guideCostEl.textContent = formatINR(guideFee);
    if (permitCostEl) permitCostEl.textContent = formatINR(permitTotal);
    if (taxCostEl) taxCostEl.textContent = formatINR(roadTax);
    if (pickupCostEl) pickupCostEl.textContent = pickupFee > 0 ? formatINR(pickupFee) : '₹0 (Gate Reporting)';
    if (totalCostEl) totalCostEl.textContent = formatINR(total);
    if (perPersonEl) {
      perPersonEl.textContent = `Approx. ${formatINR(perPerson)} per person (${totalPeople} guest${totalPeople > 1 ? 's' : ''}) — tip: up to 6 guests share the same ₹3,000 Gypsy!`;
    }

    if (waBtn) {
      const pickupLabel = pickupEl.options[pickupEl.selectedIndex]?.text || 'Gate Reporting';
      const msg = [
        'Hello Mr. Jeeshan Malik (Haridwar Tiger Safari), I calculated my Rajaji Safari estimate:',
        `• Visitor Type: ${isForeigner ? 'Foreigner' : 'Indian'}`,
        `• Zone: ${zone}`,
        `• Adults: ${adults}, Children (5–12 yrs): ${children}`,
        `• Pickup: ${pickupLabel}`,
        `• Estimated Total: ${formatINR(total)} (Gypsy + Guide + Govt Permits/Tax)`,
        'Please confirm slot availability!'
      ].join('\n');
      waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
    }
  }

  [visitorEl, adultsEl, childrenEl, pickupEl, zoneEl].forEach((el) => {
    if (el) el.addEventListener('change', updateCalculator);
    if (el && el.tagName === 'INPUT') el.addEventListener('input', updateCalculator);
  });

  updateCalculator();
})();
