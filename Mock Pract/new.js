// Mock questions 30-sep-2026


// ------------- largest among 3 numbers by ternery operator -------------
// Correct answer

let a = 10;
let b = 25;
let c = 15;

let largest = (a > b) ? (a > c ? a : c) : (b > c ? b : c);

console.log(largest);


// I wrote

let large = 1;

(a > large) ? large = a :
(b > large) ? large = b :
(c > large) ? large = c :

console.log(large);

// ---------------------- apply() ----------------------

let s1 = {
  name: 'Jeevan',
  age: 23
};

function main(p1, p2) {
  let name = this.name;
  let age = this.age;

  console.log(`Parameters: ${p1}, ${p2} and call data: ${name}, ${age}`);
}

main.apply(s1, [10, 20]);


//-------------------------- arr and obj destructuring ---------------

let obj = {
  name: 'Jeevan',
  age: 23
};

let arr = [10,20,30,40];

let [x,,y] = arr;
let {name,age} = obj;

console.log(`obj destructuring data ${name}, ${age} , arr destructuring data : ${x} ,${y}`);



// ---------------------- async and await -------------

async function dataHandling() {
  let res = await fetch("https://jsonplaceholder.typicode.com/users");
  let data = await res.json();
  console.log(data);
}
dataHandling();

// ----------------------------
