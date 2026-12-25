// Daily Challenge: Stars
// Challenge 1 — One loop
const rows = 6;

for (let row = 1; row <= rows; row++) {
    console.log("* ".repeat(row).trimEnd());
}

// Challenge 2 — Two nested loops
for (let row = 1; row <= rows; row++) {
    let line = "";
    for (let star = 1; star <= row; star++) {
        line += star === 1 ? "*" : " *";
    }
    console.log(line);
}
