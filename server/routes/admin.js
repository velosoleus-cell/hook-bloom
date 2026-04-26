
async function loadOrders() {
  const res = await fetch("/api/admin/orders");
  const data = await res.json();

  const div = document.getElementById("orders");

  data.forEach(o => {
    const box = document.createElement("div");
    box.className = "card";

    box.innerHTML = `
      <h3>Order #${o.id}</h3>
      <p>User: ${o.user_id}</p>
      <p>Total: $${o.total_amount}</p>
    `;

    div.appendChild(box);
  });
}

loadOrders();