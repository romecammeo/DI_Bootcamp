// Exercise 1
function compareToTen(num) {
    return new Promise((resolve, reject) => {
        if (num <= 10) {
            resolve("success");
        } else {
            reject("Number is too big");
        }
    });
}

compareToTen(9)
    .then(result => console.log(result))
    .catch(error => console.log(error));

compareToTen(15)
    .then(result => console.log(result))
    .catch(error => console.log(error));


// Exercise 2
const promise3 = new Promise(resolve => {
    setTimeout(() => {
        resolve("success");
    }, 4000);
});

promise3.then(result => console.log(result));


// Exercise 3
const promise1 = Promise.resolve(3);
const promise2 = Promise.reject("Boo!");

promise1.then(result => console.log(result));
promise2.catch(error => console.log(error));


