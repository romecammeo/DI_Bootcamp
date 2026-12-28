let client = "John";

const groceries = {
    fruits: ["pear", "apple", "banana"],
    vegetables: ["tomatoes", "cucumber", "salad"],
    totalPrice: "20$",
    other: {
        paid: true,
        meansOfPayment: ["cash", "creditCard"]
    }
};

const displayGroceries = () => {
    groceries.fruits.forEach(fruit => console.log(fruit));
};

const cloneGroceries = () => {
    const user = client;
    client = "Betty";
    console.log("Client:", client);
    console.log("User:", user);
    // No: strings are primitive values. Reassigning client does not change user.

    const shopping = groceries;
    groceries.totalPrice = "35$";
    console.log("Shopping total price:", shopping.totalPrice);
    // Yes: shopping and groceries reference the same object.

    groceries.other.paid = false;
    console.log("Shopping paid:", shopping.other.paid);
    // Yes: both references access the same nested other object.
};

displayGroceries();
cloneGroceries();
