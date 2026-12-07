/*
The Rest Operator (...) collects multiple remaining elements into a single array or object.

In simple words:
- Spread: Expands elements.
- Rest: Collects remaining elements.

*/
//rest operator with array
let numbers = [10, 20, 30, 40, 50];

let [first, second, ...remaining] = numbers;
//...remaining collects all the remaining array elements.

console.log(first);//10
console.log(second);//20
console.log(remaining);//[30,40,50]

//rest operator in function

function calculateTotal(...numbers) {
    let total = 0;

    for (let num of numbers) {
        total += num;
    }

    return total;
}

console.log(calculateTotal(10, 20));//30
console.log(calculateTotal(10, 20, 30));//60
console.log(calculateTotal(10, 20, 30, 40, 50));//150

//rest operator with object
let user = {
    name: "Rahul",
    age: 25,
    city: "Pune",
    profession: "Developer"
};

let { name, ...otherDetails } = user;

console.log(name);//rahul
console.log(otherDetails);

//real production farmwork farmer expence calculator

function calculateExpenses(...expenses) {

    let total = expenses.reduce((sum, expense) => {
        return sum + expense;
    }, 0);

    return total;
}

let totalExpenses = calculateExpenses(
    500, 1000, 250, 700, 300
);

console.log("Total Expenses:", totalExpenses);//2750

//Why is this useful?
//Because the number of expenses can vary. You don't need to create separate function parameters for every expense.