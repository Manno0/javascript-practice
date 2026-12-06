/*
The diffArray function takes two arrays and uses .filter() to return a new array containing 
only the elements that appear in one array, but not both.*/

let arr1 = ["diamond", "stick", "apple"]
let arr2 = ["stick", "emerald", "bread"]

function diffArray(arr1, arr2){
  let filteredArray1 = arr1.filter((e) => !(arr2.includes(e)))
  let filteredArray2 = arr2.filter((e) => !(arr1.includes(e)))
  filteredArray1.push(...filteredArray2)

  return filteredArray1
}

console.log(diffArray(arr1,arr2)) // [ 'diamond', 'apple', 'emerald', 'bread' ]
