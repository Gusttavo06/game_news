const button = document.getElementById("bgButton");
const colors = ["#0b0b0f", "#1a1a2e", "#ffffffc2", "#3a3a4c", "#05052eff", "#6e4dff"];
let lastColor = "";

button.addEventListener("click", () => {
  let newColor;
  do {
    newColor = colors[Math.floor(Math.random() * colors.length)];
  } while (newColor === lastColor); // evita repetir a cor
  document.body.style.backgroundColor = newColor;
  lastColor = newColor;
});
