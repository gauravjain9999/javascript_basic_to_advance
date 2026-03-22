// Reduce Method

// Example 1
const array1 = [1, 2, 3, 4];
const initialValue = 0;
const sumWithInitial = array1.reduce((accumulator, currentValue) => accumulator + currentValue,
initialValue,
);
console.log('Total Sum is', sumWithInitial);

// Example 2
const pipe =
  (...functions) =>
  (initialValue) =>
    functions.reduce((acc, fn) => fn(acc), initialValue);

// Building blocks to use for composition
const double = (x) => 2 * x;
const triple = (x) => 3 * x;
const quadruple = (x) => 4 * x;

// Composed functions for multiplication of specific values
const multiply6 = pipe(double, triple);
const multiply9 = pipe(triple, triple);
const multiply16 = pipe(quadruple, quadruple);
const multiply24 = pipe(double, triple, quadruple);

// Usage
console.log('Multiply by 6', multiply6(6));    // 36  => First 2*6 = 12, then 12*3 = 36
console.log('Multiply by 9', multiply9(9));    // 81  => 9*3 = 27, then 27*3 = 81
console.log('Multiply by 16', multiply16(16)); // 256 => 16*4 = 64, then 64*4 = 256
console.log('Multiply by 10', multiply24(10)); // 240 => 10*2 = 20, then 20*3 = 60, then 60*4 = 240

