//  arrow function is shorter syntax for writing function expressions.

const add = function (x, y) {
  return x + y;
};
console.log(add(5, 10));

// function expression is a function that is assigned to a variable. it can be anonymous or named. it can be used as a value and passed as an argument to another function.

console.log("Arrow function");

const sum =(Age) =>{
  if(Age>18){
    console.log("your are adult");
  }
  else    {
    console.log("your are child");
  }
}

sum(10);


let name="Besufikad";

const message = text =>{
  console.log(`${text} ${name}`)
}
message("Hello");