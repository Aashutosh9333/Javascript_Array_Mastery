let original = [10, 20, 30];

let copy = [...original];

console.log(original); // [10, 20, 30]
console.log(copy);     // [10, 20, 30]

//
let frontend = ["HTML", "CSS", "JavaScript"];

let backend = ["Node.js", "Express", "MongoDB"];

let fullStack = [...frontend, ...backend];

console.log(fullStack);

// spread operaor to add elements
let numbers = [20, 30, 40];

let updatedNumbers = [10, ...numbers, 50];

console.log(updatedNumbers);//10,20,30,40,50

// spread operator with objects

let user = {
    name: "Rahul",
    age: 25
};

let updatedUser = {
    ...user,
    city: "Pune"
};

console.log(updatedUser);

/* spread operator in react 
const [tasks, setTasks] = useState([
    "Learn JavaScript",
    "Learn React"
]);

function addTask() {
    setTasks([...tasks, "Learn Node.js"]);
}
    */