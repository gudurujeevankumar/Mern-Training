function revString(str){
  let rev = [];
  let space = 0;

  for(let i = 0; i < str.length; i++){
    let char = str[i];
    if(char == " "){
      space = i;
    }
    else{
      rev.unshift(char);
    }
  }
  rev.splice(space,0," ");
  let revString = rev.join("");
  console.log(revString);

}

// revString('abc d');



function reverseStr(str){
  let chars = str.split("");
  let left = 0;
  let right = str.length-1;

  while(left < right){
    if(chars[left] === " "){
      left++
    }
    else if(chars[right] === " "){
      right --
    }
    else{
      [chars[left],chars[right]] = [chars[right],chars[left]];
      left ++
      right --
    }
  }
  console.log(chars.join(""));
}

reverseStr('dc ba');
