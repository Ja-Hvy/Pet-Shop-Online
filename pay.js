function openPayPopup() {
  const container = document.getElementById("pay-items");
  const totalElem = document.getElementById("pay-total");

  const cart = JSON.parse(localStorage.getItem("kameo_cart") || "[]");
  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty.</p>";
    return;
  }

  container.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    const div = document.createElement("div");
    div.className = "item";
    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}" />
      <div class="details">
        <p>${item.name}</p>
        <p>${item.qty}x</p>
      </div>
      <div class="price">$${item.price.toFixed(2)}</div>
    `;
    container.appendChild(div);
  });

  totalElem.textContent = `$${total.toFixed(2)}`;
}

function closePayPopup() {
  const prevPage = sessionStorage.getItem("previousPage");
  if (prevPage) {
    window.location.href = prevPage;
    sessionStorage.removeItem("previousPage");
  } else {
    window.location.href = "index.html";
  }
}

if (!sessionStorage.getItem("previousPage")) {
  sessionStorage.setItem("previousPage", document.referrer || "index.html");
}

document.addEventListener("DOMContentLoaded", openPayPopup);

document.querySelector(".pay-btn").addEventListener("click", () => {
  showSuccessPopup();
});

function showSuccessPopup() {
  const popup = document.getElementById("successPopup");
  popup.classList.remove("hidden");
  popup.classList.add("show");

  setTimeout(() => {
    popup.classList.remove("show");
    popup.classList.add("hidden");
    // Redirect to homepage
    window.location.href = "index.html";
  }, 1500); // 1.5 seconds
}