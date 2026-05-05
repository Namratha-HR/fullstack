//Number

let balance = 120;
let anotherBalance = new Number(120);

//console.log(balance);
//console.log(anotherBalance.valueOf());

console.log(balance);
console.log(typeof balance);

//boolean
let isActive = true;
let isReallyActive = new Boolean(true); //not recommended

//null and undefined
let firstname = null;
let lastname = undefined;

//console.log(firstname);
//console.log(lastname);

//string

let myString = "hello";
let myStringOne = "hola";
let userName = "nam";

let oldGreet = myString + " " + userName;
//console.log(oldGreet);

let greetMessage = `hello ${userName}!`;
let demoOne = `Value is ${2 * 2}`;
//console.log(demoOne);
console.log(greetMessage);

let sm1 = Symbol("nam");
let sm2 = Symbol("nam");

console.log(sm1 == sm2);
