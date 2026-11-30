// Assignment: Reconstruct and assemble a fable from a sparse, shuffled, and
// incomplete array of `{ id, text }` fragments without mutating the original input:
// - compactFragments(shuffledFragments): returns a new array with sparse/undefined
//   slots removed, logging a `[COMPACTED]` message when any elements are removed.
// - sortFragments(arr): returns a shallow-copied array sorted in ascending order by `id`.
// - dedupeFragments(arr): removes duplicate `id` entries while preserving first-seen
//   fragments and logging `[DEDUPED]` when duplicates are encountered.
// - fillMissingFragments(arr): iterates from the first to the last `id` in `arr`,
//   inserting `{ id: i, text: "[...]" }` and logging `[FILLED]` for any missing `id`.
// - assembleStory(arr): joins each fragment's `text` with `\n` between lines (omitting
//   a trailing newline after the final fragment) and returns the full story string.


const shuffledFragments = [
  { id: 15, text: "and, after a time, passed the place where the Hare was sleeping." },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 11, text: "and to make the Tortoise feel very deeply how ridiculous it was for him to try a race with a Hare," },
  { id: 7, text: "but for the fun of the thing he agreed." },
  { id: 19, text: "The Hare now ran his swiftest," },
  ,
  { id: 1, text: "A Hare was making fun of the Tortoise one day for being so slow." },
  { id: 14, text: "The Tortoise meanwhile kept going slowly but steadily," },
  { id: 9, text: "marked the distance and started the runners off." },
  ,
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 17, text: "and when at last he did wake up," },
  { id: 2, text: '"Do you ever get anywhere?" he asked with a mocking laugh.' },
  { id: 12, text: "he lay down beside the course to take a nap" },
  ,
  { id: 8, text: "So the Fox, who had consented to act as judge," },
  { id: 20, text: "but he could not overtake the Tortoise in time." },
  { id: 5, text: "I'll run you a race and prove it.\"" },
  { id: 6, text: "The Hare was much amused at the idea of running a race with the Tortoise," },
  ,
  { id: 13, text: "until the Tortoise should catch up." },
  { id: 10, text: "The Hare was soon far out of sight," },
  { id: 12, text: "he lay down beside the course to take a nap" },
  { id: 18, text: "the Tortoise was near the goal." },
];

function compactFragments(shuffledFragments ){
  let cleaned = []
  let removedCount = 0
  for(let fragment of shuffledFragments){
    if(fragment != undefined){
      cleaned.push(fragment)
    } else(
      removedCount++
    )
  }
  if (removedCount > 0) {
    console.log (`[COMPACTED] Removed ${removedCount} undefined element(s).`);
  }

  return cleaned;
 

}

function sortFragments(arr){
  let arr2 = arr.slice()
  for(let i=0 ; i< arr2.length-1 ; i++){
    if(arr2[i].id>arr2[i+1].id){
      let arr3 = arr2[i]
      arr2[i] = arr2[i+1]
      arr2[i+1] = arr3
      i = -1
    }
  }
  return arr2
}

function dedupeFragments(arr){
  let ids = []
  // let dupesCount = 0
  let deduped = []
  for(let i=0 ; i< arr.length ; i++){
    if(ids.includes(arr[i].id)){
      console.log("[DEDUPED]")
    }else{
      deduped.push(arr[i])
      ids.push(arr[i].id)
    }  
  }
  // if (dupesCount > 0) {
  //   console.log (`[DEDUPED] Removed ${dupesCount} duped element(s).`);
  // }

  return deduped;
}
function fillMissingFragments(arr){
  let filledArr = []
  let first = arr[0].id
  let last = arr.at(-1).id
  let idExists
  for(let i = first; i <= last; i++){
    idExists = false
    for(let j=0; j < arr.length; j++){
      if(i == arr[j].id){
        idExists = true
        filledArr.push(arr[j])
        break;
      }
    }
    if (!idExists) {
      filledArr.push({ id: i, text: "[...]" });
      console.log("[FILLED]");
    }
  }
  return filledArr
  
}
function assembleStory(arr){
  let story = ""
  for(let i=0; i< arr.length; i++){
    story += arr[i].text +(i < arr.length -1 ?"\n" : "")  

  }
  return story

}

let compactedShuffledFragments = compactFragments(shuffledFragments)
let sortedFragments = sortFragments(compactedShuffledFragments)
let dedupedFragments = dedupeFragments(sortedFragments)
let filledFragments = fillMissingFragments(dedupedFragments )



console.log(assembleStory(filledFragments))
