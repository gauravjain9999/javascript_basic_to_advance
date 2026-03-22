// Type Coercion
// It is the process of converting a value from one type to another (such as string to number, object to boolean, and so on).

// Implicit Coercion
// It happens automatically in expressions involving different types.
console.log('5' - 1); // 4, because '5' is implicitly converted to number 5
console.log('5' + 1); // '51', because 1 is implicitly converted to string '1'

// Explicit Coercion
// It happens manually using functions or operators.
console.log(Number('5')); // 5, explicitly converting string '5' to number
console.log(String(5)); // '5', explicitly converting number 5 to string
console.log(Boolean(0)); // false, explicitly converting number 0 to boolean