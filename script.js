const matrixEl = document.querySelector(".matrix");
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const text = matrixEl.textContent;
let iteration = 0;
let interval = null;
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
    matrixEl.textContent = str;
  iteration += .4;

  if (iteration >= text.length) {
    clearInterval(interval);
    interval = null;
  }
}

matrixEl.addEventListener("mouseenter", () => {
  if(interval) return;
  iteration = 0;
  interval = setInterval(randomText, 20);
});
