const matrixEl = document.querySelector(".matrix")

matrixEl.addEventListener("mouseenter", () => {
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    const text = matrixEl.textContent;
    const animation = setInterval(() => {
        const str = text.split('').map((char, index) => {
            return characters.split("")[Math.floor(Math.random() * 52)]
        }).join("")
        matrixEl.textContent = str
    }, 30)
})