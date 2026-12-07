let cart = [ "Laptop", "mobile"];

cart.push("keyboard");
console.log("cart:", cart);

cart.push("mouse");
console.log(cart);
cart.pop();
console.log(cart);
//Both push() and pop() are mutating methods.

let original = [10, 20, 30];

let copy = [...original]; //copy the original array
 //      ... is called spread operator - it take the element from 
 // the original array and places them into a new array

copy.push(40); //add 40 to the end of the copy array it does not modify original

console.log(original); 
console.log(copy);