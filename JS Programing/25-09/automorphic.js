function isAutomorphic(n){
  let sq = n ** 2;
  while(n > 0){
    let last = n % 10;
    let sqLast = sq % 10;
    if(last !== sqLast){
      return false
    }
    n = Math.floor(n / 10);
    sq = Math.floor(sq / 10);
  }
  return true;
}

console.log(isAutomorphic(5));
console.log(isAutomorphic(25));
console.log(isAutomorphic(7));
