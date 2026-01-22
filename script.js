const matrixEl = document.querySelector(".matrix");
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const text = matrixEl.textContent;
let iteration = 0;
function randomText() {
  const str = text
    .split("")
    .map((char, index) => {
      if (index < iteration) {
        return char;
      }
      return characters.split("")[Math.floor(Math.random() * 52)];
    })
    .join("");
  iteration += 0.2;
  matrixEl.textContent = str;
}

matrixEl.addEventListener("mouseenter", () => {
  setInterval(() => {
    randomText();
  }, 20);
});
