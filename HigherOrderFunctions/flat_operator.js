// Example of using the flat operator to flatten a nested array
const nestedArray = [1, 2, [3, 4, [5, 6]], 7, 8];

// Flatten the array to a depth of 1
const flattenedArray1 = nestedArray.flat(1);
console.log('Example 1', flattenedArray1); 
// Output: [1, 2, 3, 4, [5, 6], 7, 8]

// Flatten the array to a depth of 2
const flattenedArray2 = nestedArray.flat(2);
console.log('Example 2', flattenedArray2); 
// Output: [1, 2, 3, 4, 5, 6, 7, 8]

// Flatten the array completely
const completelyFlattenedArray = nestedArray.flat(Infinity);
console.log('Example 3', completelyFlattenedArray); 
// Output: [1, 2, 3, 4, 5, 6, 7, 8]