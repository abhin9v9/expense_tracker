async function register() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await apiRequest("/auth/register", "POST", {
    name, email, password
  });

  document.getElementById("message").innerText = res.message;
}

async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await apiRequest("/auth/login", "POST", {
    email, password
  });

  if (res.userId) {
    localStorage.setItem("userId", res.userId);
    window.location.href = "dashboard.html";
  } else {
    document.getElementById("error").innerText = res.message;
  }
}
