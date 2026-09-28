// class Student {
//   name = "Jeevan";
//   age = 23;

//   greet() {
//     console.log("Hello");
//   }
// }

// let s1 = new Student();

// console.log(typeof Student); // function
// console.log(Student); // print full code as it is

// console.log(typeof s1); // object
// console.log(s1); // class function was converted object


// This keyword
// --------------
// class Student {
//   constructor(name) {
//     this.name = name;
//   }

//   greet() {
//     console.log(this.name);
//   }
// }

// let s1 = new Student("Jeevan");
// let s2 = new Student("Ramu");

// s1.greet();
// s2.greet();


//-- Encapsulation ----

// class BankAccount {
//   #balance = 0;

//   deposit(amount) {
//     this.#balance += amount;
//   }

//   getBalance() {
//     return this.#balance;
//   }
// }

// let jeevanAC = new BankAccount();
// // jeevanAC.deposit(300);
// // console.log(jeevanAC.getBalance());


// ------- Polymorphism ------
// class Animal {
//   sound() {
//     console.log("Animal makes sound");
//   }
// }

// class Dog extends Animal {
//   sound() {
//     console.log("Dog barks");
//   }
// }

// class Cat extends Animal {
//   sound() {
//     console.log("Cat meows");
//   }
// }

// let d = new Dog();
// let c = new Cat();

// d.sound();
// c.sound();


//------- Abstraction -------
// class Car {
//   start() {
//     this.#startEngine();
//     console.log("Car started");
//   }

//   #startEngine() {
//     console.log("Engine started");
//   }
// }

// let car = new Car();

// car.start();


// async and await --------

// async function greet(){
//   return "Hello"
// }
// console.log(greet());


// async function hello() {
//     let result = await Promise.resolve("Hello");

//     console.log(result);
// }

// hello();

// async function getUsers() {

//   const response = await fetch(
//     "https://jsonplaceholder.typicode.com/users"
//   );

//   const data = await response.json();
//   return data;
// }

// let user = await getUsers();
// console.log(user)


// let users = [];

// async function fetchUsers() {
//   const response = await fetch(
//     "https://jsonplaceholder.typicode.com/users"
//   );

//   users = await response.json();
// }

// async function main() {
//   await fetchUsers();

//   // Now users is available here
//   // console.log(users);

//   console.log(users[0].name);
// }

// main();


// const p = Promise.resolve(10);

// const result = p.then(value => {
//   return value * 2;
// });

// console.log(result);


Promise.allSettled([
  Promise.resolve("Users"),
  Promise.reject("Products error"),
  Promise.resolve("Orders")
])
  .then(results => {
    console.log(results);
  });
