// Task 1
let emptyArray = Array(7);
let filledArray = emptyArray.fill("Hello");
console.log(filledArray);

// Task 2
let partialFillArray = filledArray.fill("Hi", 2, 4);
console.log(partialFillArray);

// Task 3
let calculations = Array(5);
for (let i=0, i < calculations.length, i++) {
  calculations[i] = i * 10;
}

console.log(calculations);
