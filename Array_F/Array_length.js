// length property return the total number of element present in an array
let numbers = [10, 20, 30, 40, 50];

console.log(numbers.length);//5

//last index = array length - 1 

console.log(numbers.length-1);//4

// Access the last element using lenght
let lastnum = numbers[numbers.length-1];
console.log(lastnum);//50

// Empty array
let number = [];
console.log(number.length);

//one element
let onenum = [1000];
console.log(onenum.length);


//Arrayof string
let students = ["Rahul", "Amit", "Priya"];

console.log(students.length); // 3

students.push("ganesh");
console.log(students.length); // 4


console.log(students);
/*
//1
console.log(numbers.length);//6
//2
let lastciti = cities[cities.length-1]//3
console.log(lastciti);//lucknow

//3
4
40
30

*/

let products = [
  "Laptop",
  "Mobile",
  "Mouse",
  "Keyboard",
  "Monitor"
];

console.log(products.length);//5
console.log(products[0]);//laptop

console.log(products[products.length-1]);//monitor
console.log(products[products.length-2]);//keyboard

//arr.length = describe the array information total value ,index
//arr.length-1 = last index of array