/*
Build a Title Case Converter
In this lab you will create a function that converts a string to title case. Title case means that the first letter of each word is capitalized and the rest of the word is in lower case.

"Web Development Is Awesome" is an example of a title cased string.
*/

function titleCase(phrase){
  let titleCased = ""
  for(let i=0; i < phrase.length; i++){
    if (i == 0){
      let upper = phrase[i].toUpperCase()
      titleCased+=upper
    }else if(phrase[i] == " "){
      let upper = phrase[i+1].toUpperCase()
      titleCased+=phrase[i]
      titleCased+=upper
      i++;
    }else{
      titleCased+=phrase[i].toLowerCase()
    }
  }
  return titleCased
}
console.log("i lOve to code!") // I Love To Code!

