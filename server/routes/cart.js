
const token = localStorage.getItem("token");

if (!token) {
  alert("Please login first 💖");
  window.location.href = "index.html";
}

async function loadCart() {
  const res = await fetch("/api/cart/me", {
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  const items = await res.json();

  const container = document.getElementById("cartItems");

  let total = 0;

  items.forEach(i => {
    total += i.price * i.quantity;

    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${i.name}</h3>
      <p>$${i.price} x ${i.quantity}</p>
    `;

    container.appendChild(div);
  });

  const t = document.createElement("h2");
  t.innerText = "Total: $" + total;

  container.appendChild(t);
}

async function checkout() {
  await fetch("/api/orders/checkout", {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + token
    }
  });

  alert("Order placed 💖");
  location.reload();
}

loadCart();