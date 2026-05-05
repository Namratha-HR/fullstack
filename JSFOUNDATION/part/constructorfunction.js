function Person(name, age) {
  this.name = name;
}
function Car(make, model) {
  this.make = make;
  this.model = model;
}

let myCar = new Car("ford", "mustang");
console.log(myCar);

let myNewCar = new Car("tata", "safari");
console.log(myNewCar);

function tea(type) {
  this.type = type;
  this.describe = function () {
    return `this is a cap of ${this.type}`;
  };
}

let lemonTea = new tea("lemon Tea");
console.log(lemonTea.describe());

function Animal(spicies) {
  this.spicies = spicies;
}

Animal.prototype.sound = function () {
  return `${this.spicies} makes a sound`;
};

let dog = new Animal("dog");
console.log(dog.sound());

let cat = new Animal("cat");
console.log(cat.sound());

function drink(name) {
  if (!new.target) {
    throw new Error("Drink must be called with new keyword");
  }
  this.name = name;
}
let tea = new drink("tea");
let coffee = drink("coffee");
