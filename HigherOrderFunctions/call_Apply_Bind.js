const person = {
    firstName: "John",
    lastName: "Doe",
    fullName: function() {
        return this.firstName + " " + this.lastName;
    }
};

const person2 = {
    firstName: "Jane",
    lastName: "Smith",
    arguments: function(...args) {
        return args;
    }
};

// Difference between call, apply, and bind

// call: Invokes the function and allows you to pass arguments one by one.
console.log(person.fullName.call(person2)); // Output: Jane Smith

// apply: Invokes the function and allows you to pass arguments as an array.
console.log(person.fullName.apply(person2)); // Output: Jane Smith

// bind: Returns a new function, allowing you to pass in a this array and any number of arguments.
const boundFullName = person.fullName.bind(person2);
console.log(boundFullName()); // Output: Jane Smith
