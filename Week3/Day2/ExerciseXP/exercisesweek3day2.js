// ###Exercise 1
function displayNumbersDivisible(divisor = 23) {
    let sum = 0;
    for (let i = 0; i <= 500; i++) {
        if (i % divisor === 0) {
            console.log(i);
            sum += i;
        }
    }
    console.log(sum);
}
displayNumbersDivisible();
displayNumbersDivisible(7);

// ###Exercise 2

const stock = { 
    "banana": 6, 
    "apple": 0,
    "pear": 12,
    "orange": 32,
    "blueberry":1
}  

const prices = {    
    "banana": 4, 
    "apple": 2, 
    "pear": 1,
    "orange": 1.5,
    "blueberry":10
} 


const shoppingList = ["banana", "orange", "apple"];
const myBill = () => {
  let total = 0;

  for (const item of shoppingList) {
    if (stock[item] > 0) {
      total += prices[item];
      stock[item] -= 1;
    }
  }

  return total;
};

const bill = myBill();
console.log(bill);

// ###Exercise 3
function changeEnough(itemPrice, amountOfChange) {
    const totalCents = amountOfChange[0] * 25 +
        amountOfChange[1] * 10 +
        amountOfChange[2] * 5 +
        amountOfChange[3];
    return totalCents >= Math.round(itemPrice * 100);
}
console.log(changeEnough(4.25, [25, 20, 5, 0]));

// ###Exercise 4
function readCount(message) {
    while (true) {
        const input = prompt(message);
        if (input === null) throw new Error("Vacation calculation cancelled");
        const count = Number(input);
        if (input.trim() !== "" && Number.isInteger(count) && count >= 0) return count;
        alert("Enter a non-negative whole number.");
    }
}
function hotelCost() {
    return 140 * readCount("How many nights are you planning to stay?");
}
function planeRideCost() {
    while (true) {
        const input = prompt("What is your destination?");
        if (input === null) throw new Error("Vacation calculation cancelled");
        const destination = input.trim().toLowerCase();
        if (!destination) { alert("Enter a destination please"); continue; }
        if (destination === "paris") return 220;
        if (destination === "london") return 183;
        return 300;
    }
}
function rentalCarCost() {
    const days = readCount("How many days do you want the car for?");
    const total = 40 * days;
    return days > 10 ? total * 0.95 : total;
}
function totalVacationCost() {
    const hotel = hotelCost();
    const plane = planeRideCost();
    const car = rentalCarCost();
    return hotel + plane + car;
}
// Run manually in a browser:
// const vacationPrice = totalVacationCost();
// console.log(vacationPrice);

// ###Exercise 5
function updateUsers() {
    const container = document.querySelector("#container");
    const lists = document.querySelectorAll(".list");
    console.log(container);
    lists[0].children[1].textContent = "Richard";
    lists[1].children[1].remove();
    for (const list of lists) {
        list.children[0].textContent = "Rome";
        list.classList.add("student_list");
    }
    lists[0].classList.add("university", "attendance");
    container.style.backgroundColor = "lightblue";
    container.style.padding = "10px";
    lists[1].children[1].style.display = "none";
    lists[0].children[1].style.border = "1px solid black";
    document.body.style.fontSize = "20px";
}

// ###Exercise 6
function updateNavbar() {
    const navbar = document.querySelector("#navBar");
    navbar.setAttribute("id", "socialNetworkNavigation");
    const list = navbar.querySelector("ul");
    const newTag = document.createElement("li");
    const logoutText = document.createTextNode("Logout");
    newTag.appendChild(logoutText);
    list.appendChild(newTag);
    console.log(list.firstElementChild.textContent);
    console.log(list.lastElementChild.textContent);
}

// ###Exercise 7 — My Book List
const allBooks = [
    { title: "Pride and Prejudice", author: "Jane Austen", image: "https://covers.openlibrary.org/b/isbn/9780141439518-M.jpg", alreadyRead: true },
    { title: "The Hobbit", author: "J. R. R. Tolkien", image: "https://covers.openlibrary.org/b/isbn/9780547928227-M.jpg", alreadyRead: false }
];

function renderBooks() {
    const section = document.querySelector(".listBooks");
    for (const book of allBooks) {
        const div = document.createElement("div");
        const details = document.createElement("p");
        details.textContent = book.title + " written by " + book.author;
        if (book.alreadyRead) details.style.color = "red";
        const image = document.createElement("img");
        image.src = book.image;
        image.alt = book.title + " cover";
        image.style.width = "100px";
        div.appendChild(details);
        div.appendChild(image);
        section.appendChild(div);
    }
}

if (typeof document !== "undefined") {
    const runDomExercises = () => {
        if (document.querySelector("#container") && document.querySelectorAll(".list").length >= 2) updateUsers();
        if (document.querySelector("#navBar")) updateNavbar();
        if (document.querySelector(".listBooks")) renderBooks();
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", runDomExercises);
    else runDomExercises();
}

