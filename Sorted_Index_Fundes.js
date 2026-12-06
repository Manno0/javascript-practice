//This function takes array of numbers and a number as arguements, first sorts the arr and adds the number in the correct place, so the ascending order is maintained

function getIndexToIns(arr, num){
  arr.sort((a,b)=> a-b) //sorts in an asceding order
  console.log(arr)
  let idx = arr.findIndex((e) => e >= num) // finds the index of an element in arr that is more or equal to num
  if(idx === -1){
    idx = arr.length // if all elements are less than the num, the num is added as the last element
  }
  return idx

}

console.log(getIndexToIns([20, 3, 5], 19))
console.log(getIndexToIns([3, 10, 5], 11))
