
const surpriseBtn = document.getElementById("surpriseBtn");
const message = document.getElementById("message");

const messages = [
  "¡Tu próxima aventura comienza ahora! ⚡",
  "Un nuevo universo te está esperando. 🌌",
  "¡Subiste de nivel! +100 XP 🎮",
  "El protagonista de esta historia eres tú. ✨",
  "Nunca dejes de explorar nuevos mundos. 🌙"
];

surpriseBtn.addEventListener("click", () => {
  const random = Math.floor(Math.random() * messages.length);
  message.textContent = messages[random];
});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});
