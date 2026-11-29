// ADD TO CART ALERT

const cartButtons = document.querySelectorAll(".add-to-cart");

cartButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        alert("Item added to cart! (Simulated but still Love ya~!)");
    });
});

// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        alert("Message submitted! (Simulated. Love ya~!)");

        contactForm.reset();
    });
}