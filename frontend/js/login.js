const showPasswordCheckbox = document.getElementById("showPassword");
const passwordInput = document.getElementById("password");

showPasswordCheckbox.addEventListener("change", function () {
  passwordInput.type = this.checked ? "text" : "password";
});

const form = document.getElementById("loginForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());

  try {
    const res = await fetch("http://localhost:3000/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });

    const result = await res.json();

    if (res.ok) {
      alert(result.message);
      window.location.href = "profile.html";
    } else {
      alert(result.error);
    }
  } catch (err) {
    console.error(err);
    alert("Server error");
  }
});
