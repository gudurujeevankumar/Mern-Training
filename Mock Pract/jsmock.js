// Array iterer methods

// forEach(),map(),find(), filter(),reduce()
let arr = [10,20,30,40,50,60];


// arr.forEach((val,ind,arrRef)=>{
//   console.log(val,ind,arrRef)
// })

// const numbers = [1, 2, 3, 4];

// const result = numbers.map((num) => {
//   return num * 2;
// });

// console.log(result);

// let x = arr.find(val => val > 50);
// console.log(x);


// let y = arr.filter(val => val >= 40);
// console.log(y);


// let z = arr.reduce((acc,val,arrRef)=>{
//   console.log(acc);
//   return val * acc
// },1)

// console.log(z);


// const student = {
//   name: "Jeevan",
//   age: 23,
//   branch: "CSE"
// };

// console.log(Object.keys(student));
// console.log(Object.values(student));
// console.log(Object.entries(student));


// deep copy

// let a = {
//   name : 'Jeevan',
//   age : 23,
//   skills : ['HTML','CSS',true,21]
// }

// let b = a

// b.age = 0;

// console.log(a);


// shallow copy

// let a = {
//   name: 'Jeevan',
//   age: 23,
//   skills: ['HTML', 'CSS', true, 21]
// }

// let b = {...a}
// b.age = 0;
// b.skills[0] = 'Python';

// console.log(a);

// let a = {
//   name: 'Jeevan',
//   age: 23,
//   skills: ['HTML', 'CSS', true, 21]
// }

// let b = structuredClone(a);
// b.age = 0;
// b.skills[0] = 'Python';

// console.log(a);


// for(var i = 0; i < 3; i++){
//   setTimeout(()=>{
//     console.log(i);
//   },100)
// }


// Promise.resolve(1)
// .then(x => x + 1)
// .then(x => {throw x})
// .catch(x => x + 1)
// .then(x => console.log(x))


