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