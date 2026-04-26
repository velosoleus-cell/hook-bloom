
let isLogin = true;

function toggleForm() {
  isLogin = !isLogin;

  document.getElementById("title").innerText =
    isLogin ? "Login" : "Signup";

  document.getElementById("name").classList.toggle("hidden");
}

async function handleAuth() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const url = isLogin ? "/api/auth/login" : "/api/auth/signup";

  const body = isLogin
    ? { email, password }
    : { name, email, password };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });

  const data = await res.json();

  document.getElementById("msg").innerText = data.message;

  if (data.token) {
    localStorage.setItem("token", data.token);
    window.location.href = "products.html";
  }
}

function logout() {
  localStorage.removeItem("token");
  window.location.href = "index.html";
}