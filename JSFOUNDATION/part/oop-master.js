let car = {
  make: "toyayo",
  model: "corolla",
  year: 2020,
  start: function () {
    return `${this.make}car got started in ${this.year}`;
  },
};
console.log(car.start());

function Person(name, age) {
  this.name = name;
  this.age = age;
}
let john = new Person("john", 20);
console.log(john);

function animal(type) {
  this.type = type;
}

animal.prototype.speak = function () {
  return `${this.type} makes a sound`;
};

Array.prototype.last = function () {
  return `Custom method ${this}`;
};

let myArray = [1, 2, 3, 4, 5];
console.log(myArray.last());
let myNewArray = [1, 2, 3, 4, 5];
console.log(myArray.last());

class vehicle {
  constructor(make, model) {
    this.make = make;
    this.model = model;
  }
  start() {
    return `${this.model} is a car ${this.make} `;
  }
}
class Car extends vehicle {
  drive() {
    return `${this.makee}: this is an inheritance example`;
  }
}

let myCar = new Car("Toyota", "Corolla");
console.log(myCar.start());
console.log(myCar.drive());

let vehOne = Vehicle("Toyota", "Corolla");
console.log(vehOne.make);

// Encapsulation
class BankAccount {
  #balance = 0;

  deposit(amount) {
    this.#balance += amount;
    return this.#balance;
  }
  getBalance() {
    return `$ ${this.#balance}`;
  }
}
let account = new BankAccount();
console.log(account.getBalance());

// abstraction

class CoffeMachine {
  start() {
    //call DB
    // FILTER VALUE
    return `Starting the machine..`;
  }
  bewCoffee() {
    return `Brewing coffee...`;
  }

  pressStartButton() {
    let msgone = this.start();
    let msgtwo = this.brewCoffee();
    return `${msgone} ${msgtwo}`;
  }
}

let myMachine = new CoffeMachine();
//console.log(myMachine.start());
//console.log(myMachine.bewCoffee());
console.log(myMachine.pressStartButton());

//polymorphism

class Bird {
  fly() {
    return `Flying...`;
  }
}

class Penguin extends Bird {
  fly() {
    return `Penguins can't fly`;
  }
}
let brid = new Bird();
let penguin = new Penguin();
console.log(brid.fly());
console.log(penguin.fly());

//static method

class Calculator {
  static add(a, b) {
    return a + b;
  }
}

//let miniCalc = new Calculator();
//console.log(miniCalc.add(2,3));

//console.log(Calculator.add(2,3));

//getters and setters

class Employee {
  constructor(name, salary) {
    if (salary < 0) {
      throw new Error("salary cannot be negative");
    }
    this.name = name;
    this._salary = salary;
  }
  get salary() {
    return `you are not allowed to see salary`;
  }
  set salary(value) {
    if (value < 0) {
      console.error("Invalid Salary");
    } else {
      this._salary = value;
    }
  }
}
let emp = new Employee("John", -50000);
console.log(emp._salary);
emp.salary = -60000;
