	/*
    map()	    Transform every element	            Display product names
2	filter()	Select matching elements	        Filter available products
3	reduce()	Calculate a single result	        Calculate shopping cart total
4	find()	    Find first matching element     	Find a particular user
5	forEach()	Execute function for each element	Process or print records

What is a Higher-Order Function?
A higher-order function is a function that accepts another function as an argument or returns a function.

rray methods like map(), filter() and reduce() accept callback functions. That's why they are called higher-order methods.

*/
function greet(name) {
    return "Hello " + name;
}

function processUser(callback) {
    console.log(callback("Rahul"));
}

processUser(greet);// hello rahul

//e-commmerce application production example
let products = [
    { id: 1, name: "Laptop", price: 60000, stock: 10 },
    { id: 2, name: "Mobile", price: 25000, stock: 5 },
    { id: 3, name: "Keyboard", price: 1500, stock: 20 },
    { id: 4, name: "Mouse", price: 500, stock: 0 },
    { id: 5, name: "Monitor", price: 12000, stock: 8 }
];
// map - get all product name
let names = products.map(product => product.name);
console.log(names);

//filter - get available products

let available = products.filter(product => product.stock > 0);
 console.log(available);

 // reduce - calculate total product price 
 let total = products.reduce((sum, product) => {
    return sum + product.price;

 },0);

 console.log(total);99000

 // find - find a perticular product 
  let select = products.findIndex(product => product.id === 3);
  console.log(select);

  //forEach - print every product 
  products.forEach(product => {
    console.log(product.name);
  }) ;

  //The map() method executes a callback function on every element of an array 
  // and returns a new array containing the results.

  let numbers = [10, 20, 30, 40, 50];

let result = numbers.map((num) => {
    return num * 2;
});

console.log(result);//20,40,60,80,100
console.log(numbers);