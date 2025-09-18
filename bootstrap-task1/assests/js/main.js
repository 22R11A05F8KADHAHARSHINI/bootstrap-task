// assets/js/main.js

// Bootstrap custom form validation + fake submit action
(function () {
  'use strict'

  // Get the contact form
  const form = document.getElementById('contactForm');
  if (!form) return; // exit if not on contact page

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      return;
    }

    // If valid, show a success message (simulate submit)
    const alertDiv = document.getElementById('formAlert');
    alertDiv.style.display = 'block';
    alertDiv.className = 'alert alert-success';
    alertDiv.innerText = '✅ Thanks! Your message has been sent (simulated).';

    // Clear form fields
    form.reset();
    form.classList.remove('was-validated');
  }, false)
})();
