//==================================================
// ARRAY PROGRAMMING QUESTIONS — FRESHER LEVEL
//              🟢 EASY LEVEL
//==================================================

// 1. Find the Largest Element
// Given an integer array, find the largest element without using built-in sorting methods.

//   Example:

// Input: { 10, 25, 7, 45, 18 } Output: 45

// function largestEle(arr){
//   large = 0;

//   for (let val of arr) {
//     if (val > large) {
//       large = val;
//     }
//   }
//   console.log(large);
// }
// let arr = [10, 25, 7, 45, 18]
// largestEle(arr);

// -- 2 ---------------- Smallest Element -----------------

// Find the smallest element in an integer array.

//   Example:

// Input: { 12, 5, 18, 3, 9 } Output: 3

// function smallestEle(arr){
//   large = arr[0];

//   for (let val of arr) {
//     if (val < large) {
//       large = val;
//     }
//   }
//   console.log(large);
// }
// let arr = [10, 25, 7, 45, 18]
// smallestEle(arr);


// -- 03 ---------------------Calculate Sum and Average------------------------

// Find the sum and average of all elements in an array.

//   Example:

// Input: { 10, 20, 30, 40, 50 }

// Sum: 150 Average: 30.0


// function sumAverage(arr){
//   let sum = 0, count = 0;

//   for(let val of arr){
//     sum += val;
//     count++
//   }
//   console.log(`Sum of array elements is : ${sum} and Average is : ${sum/count}`);
// }
// let arr = [10, 20, 30, 40, 50]
// sumAverage(arr);


// -- 04 ---------------------Count Even and Odd Numbers------------------------

// Count how many even and odd numbers are present in an array.

//   Example:

// Input: { 10, 15, 22, 7, 8, 13 }

// Even: 3 Odd: 3

// function countOfEvenOdd(arr){
//   let oddCount= 0, evenCount = 0;
//   for(let val of arr){
//     if(val % 2 ==0){
//       evenCount ++;
//     }
//     else{
//       oddCount ++;
//     }
//   }
//   console.log(`Even: ${evenCount} Odd: ${oddCount}`)
// }
// let arr = [10, 15, 22, 7, 8, 13]
// countOfEvenOdd(arr)


// -- 05 --------------------- Search an Element ------------------------

// Given an array and a target value, check whether the target exists in the array.If it exists, print its index.

//   Example:

// Input: { 10, 20, 30, 40, 50 } Target: 30

// Output: Element found at index 2

// function searchArray(arr,value){
//   for(let i = 0; i < arr.length; i++){
//     if(arr[i] === value){
//       return `Element found at index ${i}`;
//     }
//     else "Element not found"
//   }
// }
// let arr = [10, 20, 30, 40, 50];
// console.log(searchArray(arr, 30));

// ============================================================
//                      🟡 MEDIUM LEVEL
// ============================================================

// -- 6. -------------------- Reverse an Array ---------------------------
// Reverse the elements of an array without creating another array.

//   Example:

// Input: { 10, 20, 30, 40, 50 } Output: { 50, 40, 30, 20, 10 }

// function revArray(arr){
//   let start = 0 , end = arr.length-1;

//   while(start < end){
//     [arr[end],arr[start]] = [arr[start],arr[end]]
//     start++
//     end--
//   }
//   return arr
// }

// console.log(revArray([10,50,9,7,20,15]));


// -- 7. -------------------- Find the Second Largest Element ---------------------------

// Find the second largest distinct element in an array without using sorting.

//   Example:

//     Input: { 10, 25, 7, 45, 25, 18} Output: 25

// function secondLarge(arr) {
//   let firstLarge = arr[0];
//   let secondLarge = -Infinity;

//   for(let i=1; i< arr.length-1; i++){
//     if(arr[i] > firstLarge){
//       secondLarge = firstLarge;
//       firstLarge = arr[i];
//     }
//     else if(arr[i] > secondLarge && arr[i] < firstLarge){
//       secondLarge = arr[i];
//     }
//   }

//   console.log(secondLarge);
// }

// secondLarge([10, 25, 7, 45, 25, 18]);


// -- 8. -------------------- Count Frequency of Each Element ---------------------------

// Find how many times each element occurs in an array.

//   Example:

// Input: { 10, 20, 10, 30, 20, 10 }

// Output: 10 → 3 20 → 2 30 → 1


// function eleFreq(arr){
//   let freq = {};
//   for(let i = 0; i < arr.length-1; i++){
//     freq[arr[i]] = (freq[arr[i]] || 0) + 1;
//   }
//   console.log(freq);
// }

// eleFreq([10, 20, 10, 30, 20, 10])


// -- 9. -------------------- Print Duplicate Elements ---------------------------

// Find and print all duplicate elements in an array.

//   Example:

// Input: { 10, 20, 30, 20, 40, 10, 50 }

// Output: 10 20

function duplicates(arr){
  let freq = {}, dup = [];
  for(let i = 0; i < arr.length ; i++){
    if(!freq[arr[i]]){
      freq[arr[i]] =  1
    }
    else{
      dup.push(arr[i]);
    }
  }
  console.log(dup);
}
duplicates([10, 20, 30, 20, 40, 10, 50]);
