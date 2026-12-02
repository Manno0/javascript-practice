/*
In this lab I have implemented an algorizm that received an array of 2 numbers and returns the sum of all integers between those numbers
*/

function sumAll(arr){
  let min = Math.min(arr[0],arr[1])
  let max = Math.max(arr[0],arr[1])
  let sum = 0;
 
  for(let i=min; i<=max;i++ ){
      sum+=i
  }
  return sum
}

console.log(sumAll([1,3])) //6
console.log(sumAll([9,2])) //44
