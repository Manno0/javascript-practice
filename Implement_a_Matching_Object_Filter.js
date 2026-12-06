// Filters an array of objects, returning a new array containing only
// the objects that match all key-value pairs in the source object.

function whatIsInAName(arr, source){
  let filtered = arr.filter((e) => {
    for(let key in source){
      
      if (!Object.hasOwn(e, key) || e[key] !== source[key]) {
        return false;
      }
    }
    return true;
  })
  return filtered
  
}


console.log(whatIsInAName([{ "apple": 1, "bat": 2 }, { "apple": 1 }, { "apple": 1, "bat": 2, "cookie": 2 }], { "apple": 1, "cookie": 2 })) //[ { apple: 1, bat: 2, cookie: 2 } ]
