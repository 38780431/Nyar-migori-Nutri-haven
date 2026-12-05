const businessWhatsAppNumber = "254758946742";
const menuButton = document.querySelector("#menu-icon");
const navigation = document.querySelector("#site-navigation");

function setNavigationOpen(isOpen) {
    navigation.classList.toggle("active", isOpen);
    menuButton.classList.toggle("bx-menu", !isOpen);
    menuButton.classList.toggle("bx-x", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
}

menuButton.addEventListener("click", () => {
    setNavigationOpen(menuButton.getAttribute("aria-expanded") !== "true");
});

navigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setNavigationOpen(false));
});

const cart = new Map();
const cartSummary = document.querySelector("#cart-summary");
const cartItems = document.querySelector("#cart-items");
const cartCount = document.querySelector("#cart-count");
const cartTotal = document.querySelector("#cart-total");
const orderButton = document.querySelector("#order-via-whatsapp");

function formatPrice(amount) {
    return `Ksh. ${amount.toLocaleString("en-KE")}`;
}

function renderCart() {
    cartItems.replaceChildren();

    let totalQuantity = 0;
    let totalPrice = 0;

    if (cart.size === 0) {
        const emptyMessage = document.createElement("li");
        emptyMessage.textContent = "Your cart is empty.";
        cartItems.append(emptyMessage);
    }

    cart.forEach((item, name) => {
        totalQuantity += item.quantity;
        totalPrice += item.price * item.quantity;

        const row = document.createElement("li");
        const nameLabel = document.createElement("span");
        const priceLabel = document.createElement("span");
        const removeButton = document.createElement("button");

        nameLabel.className = "cart-item-name";
        nameLabel.textContent = `${name} × ${item.quantity}`;
        priceLabel.textContent = formatPrice(item.price * item.quantity);
        removeButton.className = "cart-remove";
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.setAttribute("aria-label", `Remove ${name} from cart`);
        removeButton.addEventListener("click", () => {
            cart.delete(name);
            renderCart();
        });

        row.append(nameLabel, priceLabel, removeButton);
        cartItems.append(row);
    });

    cartCount.textContent = String(totalQuantity);
    cartTotal.textContent = formatPrice(totalPrice);
    orderButton.disabled = cart.size === 0;
}

document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
        const product = button.closest(".shop-box");
        const name = product.querySelector("h3").textContent.trim();
        const rawPrice = product.querySelector(".price").textContent;
        const price = Number(rawPrice.replace(/[^\d]/g, ""));

        if (!Number.isFinite(price) || price <= 0) {
            window.alert(`The price for ${name} is unavailable. Please contact us to order.`);
            return;
        }

        const item = cart.get(name) || { price, quantity: 0 };
        item.quantity += 1;
        cart.set(name, item);
        cartSummary.hidden = false;
        renderCart();
    });
});

document.querySelector("#clear-cart").addEventListener("click", () => {
    cart.clear();
    renderCart();
});

orderButton.addEventListener("click", () => {
    if (cart.size === 0) {
        return;
    }

    const lines = ["Hello, I would like to order:"];
    let total = 0;

    cart.forEach((item, name) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;
        lines.push(`- ${name} × ${item.quantity}: ${formatPrice(subtotal)}`);
    });

    lines.push(`Total: ${formatPrice(total)}`);
    window.location.assign(`https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(lines.join("\n"))}`);
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const message = [
        "Hello, I have an enquiry for Nyar Migori Nutri-Haven.",
        `Name: ${formData.get("name").toString().trim()}`,
        `Email: ${formData.get("email").toString().trim()}`,
        `Message: ${formData.get("message").toString().trim()}`,
    ].join("\n");

    window.location.assign(`https://wa.me/${businessWhatsAppNumber}?text=${encodeURIComponent(message)}`);
});
