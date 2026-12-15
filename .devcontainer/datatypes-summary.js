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

// console.log(myFunction);

//++++++++++ Memory +++++++++++++++
//1. Stack(Primitive)
//2. Heap(Non-Primitive)

let accountName = "Shreya@123"

let anotherAccountName = accountName
// console.log(anotherAccountName);

anotherAccountName = "sm@456"
// console.log(anotherAccountName);

let userOne = {
    Email : "Mali@123",
    upi : "User1@ybi",
}
// console.log(userOne);

let userTwo = userOne
userTwo.Email = "sm@12345"
console.log(userOne.Email);
console.log(userTwo.Email);

// In stack memory it gives the copy of original data so when we redeclare it cannot be changed in original 
// whereas in heap it gives the reference or address of data when we redeclare it will be changed in original value