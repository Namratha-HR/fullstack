/*
1. Declare an array named `teaFlavours` that contains the strings `"green tea",`"black tea"`,and `"oolong tea"`.

Access the first element of the array and store it in avariable named `firstTea`.*/

let teaFlavours = ["green tea", "black tea", "oolong tea"];
let teafl = new Array("green tea", "black tea", "oolong tea");
let firstTea = teaFlavours[0];

console.log(firstTea);

/*
2. Declare an array `cities` containing `'London"`,`"Tokyo"`, `"Paris"` , and `"New York"`.
Access the third element in the array and store it in a variable named 'favouriteCity'.*/

let cities = ["london", "Tokyo", "Paris", "New York"];

let favouriteCity = cities[2];
console.log(favouriteCity);

/*
3. you have an array named 'teatypes' containing 'herbal tea, white tea, and masala chai. change the second element of the array to "jasmine tea"
.*/
let teatypes = ["herbal tea", "white tea", "masala chai"];
teatypes[1] = "jasmine tea";
console.log(teatypes);
/*
4. Declare an array named "citiesVisited" containing "Mumbai" and "Sydney".
Add "Berlin" to the array using the "push" method.*/
let citiesVisited = ["Mumbai", "Sydney"];
citiesVisited.push("Berlin");

console.log(citiesVisited);

/*
5.you have an array named 'teaOrders" with "chai", "iced tea","matcha",and "earl grey".
Remove the last element of the array using the "pop" method and store it in a variable named "lastOrder".*/
let teaorders = ["chai", "iced tea", "matcha", "earl grey"];
let lastOrder = teaorders.pop();

console.log(teaorders);
console.log(lastOrder);

/*6. You have an array named "popularteas" containing  "green tea","oolong tea", and "chai". create a soft copy of this array named "softCopyTeas".*/
let popularteas = ["green tea", "oolong tea", "chai"];
let softCopyTeas = popularteas;
popularteas.pop();
console.log(popularteas);
console.log(softCopyTeas);

/*
7. you have an array named "topcities" containing " Berlin", "Singapore", and "New York".
create a hard copy of this array named " hardcopyCities".*/
let topcities = ["Berlin", "Singapore", "New York"];
//let hardcopycities = [...topcities];
let hardcopycities = topcities.slice();
topcities.pop();
console.log(topcities);
console.log([...hardcopycities]);

/* You have two arrays :
 8."europeancities" containing "Paris" and "Rome", and "asiancities" containing "Tokyo" and "Bangkok".  Merge these two arrays into a new array named "worldcities"*/
let europeancities = ["Paris", "Rome"];
let asiancities = ["Tokyo", "Bangkok"];
let worldcities = [europeancities.concat(asiancities)];
//let worldcities = europeancities + ", " + asiancities;

console.log(worldcities);
/*
9. You have an array named "teamenu"containing "masala chai", "oolong tea", "green tea", and "earl grey". 
Find the length of the array and store it in a variable named "menuLength".*/
let teamenu = ["masala chai", "oolong tea", "green tea", "earll grey"];
let menuLength = teamenu.length;
console.log(menuLength);

/*
10. you have an array named "cityBucketList" containing "kyoto", "London", "Cape Town", and "vancouver".
check if "London" is in the array and store the result in a variable named "isLondonInList".*/

let cityBucketList = ["kyoto", "London", "Cape Town", "vancouver"];
let isLondonInList = cityBucketList.includes("London");
console.log(isLondonInList);
