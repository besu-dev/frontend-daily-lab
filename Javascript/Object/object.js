// object is special types data type which used to store multiple values in single variable. which each object store value in key value pair.


// to access object values can use dot notation or bracket notation.

// to delete object property can use delete operator.

let book={
    name:"javascript",
    author:"dr. john",
    pages:200,
    describe:function(){
        console.log(`book name is ${this.name} and author is ${this.author} and pages are ${this.pages}`);
    }
};

book.describe();


let book1={
    name:"web development",
    author:"dr. smith",
}

book1.pages=300;
book1.publisher="abc publisher";
book1["type"]="programming";
book1.price=500;

delete book1.price;

console.log(book1);