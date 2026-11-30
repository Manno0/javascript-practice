/*
Build a First Element Finder
You should have a function named findElement that accepts an array and a function as arguments.
The function should return the first item in the array that passes a truth test. This means that, calling the passed in function func, given an element x, the truth test is passed if func(x) is true.
If no element passes the test, the function should return undefined.

*/

function findElement(arr, func){
  for (let member of arr){
    if (func(member)){
      return member
    }
  }
  return undefined
}

console.log([1,2,3], num =) num%2 === 0)
