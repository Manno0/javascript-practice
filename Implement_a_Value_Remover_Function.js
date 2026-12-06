//This function takes an array, and any number of arguements representing the elements to remove from the array
//I have used filter method and rest parameters to implement this logic

function destroyer(arr, ...valsToRemove){
  let filtered = arr.filter(e => !valsToRemove.includes(e))
  return filtered

}

console.log(destroyer([1, 2, 3, 1, 2, 3], 2, 3)) //[1,1]
