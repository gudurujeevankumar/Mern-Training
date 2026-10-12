// Find the sum of every consecutive window of size K let arr = [2, 4, 6, 8, 10]; let k = 3; out: 12, 18, 24

// function sum_of_k_element(arr,k){

//   let sum = 0;
//   for(let i=0;i<k;i++){
//     sum += arr[i];
//   }
//   console.log(sum);

//   for(let i=k; i < arr.length;i++){
//     sum = sum + arr[i] - arr[i-k];
//     console.log(sum);
//   }
// }
// sum_of_k_element([2, 4, 6, 8, 10],3)





// Find the maximum sum of K consecutive elements let arr = [2, 1, 5, 1, 3, 2];
// let k = 3; out: 9 The maximum sum comes from [5, 1, 3].


// function maxSum(arr,k){
//   let subArr = [];
//   let sum = 0;
//   let large = 0;

//   for(let i = 0; i < k; i++){
//     sum += arr[i];
//     if(sum > large){
//       large = sum;
//     }
//   }

//   for(let i = k; i < arr.length; i++){
//     sum = sum + arr[i] - arr[i-k];
//     if(sum > large){
//       large = sum;
//     }
//   }
//   console.log(large,subArr);
// }

// maxSum([2, 1, 5, 1, 3, 2],3)
// maxSum([2,4,6,8,10],3)




// Find the minimum sum of K consecutive elements let arr = [4, 2, 1, 7, 3, 2];
// let k = 3; out: 7 The minimum sum comes from [4, 2, 1].

function minSum(arr, k) {
  let subArr = [];
  let sum = 0;
  let small = Infinity;

  for (let i = 0; i < k; i++) {
    sum += arr[i];
  }
  small = sum;

  for (let i = k; i < arr.length; i++) {
    sum = sum + arr[i] - arr[i - k];
    if (sum < small) {
      small = sum;
    }
  }
  console.log(small);
}

minSum([2, 1, 5, 1, 3, 2], 3)
minSum([2, 4, 6, 8, 10], 3)
