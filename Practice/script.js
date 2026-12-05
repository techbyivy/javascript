let number=10;
do{
    console.log("Do while loop executed");
} while (number <5);

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

/*let total = 0;

for (let i = 1; i <= 10; i++) {
    total = total + i;
}

console.log("The sum is: " + total);*/

/*function addNumbers(a, b) {
    let result = a + b;
    return result;
}

let answer = addNumbers(10, 20);
console.log(answer); */

function addNumbers(a, b) {      // a and b are parameters: empty boxes for now
    let result = a + b;
    return result;
}

/*let answer = addNumbers(10, 20); // 10 and 20 are the arguments
console.log(answer)*/

//Using Return Keyword
function calculatePerimeter(width, height) {
    return (2 * width) + (2 * height);
}

let totalPerimeter = calculatePerimeter(10, 10);
console.log(totalPerimeter);

//answer 1
function multiply(a,b) {
    let solution=a*b;
    return solution;
}
let answer=multiply(4,5);
console.log(answer);

//DOM MANIPULATION SMALL NOTES


// By ID (IDs must be unique)
const heading = document.getElementById("heading");

// By CSS selector: the FIRST match only
const title = document.querySelector(".title");          // . = class
const description = document.querySelector("#description"); // # = ID
const firstP = document.querySelector("p");              // first paragraph

// ALL matches
const messages = document.querySelectorAll(".message");
console.log(messages[0]);   // reach one by index; counting starts at 0
heading.classList.add("highlight");      // adds a class
heading.classList.remove("highlight");   // removes it
heading.classList.toggle("highlight");   // adds if missing, removes if present
heading.classList.contains("highlight"); // checks if it exists

document.getElementById("container");     // no #
document.querySelector("#container");     // # needed

const container = document.getElementById("container");

const paragraph = document.createElement("p");       // 1. create
paragraph.textContent = "Created using JavaScript!"; // 2. fill
container.appendChild(paragraph);                    // 3. attach       append means adding content or elements to the end of an existing structure

//remove() is simpler. removeChild() is older but appears in a lot of existing code, so you should recognise it.
message.remove();                     // the element removes itself
container.removeChild(paragraph);     // removed through its parent

//ARRAYS SHORT NOTES
/*let marks = [75, 45, 89, 60];
console.log(marks.length);                // 4
console.log(marks[marks.length - 1]);     // 60 (the last item)

let marks = [75, 45, 89];
marks[1] = 55;  //changing items
console.log(marks);   // [75, 55, 89]
*/


/*Adding and removing: four methods, two ends

Method	Where	  Action	Gives back
push	End	      Adds	     Newlength
pop	     End	  Removes	   Removeditem
unshift	Start	 Adds	    New length
shift	Start	Removes	   Removed item
 */
let cart = ["bread", "milk"];
cart.push("eggs");    // ["bread", "milk", "eggs"]
cart.pop();           // removes "eggs"

let queue = ["Amina", "Brian"];
queue.unshift("Cynthia");   // ["Cynthia", "Amina", "Brian"]
queue.shift();              // removes "Cynthia"

//looping exercise
let marks = [75, 45, 89];

// Way 1: classic for loop (i is the index)
for (let i = 0; i < marks.length; i++) {
    console.log(marks[i]);
}

// Way 2: for...of ("for each mark of marks")
let total = 0;
for (let mark of marks) {
    total = total + mark;
}
console.log(total);   // 209

// Way 3: forEach runs a function for every item
let names = ["Amina", "Brian", "Cynthia"];
names.forEach(function (name) {
    console.log("Hello " + name);
});

// includes answers yes or no. indexOf gives the position, or -1 when the item is missing. Both are case sensitive.
let fruits = ["mango", "banana", "orange"];

fruits.includes("banana");   // true
fruits.includes("grape");    // false
fruits.indexOf("orange");    // 2
fruits.indexOf("grape");     // -1 (missing)

//Object
const student = {
    name: "John Mwangi",
    age: 22,
    course: "Software Development",
    email: "john@gmail.com"
}
{name:"Vivie Kimathi",
    age: 25,
    course: "Web development",
    email:"vivie@gmail.com"
};
console.log(student);