/**
 * VALUEX INNOVATIONS - CONTACT PAGE JAVASCRIPT
 * Handles contact form submission and WhatsApp redirection.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // Initialize AOS
    AOS.init({
        duration: 800,
        once: true
    });

    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent the default form submission

        // 1. Get Form Data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const interest = document.getElementById('interest').value;
        const message = document.getElementById('message').value;

        // 2. Format the WhatsApp Message
        // Using encodeURIComponent to handle special characters
        const whatsappMessage = encodeURIComponent(
            `*New Inquiry from Valuex Website*\n\n` +
            `*Name:* ${name}\n` +
            `*Email:* ${email}\n` +
            `*Phone:* ${phone}\n` +
            `*Interested in:* ${interest}\n\n` +
            `*Message:*\n${message}`
        );

        // 3. Your WhatsApp Number
        const yourWhatsAppNumber = '916302275510'; // Your number with country code, no "+" or spaces

        // 4. Create the WhatsApp Click-to-Chat URL
        const whatsappURL = `https://wa.me/${yourWhatsAppNumber}?text=${whatsappMessage}`;

        // 5. Open the WhatsApp URL in a new tab
        window.open(whatsappURL, '_blank');
        
        // Optional: Reset the form after submission
        contactForm.reset();
        
        // Optional: Show a success message
        alert('Thank you! You will now be redirected to WhatsApp to send your message.');
    });

});
