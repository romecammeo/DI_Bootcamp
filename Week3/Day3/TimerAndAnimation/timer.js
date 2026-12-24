const container = document.getElementById("container");
const clearButton = document.getElementById("clear");

function addParagraph() {
    const paragraph = document.createElement("p");
    paragraph.textContent = "Hello World";
    container.appendChild(paragraph);
}

setTimeout(() => alert("Hello World"), 2000);
setTimeout(addParagraph, 2000);

const intervalId = setInterval(() => {
    if (container.children.length < 5) addParagraph();
    if (container.children.length >= 5) clearInterval(intervalId);
}, 2000);

clearButton.addEventListener("click", () => clearInterval(intervalId));
