const grid = document.querySelector("#grid");
const palette = document.querySelector("#palette");
const clear = document.querySelector("#clear");

const colors = ["black", "white", "gray", "red", "orange", "gold",
    "green", "limegreen", "teal", "cyan", "royalblue", "navy",
    "purple", "magenta", "pink", "brown", "tan", "coral"];

let selectedColor = colors[0];
let isDrawing = false;

for (const color of colors) {
    const colorBox = document.createElement("button");
    colorBox.type = "button";
    colorBox.classList.add("colorbox");
    colorBox.style.backgroundColor = color;
    colorBox.setAttribute("aria-label", color);
    colorBox.setAttribute("aria-pressed", String(color === selectedColor));

    colorBox.addEventListener("click", () => {
        selectedColor = color;
        for (const button of palette.children) {
            button.setAttribute("aria-pressed", "false");
        }
        colorBox.setAttribute("aria-pressed", "true");
    });

    palette.appendChild(colorBox);
}

for (let i = 0; i < 324; i++) {
    const square = document.createElement("div");
    square.classList.add("square");
    grid.appendChild(square);

    square.addEventListener("mousedown", (event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        isDrawing = true;
        square.style.backgroundColor = selectedColor;
    });

    square.addEventListener("mouseover", (event) => {
        if (isDrawing && (event.buttons & 1)) {
            square.style.backgroundColor = selectedColor;
        }
    });
}

document.addEventListener("mouseup", () => {
    isDrawing = false;
});

window.addEventListener("blur", () => {
    isDrawing = false;
});

clear.addEventListener("click", () => {
    for (const square of grid.children) {
        square.style.backgroundColor = "";
    }
});
