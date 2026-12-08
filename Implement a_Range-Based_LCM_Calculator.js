//This function takes an array of 2 elements, makes an array or those numbers and all the integers between them, at firts calculates the greatest common divider
//uses formula lcm = a*b/ gcd(a,b) to calculate the least common multiple of those two numbers.
//I have used reducer function to find the lcm for all numbers.

function smallestCommons(nums){
  let max = Math.max(nums[0], nums[1])
  let min = Math.min(nums[0], nums[1])
  let arr = []
  for(let i=min;i<=max; i++){
    arr.push(i)
  }
  function lcm(minVal, maxVal){
    let multiplied = minVal * maxVal
    while(minVal !==0){
      let temp = minVal
      minVal = maxVal%minVal
      maxVal = temp
    }
    return multiplied/maxVal

  }
  let smallestCommonVal = arr.reduce((acc,num)=>lcm(acc, num))
  return smallestCommonVal
}

console.log(smallestCommons([1, 5]))
