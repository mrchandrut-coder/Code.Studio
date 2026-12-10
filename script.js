const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Project URLs are intentionally placeholders. Replace each href="#contact"
// on a project link in index.html with its real demo or case-study URL.

const inquiryForm = document.getElementById('inquiry-form');
const formStatus = document.getElementById('form-status');

if (inquiryForm && formStatus) {
  inquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = '';
    formStatus.classList.remove('is-success');

    if (!inquiryForm.checkValidity()) {
      inquiryForm.reportValidity();
      return;
    }

    const formData = new FormData(inquiryForm);
    const name = String(formData.get('name') || '').trim();

    // Front-end confirmation only: no data is transmitted or stored. Keep the
    // completed fields visible so the visitor can copy the details into an email.
    formStatus.textContent = `Thanks, ${name}! Your details passed the form checks. This preview form has not sent your enquiry—please email your completed details to mrchandru.t@gmail.com using the address below.`;
    formStatus.classList.add('is-success');
  });
}
