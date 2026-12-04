function toJs() {
    return new Promise((resolve, reject) => {
        const morseJS = JSON.parse(morse);

        if (Object.keys(morseJS).length === 0) {
            reject("Keys missing");
        } else {
            resolve(morseJS);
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

        const allValid = characters.every(
            char => Object.hasOwn(morseJS, char)
        );

        if (allValid) {
            const translation = characters.map(
                char => morseJS[char]
            );

            resolve(translation);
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