const textBox = document.querySelector("#text-input");


const characterCount = document.querySelector("#char-count");



function countChars(str){
  if(str.length<=50){
    return str.length
  } else{

  }
}

textBox.addEventListener("input", () => {
  if(textBox.value.length>50){
    textBox.value = textBox.value.slice(0,50);
  }
  const count = textBox.value.length
  characterCount.textContent = `Character Count: ${count}/50`
  characterCount.style.color = count === 50? "red" : "black";



});
