/*
1. write a "for" loop that loops the array ["green tea", "black tea", "chai", "oolong tea"] and stores the loop when it finds "chai".
store all the tea before "chai" in a new array named "selectedteas".*/

let tea = ["green tea", "black tea", "chai", "oolong tea"];
let selectedteas = [];
for (let i = 0; i < tea.length; i++) {
  if (tea[i] == "chai") {
    break;
  }
  selectedteas.push(tea[i]);
}
console.log(selectedteas);

/*
2. write a "for" loop that loops through the array ["london", "new york", "paris", "berlin"]and skips "paris"
store the other cities in a new array named "visitedcities".*/

let cities = ["london", "new york", "paris", "berlin"];
let visitedcities = [];
for (let i = 0; i < cities.length; i++) {
  if (cities[i] == "paris") {
    continue;
  }
  visitedcities.push(cities[i]);
}
console.log(visitedcities);
/*
3. use a "for-of" loop to iterate through the array ["1,2,3,4,5"] and stop when the number '4' is found. store the numbers before '4' in a new array named "smallNumbers".*/

let numbers = [1, 2, 3, 4, 5];
let smallnumbers = [];
for (const num of numbers) {
  if (num == 4) {
    break;
  }
  smallnumbers.push(num);
}
console.log(smallnumbers);

/*
4. use a for-of loop to iterate through the array["chai","green tea","herbal tea","black tea"] and skip "herbal tea". 
store the other teas in a new array named "preferredteas".*/

let teas = ["chai", "green tea", "herbal tea", "black tea"];
let preferredteas = [];
for (const tea of teas) {
  if (tea == "herbal tea") {
    continue;
  }
  preferredteas.push(tea);
}
console.log(preferredteas);
/*
5. use a 'for-in' loop to loop through the object containing city populations.
stop the loop when the population of "berlin" is found and store all previous cities populations in new object named "citypopulations".

let citiespopulations ={
"london":8900000,
"new york":8400000,
"paris":2200000,
"berlin":3500000
};
*/
let citiespopulations = {
  london: 8900000,
  "new york": 8400000,
  paris: 2200000,
  berlin: 3500000,
};
let citypopulations = {};
for (const city in citiespopulations) {
  if (city == "berlin") {
    break;
  }
  cityNewpopulations[city] = citiespopulations[city];
}
console.log(cityNewpopulations);
/*
6. use a 'for-in' loop to loop through the object containing city populations.
stop the loop when the population below 3 million and  store the rest in a new object named "largecities".
let worldcities={
"sydney":5000000,
"tolyo":900000,
"berlin":3500000,
"paris":2200000
};
*/
let worldcities = {
  sydney: 5000000,
  tolyo: 900000,
  berlin: 3500000,
  paris: 2200000,
};
let largecities = {};
for (const city in worldcities) {
  if (worldcities[city] < 3000000) {
    continue;
  }
  largecities[city] = worldcities[key];
}
/*

7. wriye a "foreach" loop that iterates through the array ["earl grey", "green tea", "oolong tea", ].
stop the loop when "chai" is found and store the all previous teas in a new array named "availableteas".*/

let teacollctions = ["earl grey", "green tea", "oolong tea"];
let availableteas = [];

teacollctions.forEach(function (tea) {
  if (tea == "chai") {
    return;
  }
  availableteas.push(tea);
});
console.log(availableteas);

/*
8. write a "foreach" loop that iterates through the array ["berlin", "tokyo", "sydney", "paris"] .
skip "sydney" and store the other cities in a new array named "travelledcities".*/

let citiess = ["berlin", "tokyo", "sydney", "paris"];
let travelledcities = [];

citiess.forEach(function (city) {
  if (city == "sydney") {
    continu;
  }
  travelledcities.push(city);
});
console.log(travelledcities);

/*
9. write a "for" loop that iterates through the array [2,5,7,9].
skip the value '7' and multiply the rest by 2. store the results in a new array named "doublednumbers".*/
