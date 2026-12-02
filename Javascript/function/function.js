// function is a block of code that can be excuted when called . its can be contain parameters and return values.

let a = 10;
let b = 20;
function sum(a, b) {
  return a + b;
}
console.log(sum(a, b)); // 30

function sub(x, y) {
  return x - y;
}
console.log(sub(10, 5)); // 5

function print(...num) {
  console.log(num);
}

print(1, 2, 3, 4, 5); // [1, 2, 3, 4, 5]

// rest parameter is used to accept any number of arguments as an array.  and denoted by three dots(...) before parameter name .
