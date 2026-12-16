/* ==========================================================================
   Pantai Permai Resort - Interactive Behaviours & Form Validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Close Mobile Navbar Automatically After Tapping a Nav Link
  const navCollapseEl = document.getElementById('navbarNav');
  const navLinks = document.querySelectorAll('#navbarNav .nav-link');
  if (navCollapseEl) {
    const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl, { toggle: false });
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992 && navCollapseEl.classList.contains('show')) {
          bsCollapse.hide();
        }
      });
    });
  }

  // 3. Highlight Active Navigation Link Based on Scroll Position
  const sections = document.querySelectorAll('header[id], section[id]');
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          link.removeAttribute('aria-current');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');
          }
        });
      }
    });
  };
  window.addEventListener('scroll', updateActiveNav);

  // 4. Pre-select Room Type When Clicking "Book" on a Room Card
  const roomSelect = document.getElementById('roomType');
  const bookButtons = document.querySelectorAll('.book-room-btn');
  bookButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedRoom = btn.getAttribute('data-room');
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  // 5. Claim Offer Modal Action -> Pre-fill Promo Code & Scroll to Form
  const claimOfferBtn = document.getElementById('claimOfferBtn');
  const offerModalEl = document.getElementById('offerModal');
  const specialRequestField = document.getElementById('specialRequest');
  if (claimOfferBtn && offerModalEl) {
    claimOfferBtn.addEventListener('click', () => {
      const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
      if (modalInstance) {
        modalInstance.hide();
      }
      if (roomSelect) {
        roomSelect.value = 'Sea View Deluxe';
      }
      if (specialRequestField && !specialRequestField.value.includes('PERMAI20')) {
        specialRequestField.value = 'Promo Code: PERMAI20 (20% Sea View Deluxe Offer)';
      }
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 6. Bootstrap Form Validation & Success Alert
  const bookingForm = document.getElementById('bookingForm');
  const successAlert = document.getElementById('bookingSuccessAlert');
  const closeAlertBtn = document.getElementById('closeSuccessAlert');

  if (closeAlertBtn && successAlert) {
    closeAlertBtn.addEventListener('click', () => {
      successAlert.classList.add('d-none');
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        // Show success alert and reset form
        successAlert.classList.remove('d-none');
        bookingForm.reset();
        bookingForm.classList.remove('was-validated');
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        // Trigger Bootstrap validation feedback messages
        successAlert.classList.add('d-none');
        bookingForm.classList.add('was-validated');
      }
    });
  }
});