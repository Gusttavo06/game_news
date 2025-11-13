const button = document.getElementById("bgButton");
const colors = ["#0b0b0f", "#1a1a2e", "#2a2a3d", "#3a3a4c", "#4a4a5b", "#6e4dff"];
button.addEventListener("click", () => {
  document.body.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
});
