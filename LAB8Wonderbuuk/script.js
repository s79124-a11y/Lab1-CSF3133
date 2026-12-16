// Automatically display the current year
document.querySelectorAll('.year').forEach(el => {
    el.textContent = new Date().getFullYear();
});

// Contact Form Validation
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const messageBox = document.getElementById('formMessage');

        // Check if all required fields are completed
        if (!contactForm.checkValidity()) {
            contactForm.classList.add('was-validated');

            messageBox.className = 'mt-3 error-message';
            messageBox.textContent =
                'Please complete all required fields with a valid email address.';

            contactForm.reportValidity();
            return;
        }

        // Get customer's name
        const name = document.getElementById('fullName').value.trim();

        // Display success message
        messageBox.className = 'mt-3 success-message';
        messageBox.textContent =
            `Thank you, ${name}! Your message has been recorded for this demo. No email has been sent.`;

        // Clear the form
        contactForm.reset();

        // Remove validation styling
        contactForm.classList.remove('was-validated');
    });
}