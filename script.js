
// ===================================
// THE GOLDEN OVEN - WEBSITE JAVASCRIPT
// ===================================

// Replace this with the bakery's real WhatsApp number.
// Include country code 91, without + or spaces.
const WHATSAPP_NUMBER = "916380068288";

// ===================================
// MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// ===================================
// PRODUCT CATEGORY FILTER
// ===================================

const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class from all filters
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected filter
        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        productCards.forEach(card => {

            const category = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === category
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});

// ===================================
// WHATSAPP ORDER BUTTONS
// ===================================

function openWhatsApp(message) {

    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
        alert("Please configure the bakery's WhatsApp number in script.js.");
        return;
    }

    const url =
        `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll(".order-btn").forEach(button => {

    button.addEventListener("click", () => {

        const product = button.dataset.product;

        const message =
            `Hello! I would like to enquire about ordering ${product}. Please share more details.`;

        openWhatsApp(message);

    });

});

// ===================================
// CONTACT FORM
// ===================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name =
        document.getElementById("customerName").value.trim();

    const phone =
        document.getElementById("customerPhone").value.trim();

    const message =
        document.getElementById("customerMessage").value.trim();

    if (!name || !phone || !message) {
        alert("Please fill in all the fields.");
        return;
    }

    if (!/^[0-9+\-\s()]{7,20}$/.test(phone)) {
        alert("Please enter a valid phone number.");
        return;
    }

    const whatsappMessage =
        `Hello The Golden Oven!

Name: ${name}

Phone: ${phone}

Enquiry:
${message}

I would like to know more.`;

    openWhatsApp(whatsappMessage);

});

// ===================================
// FLOATING WHATSAPP BUTTON
// ===================================

const whatsappFloat = document.getElementById("whatsappFloat");

whatsappFloat.addEventListener("click", event => {

    event.preventDefault();

    openWhatsApp(
        "Hello The Golden Oven! I would like to know more about your bakery products."
    );

});

// ===================================
// AUTOMATIC FOOTER YEAR
// ===================================

document.getElementById("year").textContent =
    new Date().getFullYear();

console.log("The Golden Oven website loaded successfully!");