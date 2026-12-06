//javascript array method
let products = [
    { id: 1, name: "Laptop", price: 60000, stock: 10 },
    { id: 2, name: "Mobile", price: 25000, stock: 5 },
    { id: 3, name: "Keyboard", price: 1500, stock: 20 },
    { id: 4, name: "Mouse", price: 500, stock: 0 },
    { id: 5, name: "Monitor", price: 12000, stock: 8 }
];
let names = products.map(product => product.name);

// 1. at()
console.log(products.at(-1));

// 2. slice()
console.log(products.slice(0, 2));

// 3. concat()
let newProducts = names.concat(["Camera", "Speaker"]);

// 4. includes()
console.log(names.includes("Laptop")); // true

// 5. indexOf()
console.log(names.indexOf("Mobile")); // 1

// 6. lastIndexOf()
console.log(names.lastIndexOf("Mouse")); // 3
//farEach
products.forEach((product) => {
    console.log(product.name);
});

//map
let productNames = products.map((product) => {
    return product.name;
});

console.log(productNames);

//filter
let availableProducts = products.filter((product) => {
    return product.stock > 0;
});

console.log(availableProducts);

//find()
let selectedProduct = products.find((product) => {
    return product.id === 3;
});

console.log(selectedProduct);

//find index
let selectedProduct3 = products.find((product) => {
    return product.id === 3;
});

console.log(selectedProduct3);