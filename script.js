 // script.js

// ---------- Smooth scroll for buttons on home page ----------
document.addEventListener("DOMContentLoaded", () => {
  const scrollLinks = document.querySelectorAll("a[href^='#']");

  scrollLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId.startsWith("#") && targetId.length > 1) {
        e.preventDefault();
        const section = document.querySelector(targetId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth" });
        }
      }
    });
  });
});

// ---------- Simple login validation ----------
function handleLoginSubmit(event) {
  event.preventDefault(); // stop default form submit

  const role = document.getElementById("role").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!role || !email || !password) {
    alert("Please fill all fields and select a role before logging in.");
    return;
  }

  // Very basic fake check
  if (password.length < 4) {
    alert("Password should be at least 4 characters.");
    return;
  }

  alert("Login successful as " + role.toUpperCase() + " (demo only).");

  // Example redirect (can be changed later)
   window.location.href = "index.html";
}

// Attach listener only if login form exists
document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", handleLoginSubmit);
  }
});
