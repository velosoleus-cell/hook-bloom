const token = localStorage.getItem("token");

if (!token) {
  alert("Please login first 💖");
  window.location.href = "index.html";
}

/* ======================
   LOAD CART ITEMS
====================== */
async function loadCart() {
  try {
    const res = await fetch("/api/cart/me", {
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    const items = await res.json();

    const container = document.getElementById("cartItems");
    container.innerHTML = "";

    let total = 0;

    items.forEach(item => {
      total += item.price * item.quantity;

      const div = document.createElement("div");
      div.className = "card";

      div.innerHTML = `
        <h3>${item.name}</h3>
        <p>Price: $${item.price}</p>
        <p>Quantity: ${item.quantity}</p>
      `;

      container.appendChild(div);
    });

    const totalDiv = document.createElement("h2");
    totalDiv.innerText = "Total: $" + total.toFixed(2);

    container.appendChild(totalDiv);

  } catch (err) {
    console.error(err);
  }
}

/* ======================
   CHECKOUT
====================== */
async function checkout() {
  try {
    const res = await fetch("/api/orders/checkout", {
      method: "POST",
      headers: {
        "Authorization": "Bearer " + token
      }
    });

    const data = await res.json();

    alert(data.message);
    location.reload();

  } catch (err) {
    console.error(err);
  }
}

loadCart();