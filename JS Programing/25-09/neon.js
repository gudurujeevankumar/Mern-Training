// 9**2 = 81 --> 8 + 1 = 9

function isNeon(n){
  let sq = n ** 2;
  let sum = 0;

  while(sq > 0){
    let lDigit = sq % 10;
    sum += lDigit;
    sq = Math.floor(sq / 10);
  }
  if(sum == n){
    return true
  }
  else{
    return false
  }
}

console.log(isNeon(9));
console.log(isNeon(10));


