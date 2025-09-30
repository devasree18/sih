// script.js - Simple interactivity for college project portal

document.addEventListener('DOMContentLoaded', function() {
    // Button click demo
    const demoBtn = document.getElementById('demoBtn');
    const message = document.getElementById('message');
    if (demoBtn) {
        demoBtn.addEventListener('click', function() {
            message.textContent = 'Button clicked! Welcome to the College Project Portal.';
            message.style.color = '#2a5298';
        });
    }

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            formStatus.textContent = 'Thank you for contacting us, ' + contactForm.name.value + '!';
            formStatus.style.color = '#2a5298';
            contactForm.reset();
        });
    }
});
