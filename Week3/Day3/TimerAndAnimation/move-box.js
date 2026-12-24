let intervalId;
function myMove() {
    const container = document.getElementById("container");
    const box = document.getElementById("animate");
    clearInterval(intervalId);
    let position = 0;
    box.style.left = "0px";
    const end = container.clientWidth - box.offsetWidth;
    intervalId = setInterval(() => {
        if (position >= end) {
            clearInterval(intervalId);
            return;
        }
        position++;
        box.style.left = position + "px";
        if (position >= end) clearInterval(intervalId);
    }, 1);
}
