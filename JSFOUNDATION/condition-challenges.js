// checking if a number is greater than another number

let num1 = 5;
let num2 = 8;
console.log("I am regular upper code");

if (num1 > num2) {
  console.log("num1 is greater than num2");
} else {
  console.log("num1 is less than num2");
}
console.log("I am regular lower code");

// checking if a string is equal to another string

let username = "nam";
let anotherUsername = "namratha";

if (username == anotherUsername) {
  console.log("username is equal to anotherUsername");
} else {
  console.log("username is not equal to anotherUsername");
}

//checking if a variable is a number or not

let score = 44;
if (typeof score == "number") {
  console.log("score is a number");
} else {
  console.log("score is not a number");
}
let score1 = [1, 2, 3];
if (typeof score1 == "object") {
  console.log("score is a object");
} else {
  console.log("score is not a object");
}
//checking if a boolean value is true or false
let isTeaReady = true;
if (isTeaReady) {
  console.log("Tea is Ready");
} else {
  console.log("Tea is not Ready");
}

//checking if an array is empty or not

let items = [1];
console.log(items.length);
if (items.length == 0) {
  console.log("items array is empty");
} else {
  console.log("items array is not empty");
}
