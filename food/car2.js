// Get cart from localStorage or start empty
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Get cart count element
const cartCount = document.getElementById('cart-count');

// Function to update localStorage
function updateLocalStorage() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Function to update cart count in navbar
function updateCartCount() {
    let total = 0;
    cart.forEach(item => total += item.quantity);
    cartCount.textContent = total;
}

// Initialize cart count on page load
updateCartCount();

// Add event listeners to each card's cart controls
document.querySelectorAll(".cart-controls").forEach(control => {
    const addBtn = control.querySelector(".add-to-cart-btn");
    const qtyBox = control.querySelector(".quantity-controls");
    const qtyText = control.querySelector(".quantity");
    const increaseBtn = control.querySelector(".increase");
    const decreaseBtn = control.querySelector(".decrease");

    const name = addBtn.dataset.name;
    const price = parseFloat(addBtn.dataset.price);
    const img = addBtn.dataset.img;

    // Check if item already in cart (from localStorage)
    let existing = cart.find(i => i.name === name);
    if (existing) {
        addBtn.style.display = "none";
        qtyBox.style.display = "flex";
        qtyText.textContent = existing.quantity;
    }

    // ADD button click
    addBtn.addEventListener("click", () => {
        addBtn.style.display = "none";
        qtyBox.style.display = "flex";
        qtyText.textContent = 1;

        cart.push({ name, price, img, quantity: 1 });
        updateLocalStorage();
        updateCartCount();
    });

    // Increase quantity
    increaseBtn.addEventListener("click", () => {
        let item = cart.find(i => i.name === name);
        item.quantity++;
        qtyText.textContent = item.quantity;
        updateLocalStorage();
        updateCartCount();
    });

    // Decrease quantity
    decreaseBtn.addEventListener("click", () => {
        let item = cart.find(i => i.name === name);
        if (item.quantity > 1) {
            item.quantity--;
            qtyText.textContent = item.quantity;
        } else {
            // Remove from cart
            cart = cart.filter(i => i.name !== name);
            addBtn.style.display = "block";
            qtyBox.style.display = "none";
        }
        updateLocalStorage();
        updateCartCount();
    });
});