
const token = localStorage.getItem("token");

if (!token) {
  alert("Please login first 💖");
  window.location.href = "index.html";
}

async function loadProducts() {
  const res = await fetch("/api/products");
  const data = await res.json();

  const grid = document.getElementById("productGrid");

  data.forEach(p => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart 💖</button>
    `;

    grid.appendChild(div);
  });
}

async function addToCart(productId) {
  await fetch("/api/cart/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token
    },
    body: JSON.stringify({
      product_id: productId,
      quantity: 1
    })
  });

  alert("Added 💖");
}

loadProducts();