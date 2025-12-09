fullName ="Babite Gurung";
_fullName ="Babite Gurung";
$fullName ="Babite Gurung";
//all above three are valid ways to write variable name

age=24;
x=null; 
y=undefined;
isFollow = false;

//Javascript is a dynamically typed language. we don't have to define the type of variable.

//let, const and var
//let can only be declared once but can be updated
//const can only be declared once and can't be updated
//var is no longer used. however, var can redeclared and updated
//values which are not initialized are undefined.

//Date types

/*
primitive date types
number
string
Boolean
undefined
null
BigInt
Symbol
*/

let myAge = 27;
console.log(typeof myAge);

let bigIntExample = BigInt("123");
let symbolExample = Symbol("Hello!");


/*
Objects -> Arrays, Functions
objects is a collection of values
objects have key : value pairs inside a block
*/

const student = {
    fullName : "Babita Gurung",
    age: "27",
    gpa:3.1,
    isGraduate:true
}

console.log(student);
console.log(student["fullName"]);
console.log(student.fullName);

student["fullName"] = "Bickey Manandhar";
console.log(student["fullName"]);


console.log("*****************************************************************");
console.log("Practice 1");

const product = {
    productName:"Pen",
    rating:4,
    offer:"5% off",
    price:270
}
console.log(product);

console.log("*****************************************************************");
console.log("Practice 2");

const profile = {
    fullName : "Sharda Khapra",
    isFollowed : false,
    message : "Hi",
    post: 195,
    followers: 569000,
    following: 4,
    job: "Enterpreneur",
    collegeName: "Apna college",
    workHistory: "Ex-Microsoft, DRDO",
    fact: "To educate someone is the highest privilege"
}
console.log(profile);