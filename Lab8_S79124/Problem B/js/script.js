document.addEventListener("DOMContentLoaded", () => {
  const cart = [];

  const cartCountEl = document.getElementById("cartCount");
  const cartItemsListEl = document.getElementById("cartItemsList");
  const cartTotalEl = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastMessageEl = document.getElementById("cartToastMessage");
  const cartToast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl) : null;

  // Render cart items and total inside the modal
  function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountEl.textContent = totalCount;
    cartTotalEl.textContent = totalPrice.toFixed(2);

    if (cart.length === 0) {
      cartItemsListEl.innerHTML =
        '<li class="list-group-item text-muted text-center">Your cart is currently empty.</li>';
      return;
    }

    cartItemsListEl.innerHTML = cart
      .map(
        (item) => `
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <strong>${item.name}</strong>
            <div class="small text-muted">RM ${item.price.toFixed(2)} &times; ${item.qty}</div>
          </div>
          <span class="fw-semibold">RM ${(item.price * item.qty).toFixed(2)}</span>
        </li>`
      )
      .join("");
  }

  // Handle "Add to Cart" clicks
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      updateCartUI();

      if (cartToast && toastMessageEl) {
        toastMessageEl.textContent = `"${name}" added to your cart.`;
        cartToast.show();
      }
    });
  });

  // Handle "Clear Cart" button
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      updateCartUI();
    });
  }

  // Handle Contact Form Validation
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (contactForm.checkValidity()) {
        contactSuccess.classList.remove("d-none");
        contactForm.reset();
        contactForm.classList.remove("was-validated");
      } else {
        contactSuccess.classList.add("d-none");
        contactForm.classList.add("was-validated");
      }
    });
  }
});