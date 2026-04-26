const token = localStorage.getItem("token");

if (!token) {
  alert("Please login first 💖");
  window.location.href = "index.html";
}

/* ======================
   LOAD PRODUCTS
====================== */
async function loadProducts() {
  try {
    const res = await fetch("/api/products");
    const products = await res.json();

    const grid = document.getElementById("productGrid");
    grid.innerHTML = "";

    products.forEach(p => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${p.image || 'https://via.placeholder.com/200'}" />
        <h3>${p.name}</h3>
        <p>$${p.price}</p>
        <button onclick="addToCart(${p.id})">Add to Cart 💖</button>
      `;

      grid.appendChild(card);
    });

  } catch (err) {
    console.error("Error loading products:", err);
  }
}

/* ======================
   ADD TO CART (JWT)
====================== */
async function addToCart(productId) {
  try {
    const res = await fetch("/api/cart/add", {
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

    const data = await res.json();
    alert(data.message);

  } catch (err) {
    console.error(err);
  }
}

loadProducts();