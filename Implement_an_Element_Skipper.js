/*
This function takes and arr and a test function as an arguement. It iterates over the elements of a function and skips skips elements in an array 
until it finds an acceptable one based on a specific test function.
*/

function dropElements(arr, func){
  for(const e of arr){
    if(func(e)){
      return arr.slice(arr.indexOf(e))
    }
  }
  return []

}

console.log(dropElements([1, 2, 3, 4], function(n) {return n >= 3;})) //[ 3, 4 ]
console.log(dropElements([0, 1, 0, 1], function(n) {return n === 1;})) //[1,0,1]
console.log(dropElements([1, 2, 3, 4], function(n) {return n > 5;})) //[]
