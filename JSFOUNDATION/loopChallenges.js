/*
1. write a "while" loop that calculates the sum of all numbers from 1 to 5 and stores the result in a variable named "sum".*/

let sum = 0;
let i = 1;
while (i <= 5) {
  sum += i;
  i++;
}
console.log(sum);

/*2. write a "while" loop that count down from 5 to 1 and stores the numbers in an array named "countdown".*/

let countdown = [];
let j = 5;
while (j > 0) {
  countdown.push(j);
  j--;
}
console.log(countdown);

/* 
3. write a "do while" loop that prompts the user to entertheir favorite tea type until they enter "stop".
store each tea type in an array named "teacollection".*/

let teacollection = [];
let tea;
do {
  tea = prompt(`Enter your favorite tea(type "stop" to finish)`);
  if (tea !== "stop") {
    teacollection.push(tea);
  }
} while (tea !== "stop");

console.log(teacollection);

/*
4. write a "do while" loop that adds numbers from 1 to 3 and stores the result in a variable named "total".*/

let total = 0;
let k = 1;
do {
  total += k;
  k++;
} while (k <= 3);
console.log(total);

/*
5. write a "for" loop that mutiplies array `[2,4,6]` by 2 and stores the result in a new array named "multipliedNumbers".*/
let numbers = [2, 4, 6];
let multipliedNumbers = [];
for (let l = 0; l < numbers.length; l++) {
  //takenumber = numbers[l] * 2;
  // multipliedNumbers.push(takenumber);
  multipliedNumbers.push(numbers[l] * 2);
}
console.log(multipliedNumbers);
/*
6. write a "for" loop that lists all the cities in an array `["tokyo", "new york", "paris" ."london"]` and stores each city in a new array named "cityList".*/

let cities = ["tokyo", "new york", "paris", "london"];
let cityList = [];
for (let m = 0; m < cities.length; m++) {
  cityList.push(cities[m]);
}
console.log(cityList);
