"use strict";

// Exercise 1: Scope (each numbered example is considered separately)
// --- #1 ---
// #1.1 - Output in console/alert:
// "inside the funcOne function 3"

// #1.2 - What happens if 'let' is replaced with 'const'?
// It will throw a "TypeError: Assignment to constant variable" at the line `a = 3;`.
// Inside the function, you are trying to reassign the value of a single declared variable 'a'. 
// It does not create a different 'a'.


// --- #2 ---
// #2.1 - Output in console:
// "inside the funcThree function 0" (from the first funcThree call)
// "inside the funcThree function 5" (from the second funcThree call, after funcTwo ran)

// #2.2 - What happens if 'let' is replaced with 'const'?
// It will throw a "TypeError: Assignment to constant variable" when `funcTwo()` executes `a = 5;`. 
// Global variables declared with 'const' cannot be reassigned.


// --- #3 ---
// #3.1 - Output in console/alert:
// "inside the funcFive function hello"
// Why? `window.a = "hello"` creates a property of the browser global object.
// In this isolated example, funcFive resolves a to that property. A separate global
// lexical declaration of a (let/const) would shadow it. Run each example independently.


// --- #4 ---
// #4.1 - Output in console/alert:
// "inside the funcSix function test"

// #4.2 - What happens if 'let' is replaced with 'const'?
// Nothing changes; it works exactly the same way without throwing any errors.
// This is because the inner `let a = "test"` creates a completely separate block-scoped local 
// variable (called "shadowing"). It never attempts to reassign the outer 'a', regardless of 
// whether the outer 'a' is a 'let' or a 'const'.


// --- #5 ---
// #5.1 - Output in console/alert:
// First alert: "in the if block 5"
// Second alert: "outside of the if block 2"

// #5.2 - What happens if 'let' is replaced with 'const'?
// Nothing changes; it works exactly the same way without throwing any errors.
// Inside the `if` block, a brand new variable is being declared, not reassigned. 
// Since 'let' and 'const' both respect block scope, they both create a local 'a' inside 
// the curly braces `{}` that safely coexists with the outer 'a'.

// Exercise 2: Ternary operator
const winBattle = () => {
    return true;
};

let experiencePoints = winBattle() ? 10 : 1;
console.log(experiencePoints);

// Exercise 3: Is it a string?
const isString = (value) => {
    if (typeof value === "string") {
        return true;
    } else {
        return false;
    }
};

console.log(isString("hello"));
console.log(isString([1, 2, 4, 0]));

// Exercise 4: Find the sum
const add = (a, b) => a + b;
console.log(add(4, 6));

// Exercise 5: Kg and grams
function kgtograms(kg) {
    return kg * 1000;
}
console.log(kgtograms(2));

const kgtograms2 = function(kg) {
    return kg * 1000;
};
console.log(kgtograms2(2));
// A function declaration defines a named function and is hoisted; a function expression creates a function value assigned to a variable.

const kgtograms3 = kg => kg * 1000;
console.log(kgtograms3(2));

// Exercise 6: Fortune teller
(function(numberOfChildren, partnerName, location, jobTitle) {
    const fortune = document.createElement("p");
    fortune.textContent = `You will be a ${jobTitle} in ${location}, and married to ${partnerName} with ${numberOfChildren} kids.`;
    document.querySelector("#fortune").appendChild(fortune);
})(2, "Maya", "Paris", "Developer");

// Exercise 7: Welcome
(function(userName) {
    const user = document.createElement("div");
    user.classList.add("profile");

    const picture = document.createElement("img");
    picture.src = "https://placehold.co/80x80/26364a/ffffff/png?text=J";
    picture.alt = `${userName}'s profile avatar`;
    picture.width = 40;
    picture.height = 40;

    const name = document.createElement("span");
    name.textContent = userName;

    user.append(picture, name);
    document.querySelector("#navbar").appendChild(user);
})("John");

// Exercise 8: Juice Bar, Part I
function makeJuice(size) {
    function addIngredients(first, second, third) {
        const paragraph = document.createElement("p");
        paragraph.textContent = `The client wants a ${size} juice, containing ${first}, ${second}, ${third}.`;
        document.querySelector("#juice-part-one").appendChild(paragraph);
    }
    addIngredients("apple", "banana", "orange");
}
makeJuice("medium");

// Exercise 8: Juice Bar, Part II
// Replace the Part I implementation with the expanded version.
makeJuice = function makeJuice(size) {
    const ingredients = [];

    function addIngredients(first, second, third) {
        ingredients.push(first, second, third);
    }

    function displayJuice() {
        const paragraph = document.createElement("p");
        paragraph.textContent = `The client wants a ${size} juice, containing ${ingredients.join(", ")}.`;
        document.querySelector("#juice-part-two").appendChild(paragraph);
    }

    addIngredients("apple", "banana", "orange");
    addIngredients("pear", "mango", "pineapple");
    displayJuice();
};
makeJuice("large");
