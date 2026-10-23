// ----------- Bubble Sorting --------------

// let arr = [5,3,8,1];

// for(let i = 0; i<arr.length ; i++){
//   for(let j = 0; j < arr.length - i - 1; j++){
//     if(arr[j] > arr[j +1]){
//       [arr[j], arr[j+1]] = [arr[j+1], arr[j]];
//     }
//   }
// }

// console.log(arr)


// ----------- Selection Sorting --------------

// let arr = [64, 25, 12, 22, 11];

for (let i = 0; i < arr.length - 1; i++) {
  let minIndex = i;

  for (let j = i + 1; j < arr.length; j++) {
    if (arr[j] < arr[minIndex]) {
      minIndex = j;
    }
  }

  let temp = arr[i];
  arr[i] = arr[minIndex];
  arr[minIndex] = temp;
}

console.log(arr);

// [11, 12, 22, 25, 64]



// ----------- Insertion Sorting --------------

// let arr = [5, 3, 4, 1, 2];

// for (let i = 1; i < arr.length; i++) {
//   let key = arr[i];
//   let j = i - 1;

//   while (j >= 0 && arr[j] > key) {
//     arr[j + 1] = arr[j];
//     j--;
//   }
//   arr[j + 1] = key;
// }

// console.log(arr);

// [1, 2, 3, 4, 5]





// ----------- Merge Sorting --------------


function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  }

  let mid = Math.floor(arr.length / 2);
  let left = mergeSort(arr.slice(0, mid));
  let right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  let result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(
    left.slice(i),
    right.slice(j)
  );
}
console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));

// [3, 9, 10, 27, 38, 43, 82]

