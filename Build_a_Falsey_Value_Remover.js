/*
Build a function that takes an array as an arguement and returns a new array will falsey values removed
*/
function bouncer(arr){
  let newArr = []
  let falseyValues = [false, null, 0, "", NaN, undefined]
  for(let e of arr){
    if(falseyValues.includes(e)){
      continue;
    }
    newArr.push(e)
  }
  return newArr
}

console.log(bouncer([7, "ate", "", false, 9])) //[7,"ate",0]
