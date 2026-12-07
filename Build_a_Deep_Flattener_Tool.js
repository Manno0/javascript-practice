//Version 1
//Using recursion - original solution
//this code flattened a nested array, regardless of the level of nesting

function steamrollArray(arr){
  let flattened = []
  function flatten(arr){
    for (let e of arr){
      if(Array.isArray(e)){
        flatten(e)
      } else{
        flattened.push(e)
        console.log(e)
      }
    }
  }
  flatten(arr)
  return flattened

}
console.log(steamrollArray([[["a"]], [["b"]]])) //[ 'a', 'b' ]
console.log(steamrollArray([1, [2], [3, [[4]]]])) //[ 1, 2, 3, 4 ]
console.log(steamrollArray([1, {}, [3, [[4]]]])) //[ 1, {}, 3, 4 ]

//Version 2
//Using higher order functions - current course materials

function steamrollArray(arr) {
  let flattened = [...arr]
  while (flattened.some((item) => Array.isArray(item))) {
    flattened = [].concat(...flattened)
  }

  return flattened;
}

console.log(steamrollArray([[1], [], [2, [3]]]));       // [1, 2, 3]
console.log(steamrollArray([1, { "foo": "bar" }, [2]])); // [1, { "foo": "bar" }, 2]
console.log(steamrollArray(["baz", [1, 2], {}]));        // ["baz", 1, 2, {}]
