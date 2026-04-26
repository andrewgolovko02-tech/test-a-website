const favoriteBtn = document.getElementById("favoriteBtn");
const cartBtn = document.getElementById("cartBtn");

favoriteBtn.addEventListener("click", () => {
  favoriteBtn.classList.toggle("active");
  favoriteBtn.textContent = favoriteBtn.classList.contains("active") ? "♥" : "♡";
});

cartBtn.addEventListener("click", () => {
  cartBtn.textContent = "✔";
  cartBtn.style.background = "#555";

  setTimeout(() => {
    cartBtn.textContent = "🛒";
    cartBtn.style.background = "#00a046";
  }, 1500);
});