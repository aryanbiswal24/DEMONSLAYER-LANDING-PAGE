// Dark mode toggle
const toggleBtn = document.getElementById("theme-toggle");
let isDark = true;

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  isDark = !isDark;
  toggleBtn.textContent = isDark ? "Dark Mode" : "Light Mode";
});

// Subscribe confirmation (No real mail)
const form = document.getElementById("subscribe-form");
const message = document.getElementById("subscribe-message");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  message.classList.remove("hidden");
  form.reset();
});
