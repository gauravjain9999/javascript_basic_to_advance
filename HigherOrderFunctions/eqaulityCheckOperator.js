// == operator (loose equality)
// It compares two values for equality, after converting both values to a common type.
console.log(5 == '5'); // true, because '5' is converted to 5 before comparison
console.log(0 == false); // true, because false is converted to 0 before comparison
console.log(null == undefined); // true, because both are considered equal in loose equality

// === operator (strict equality)
// It compares two values for equality without converting them to a common type.
console.log(5 === '5'); // false, because the types are different (number vs string)
console.log(0 === false); // false, because the types are different (number vs boolean)
console.log(null === undefined); // false, because the types are different (object vs undefined)

