/*
1. write a function named "makeTea" that takes one parameter,"typeOfTea",and returns a string like "making green tea" when called with "green tea".store the result in a variable named "teaoder".*/
function makeTea(typeOfTea) {
  return `making ${typeOfTea}`;
  console.log(test);
}
let teaorder = makeTea("lemon tea");
console.log(teaorder);
/*
2. create a function named "ordertea" that takes one parameter."teatype".Inside this function,create another function named "confirmorder" that returns a message like "order confirmed for chai".call the "confirmorder" from within "orderTea" annd return the result.*/

function ordertea(teatype){
    function confirmorder(){
        return `order confirmed for chai`;
    }
    return confirmorder();
}
let orderconfirmation=ordertea("chai");
console.log(orderconfirmation);
/*
3. Write an
arrow function
named 'calculateTotal' that
takes two parameters: 'price' and 'quantity'. The function should return the total cost by multiplying the
"price and 'quantity' .
Store the result in a variable named 'totalCost'.
*/
const calculateTotal=(price,quantity)=>price*quantity;

let totalCost=calculateTotal(499*100);

/*4. Write a function named 'processTeaorder that takes another function, "makeTea", as a parameter and calls it with the argument "earl grey".Return the result of calling 'makeTea'.
*/
function makeTea(typeOfTea) {
    return `making ${typeOfTea}`;
    }
    function processTeaorder(teaFunction){
        return teaFunction("earl grey");
    }
    let order=processTeaorder(makeTea);
    console.log(order);


/*
5. Write a function named 'createTeaMaker' that returns another function. The returned function should take one parameter,
'teaType', and return a message like "Making
green tea"'.
Store the returned function in a variable named
'teaMaker' and call it with "green tea".
*/
function createTeaMaker(name){
    let score = 100;
    return function(teaType){
        return `Making ${teaType} ${name} ${score}`;
    };
}
let teaMaker=createTeaMaker("John");
let result=teaMaker("green tea");
console.log(result);