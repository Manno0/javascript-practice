/*
This function takes a password length as an arguements, and generated a random password of that length, using the symbols provided.
*/

function generatePassword(len){
  let passwordString = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()"
  let password = ""
  for (let i=0; i<len; i++){
    let idx = Math.floor(Math.random()*passwordString.length)
    password+=passwordString[idx]
  }
  return password

}

let password = generatePassword(5)
console.log(`Generated password: ${password}`) // a^ff^
