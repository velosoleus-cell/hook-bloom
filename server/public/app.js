
let isLogin = true;

/* ======================
   TOGGLE LOGIN / SIGNUP
====================== */
function toggleForm() {
  isLogin = !isLogin;

  const title = document.getElementById("title");
  const nameInput = document.getElementById("name");

  if (isLogin) {
    title.innerText = "Login";
    nameInput.classList.add("hidden");
  } else {
    title.innerText = "Signup";
    nameInput.classList.remove("hidden");
  }
}

/* ======================
   HANDLE AUTH (LOGIN / SIGNUP)
====================== */
async function handleAuth() {
  try {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const url = isLogin
      ? "/api/auth/login"
      : "/api/auth/signup";

    const body = isLogin
      ? { email, password }
      : { name, email, password };

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(body)
    });

    const data = await res.json();

    document.getElementById("msg").innerText = data.message;

    /* ======================
       SAVE JWT TOKEN
    ====================== */
    if (data.token) {
      localStorage.setItem("token", data.token);

      alert("Login successful 💖");

      // redirect to products page
      window.location.href = "products.html";
    }

  } catch (err) {
    console.error("Auth error:", err);
  }
}

/* ======================
   LOGOUT FUNCTION (GLOBAL)
====================== */
function logout() {
  localStorage.removeItem("token");
  window.location.href = "index.html";
}