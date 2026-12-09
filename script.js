const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        const category = button.dataset.category;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        menuItems.forEach(item => {
            if (category === "all" || item.dataset.category === category) {
                item.classList.remove("hidden");
            } else {
                item.classList.add("hidden");
            }
        });
    });
});

const orderButtons = document.querySelectorAll(".order-btn");

orderButtons.forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = button.dataset.price;

        const dialog = document.createElement("dialog");
        dialog.className = "order-dialog";

        dialog.innerHTML = `
            <h2>Confirm Your Order</h2>
            <p>Item: ${name}</p>
            <p>Price: $${price}</p>
            <button class="confirm-btn">Confirm</button>
            <button class="cancel-btn">Cancel</button>
        `;

        document.body.appendChild(dialog);
        dialog.showModal();

        dialog.querySelector(".confirm-btn").addEventListener("click", () => {
            console.log("Order confirmed:", name, "$" + price);
            dialog.close();
            dialog.remove();
        });

        dialog.querySelector(".cancel-btn").addEventListener("click", () => {
            dialog.close();
            dialog.remove();
        });

        dialog.addEventListener("cancel", () => {
            dialog.remove();
        });
    });
});
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const errors = [];

        if (!name) {
            errors.push("Name is required.");
        }

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            errors.push("Please enter a valid email address.");
        }

        if (!message) {
            errors.push("Message is required.");
        }

        const formMessage = document.getElementById("formMessage");

        if (errors.length > 0) {
            formMessage.innerHTML = "<ul>" +
                errors.map(error => `<li>${error}</li>`).join("") +
                "</ul>";
        } else {
            contactForm.innerHTML = "";
            formMessage.textContent = "Message Sent!";
            formMessage.className = "success-message";
        }
    });
}
const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function() {
        siteNav.classList.toggle("open");

        const isOpen = siteNav.classList.contains("open");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });
}