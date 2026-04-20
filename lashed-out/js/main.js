/*
  ============================================
  LASHED OUT — main.js
  Author: [Your Name]
  Subject: WEDE5020
  Description: JavaScript for form validation,
               interactive elements, and DOM manipulation.
               This file will be completed in Part 3.
  ============================================
*/

/*
  PART 3 — TO DO:
  -----------------------------------------------
  1. Enquiry form validation (enquiry.html)
     - Validate: fullname, email, phone, date, service
     - Show error messages for invalid fields
     - On success: show estimated cost + availability response

  2. Contact form validation + mailto (contact.html)
     - Validate all required fields
     - On submit: compile message into mailto: link and open email client

  3. Gallery lightbox (gallery.html)
     - Click image to open in larger view
     - Close on click outside or ESC key

  4. FAQ accordion (contact.html)
     - Click question to toggle answer visibility

  5. Navigation scroll effect (all pages)
     - Add/remove class on header when page scrolls down

  6. Animations and transitions
     - Fade in service cards on scroll
     - Smooth hover effects
*/

// ---- FAQ Accordion (safe to use now — Part 1) ----
document.addEventListener('DOMContentLoaded', function () {
  const faqItems = document.querySelectorAll('.faq-question');

  faqItems.forEach(function (item) {
    item.addEventListener('click', function () {
      const answer = this.nextElementSibling;
      const isOpen = answer.style.display === 'block';

      // Close all answers first
      document.querySelectorAll('.faq-answer').forEach(function (a) {
        a.style.display = 'none';
      });
      document.querySelectorAll('.faq-question span').forEach(function (s) {
        s.textContent = '+';
      });

      // If it was closed, open it
      if (!isOpen) {
        answer.style.display = 'block';
        this.querySelector('span').textContent = '&#8722;';
      }
    });
  });
});
