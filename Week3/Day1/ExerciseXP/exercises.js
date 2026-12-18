// Exercise 1
const people = ["Greg", "Mary", "Devon", "James"];
people.shift();
people[2] = "Jason";
people.push("Rome");
console.log(people.indexOf("Mary"));
const copy = people.slice(1, -1);
console.log(copy);
console.log(people.indexOf("Foo")); // -1 means the element was not found.
let last = people[people.length - 1];
console.log(last);
for (let i = 0; i < people.length; i++) {
    console.log(people[i]);
}
for (let i = 0; i < people.length; i++) {
    console.log(people[i]);
    if (people[i] === "Devon") break;
}

// Exercise 2
const colors = ["Yellow", "Red", "Blue", "Green", "Pink"];
for (let i = 0; i < colors.length; i++) {
    console.log(`My #${i + 1} choice is ${colors[i]}`);
}

// Exercise 3 (run in a browser)
let userInput = Number(prompt("Please enter a number:"));
while (userInput < 10) {
    userInput = Number(prompt("Please enter a new number:"));
}

// Exercise 4
const building = {
    numberOfFloors: 4,
    numberOfAptByFloor: {
        firstFloor: 3,
        secondFloor: 4,
        thirdFloor: 9,
        fourthFloor: 2,
    },
    nameOfTenants: ["Sarah", "Dan", "David"],
    numberOfRoomsAndRent: {
        sarah: [3, 990],
        dan: [4, 1000],
        david: [1, 500],
    },
};
console.log(building.numberOfFloors);
console.log(building.numberOfAptByFloor.firstFloor, building.numberOfAptByFloor.thirdFloor);
console.log(building.nameOfTenants[1], building.numberOfRoomsAndRent.dan[0]);
if (building.numberOfRoomsAndRent.sarah[1] + building.numberOfRoomsAndRent.david[1] > building.numberOfRoomsAndRent.dan[1]) {
    building.numberOfRoomsAndRent.dan[1] = 1200;
}

// Exercise 5
const family = { members: 4, kingOfTheCastle: "Rome" };
for (let key in family) {
    console.log(key);
}
for (let key in family) {
    console.log(family[key]);
}

// Exercise 6
const details = { my: 'name', is: 'Rudolf', the: 'reindeer' };
let sentence = "";
for (let key in details) {
    sentence += key + " " + details[key] + " ";
}
console.log(sentence.trim());

// Exercise 7
const names = ["Jack", "Philip", "Sarah", "Amanda", "Bernard", "Kyle"];
let letters = "";
for (let i = 0; i < names.length; i++) {
    letters += names[i][0];
}
console.log(letters.split("").sort().join(""));
