// null
// null is an assignment value. It can be assigned to a variable as a representation of no value.
let a = null;
console.log(a); // Output: null

// undefined
// undefined means a variable has been declared but has not yet been assigned a value.
let b;
console.log(b); // Output: undefined

// ReferenceError
// ReferenceError occurs when you try to use a variable that has not been declared.
try {
    console.log(c); // This will throw a ReferenceError because 'c' is not defined
} catch (error) {
    console.log(error); // Output: ReferenceError: c is not defined
}

// Undeclared
// Undeclared variables are those that have not been declared in the accessible scope.
try {
    console.log(d); // This will throw a ReferenceError because 'd' is not declared
} catch (error) {
    console.log(error); // Output: ReferenceError: d is not defined
}