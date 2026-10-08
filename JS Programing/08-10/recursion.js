// function main(n) {
//   console.log(n);
//   if (n === 100) {
//     return
//   }
//   main(n + 1)
// }
// main(1)


//-- 01. ---------------- Sum of 1 to 5 ---------------

let sumOf = 0;

function sum(n){
  sumOf += n;
  if(n === 5){
    console.log(sumOf)
    return
  }
  sum(n+1);
}
sum(1)
