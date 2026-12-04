// Daily Challenge 1
function makeAllCaps(words) {
    return new Promise((resolve, reject) => {
        if (words.every(word => typeof word === "string")) {
            resolve(words.map(word => word.toUpperCase()));
        } else {
            reject("All elements must be strings");
        }
    });
}

function sortWords(words) {
    return new Promise((resolve, reject) => {
        if (words.length > 4) {
            resolve(words.sort());
        } else {
            reject("Array must contain more than four words");
        }
    });
}

makeAllCaps([1, "pear", "banana"])
    .then(arr => sortWords(arr))
    .then(result => console.log(result))
    .catch(error => console.log(error));

makeAllCaps(["apple", "pear", "banana"])
    .then(arr => sortWords(arr))
    .then(result => console.log(result))
    .catch(error => console.log(error));

makeAllCaps(["apple", "pear", "banana", "melon", "kiwi"])
    .then(arr => sortWords(arr))
    .then(result => console.log(result))
    .catch(error => console.log(error));

// Daily Challenge 2
const morse = `{
    "0":"-----","1":".----","2":"..---","3":"...--","4":"....-",
    "5":".....","6":"-....","7":"--...","8":"---..","9":"----.",
    "a":".-","b":"-...","c":"-.-.","d":"-..","e":".","f":"..-.",
    "g":"--.","h":"....","i":"..","j":".---","k":"-.-","l":".-..",
    "m":"--","n":"-.","o":"---","p":".--.","q":"--.-","r":".-.",
    "s":"...","t":"-","u":"..-","v":"...-","w":".--","x":"-..-",
    "y":"-.--","z":"--..",".":".-.-.-",",":"--..--","?":"..--..",
    "!":"-.-.--","-":"-....-","/":"-..-.","@":".--.-.",
    "(":"-.--.",")":"-.--.-"
}`;

function toJs() {
    return new Promise((resolve, reject) => {
        try {
            const morseJS = JSON.parse(morse);
            if (Object.keys(morseJS).length === 0) {
                reject("Keys missing");
            } else {
                resolve(morseJS);
            }
        } catch (error) {
            reject("Invalid JSON: " + error.message);
        }
    });
}

function toMorse(morseJS) {
    return new Promise((resolve, reject) => {
        const input = prompt("Enter a word or sentence:");
        if (input === null) {
            reject("Input cancelled");
            return;
        }
        const characters = input.toLowerCase().split("");
        if (characters.every(char =>
            Object.prototype.hasOwnProperty.call(morseJS, char))) {
            resolve(characters.map(char => morseJS[char]));
        } else {
            reject("Invalid character");
        }
    });
}

function joinWords(morseTranslation) {
    const output = document.createElement("pre");
    output.textContent = morseTranslation.join("\n");
    document.body.appendChild(output);
}

toJs()
    .then(result => toMorse(result))
    .then(result => joinWords(result))
    .catch(error => console.log(error));
