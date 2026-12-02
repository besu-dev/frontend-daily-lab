//  array methods are built-in methods that can be used to perform operations on arrays. eg  array methods are push(), pop(), shift(), unshift(), slice(), splice() etc.

const lang = ["HTML", "CSS", "JavaScript", "React"];
console.log(lang);
// push() method is used to add one or more elements to the end of an array and returns the new length of the array.
lang.push("Node.js");
console.log(lang);

// pop() method is used to remove the last element from an array and returns that element.
lang.pop();
console.log(lang);

// shift() method is used to remove the first element at index 0 from an array and returns that element.
lang.shift();
console.log(lang);

// unshift() method is used to add one or more elements to the beginning of an array or at index 0 and returns the new length of the array.
lang.unshift("HTML");
console.log(lang);

// slice() is javascript method used to extract portion array and return new array with out change  array
const newLang = lang.slice(1, 3);
console.log(newLang);

// splice() method is used to add or remove elements from an array and returns the removed elements.
const removedLang = lang.splice(1, 2, "React Native");
console.log(lang);
console.log(removedLang);

// foreach() method is used to execute function for each element of an array.

let num = [1, 2, 3, 4, 5];
num.forEach(function (value, index) {
  console.log(`index is ${index} and value is ${value}`);
});

// map() method is transform each elements of an array in to new array by perfoming some operations on each elements of array.

let num1 = [1, 2, 3, 4, 5];

let mult = num1.map((num2) => {
  return num2 * 2;
});

// let mult=num1.map(function(num){return num2*2})

console.log(mult);
console.log("slice method in array ");
let item = ["books", "pc", "mouse"];
let be = item.slice(0, 2);

console.log(be);

console.log(item);

// splice() is javascript array method which used to add,remove or replace elements in array.  but original array is changed because operation is applied in array.

// syntax of splice method      name.splice(start index operation end,number pf element removed,item 1 to add,item 2 to add...)

// to replace element can use splice method with syntax  name.splice(1,1,replaced element)

console.log("Splice method in array");

let player = ["rice","hincape","hallandd"];

console.log(`before splice operation ${player}`);

player.splice(2,1,"yamal","kane");

console.log (player);
