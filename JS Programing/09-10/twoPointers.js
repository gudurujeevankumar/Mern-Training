// ====================================================
// TWO POINTER APROUCH
// ====================================================


// -- 01 --------------------------- DUPLICATE ELEMENTS IN AN ARRAY -------------------------

// write a js program to find duplicate element in an array

function duplicateEle(arr){

}
duplicateEle([1,2,3,1,2])

// -- 02 ---------------------------- TWO SUM -------------------------
// function twoSum(target, arr) {
//   let hash = {};

//   arr.forEach((ele) => {
//     let diff = target - ele;

//     if (hash[diff]) {
//       console.log(diff, ele);
//     }

//     hash[ele] = true;
//   });
// }

// twoSum(14, [1, 2, 4, 6, 13, 7]);

// -- 03 --------------------- Remove Duplicate ----------------------

// function removeDup(arr){
//   let res = [];
//   for(let val of arr){
//     if(!res.includes(val)){
//       res.push(val)
//     }
//   }
//   console.log(res);
// }
// removeDup([1,2,3,4,5,2,1]);

// ----------------------------Password Validation------------------------------------

function validatePass(pass){
  let asc = [];

  let obj = {
    upper:false,
    lower:false,
    digit:false,
    specialChar:false,
    size:false
  }

  if(pass.length > 7){
    obj.size= true;
  }

  for(let char of pass){
    asc.push(char.charCodeAt())
  }

  for (let code of asc) {
    if (code >= 65 && code <= 90) {
      obj.upper = true;
    }
    else if (code >= 97 && code <= 122) {
      obj.lower = true;
    }
    else if (code >= 48 && code <= 57) {
      obj.digit = true;
    }
    else {
      obj.specialChar = true;
    }
  }

  for (let key in obj) {
    if (obj[key] === false) {
      console.log(key);
    }
  }

}
validatePass('Jeaaaaaa');

