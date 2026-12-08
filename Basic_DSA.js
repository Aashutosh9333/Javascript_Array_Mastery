//1. Array traversal -Accesing each element of array one by one using loop
// to perform a perticular opration

let arr = [10, 20, 30, 40, 50];

for (let i= 0; i < arr.length; i++){
console.log(arr[i]);
}
console.log(arr.length);//5
console.log(arr.length-1);//4
console.log(arr[arr.length-1]);//50

//2: Print array elements with their indexes
for (let i = 0; i < arr.length; i++) {
    console.log("Index:", i, "Value:", arr[i]);
}

//3: find sum of all array element
let sum = 0;
for(let i=0; i<arr.length; i++){
    sum = sum+arr[i];
}
console.log("sum",sum);