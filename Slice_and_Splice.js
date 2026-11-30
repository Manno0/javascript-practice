/*
mplement the Slice and Splice Algorithm
In this lab, you will need to create an algorithm to merge two arrays.

Objective: Fulfill the user stories below and get all the tests to pass to complete the lab.

User Stories:

Create a frankenSplice function that accepts two arrays and an index.
Copy each element of the first array into the second array, in order, beginning at the given index, and return the resulting array.
The input arrays should remain the same after the function runs
*/

function frankenSplice(arr1,arr2,idx){
  let arr3 = arr2.slice()
  arr3.splice(idx,0,...arr1)
  return arr3

}
console.log(frankenSplice([1, 2, 3], [4, 5], 1)) //[ 4, 1, 2, 3, 5 ]
