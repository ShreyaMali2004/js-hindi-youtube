//Primitive Datatypes
//1.String, 2.Number, 3.Boolean, 4.Null, 5.Undefined, 6.Symbol, 7.BigInt

const score = 100
const scoreValue = 100.5
const isLoggedIn = false
const outsideTemp = null
let userEmail;

const id = Symbol('123')
const anotherId = Symbol('123')
// console.log(id === anotherId);

const bigNumber = 12345678987n

//Non-Primitive or Reference type
const heros = ["Shaktiman", "Naagaraj", "Doga"]

let myObj = {
    name : "Shreya",
    age : 22,
}

let myFunction = function(){
    console.log("Hello, World!!");
}

console.log(myFunction);