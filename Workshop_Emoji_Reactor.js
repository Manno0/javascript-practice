/*
 * In this workshop, I defined a function called updateCount that accepts a button
 * DOM element as an argument and increments its displayed click counter up to a maximum of 10.
 *
 * Next, I selected all emoji buttons using document.querySelectorAll() (which returns a NodeList),
 * iterated over them with .forEach(), and attached a "click" event listener to each button
 * that invokes updateCount().
 */

function updateCount(btn) {
  const countEl = btn.querySelector(".count");
  let currCount = +countEl.textContent.split("/")[0];
  
  if (currCount === 10) return;
  
  currCount++;
  countEl.textContent = `${currCount}/10`;
}

const btns = document.querySelectorAll(".emoji-btn");
btns.forEach((btn) => btn.addEventListener("click", () => updateCount(btn)));
