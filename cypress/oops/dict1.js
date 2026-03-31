var person = { name: "Alice", age: 25, city: "New York" };
Object.keys(person).forEach(function (key) { console.log("".concat(key, ": ").concat(person[key])); });
console.log(person);
