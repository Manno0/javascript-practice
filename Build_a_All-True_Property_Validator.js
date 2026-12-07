// Returns true if `pre` is truthy for all objects in `collection`; otherwise false.
function truthCheck(collection, pre) {
  if(collection.some((item)=>!Boolean(item[pre]))){
    pre = false

  } else(
    pre = true
  )

  return pre;
}

console.log(truthCheck([{name: "Quincy", role: "Founder", isBot: false}, 
{name: "Naomi", role: "", isBot: false}, {name: "Camperbot", role: "Bot", isBot: true}], "isBot")); //false


