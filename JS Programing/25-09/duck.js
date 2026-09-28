function isDuck(n){
  while(n > 0){
    let lDigit = n % 10;
    if(lDigit === 0){
      return true;
    }
    n = Math.floor(n / 10);
  }
  return false;
}

console.log(isDuck(101));
console.log(isDuck(123));
console.log(isDuck(12));


