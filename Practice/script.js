let number=10;
do{
    console.log("Do while loop executed");
} while (number <5);

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

let total = 0;

for (let i = 1; i <= 10; i++) {
    total = total + i;
}

console.log("The sum is: " + total);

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