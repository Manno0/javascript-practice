/**
 * A proofreading tool
 *
 * Assignment:
 * Implement four utility functions to analyze arrays of words/texts:
 * 1. `isPalindrome(word)` — checks whether a single word is a palindrome (case-insensitive).
 * 2. `findPalindromeBreaks(words)` — returns the indices of words that are not palindromes.
 * 3. `findRepeatedPhrases(words, phraseLength)` — returns all start indices (including first
 *    occurrences and overlapping sequences) where a consecutive phrase of `phraseLength` words
 *    appears more than once; returns [] if `phraseLength >= words.length` (or <= 0).
 * 4. `analyzeTexts(texts, phraseLength)` — runs phrase repetition and palindrome-break analysis
 *    on each word array in `texts`, returning `{ repeatedPhrases, palindromeBreaks }` objects
 *    (or [] when `texts` is empty).
 */

function isPalindrome(word){
  let len = word.length
  word = word.toLowerCase()
  for (let i = 0 ; i < Math.ceil(len/2); i++){
    if(word[i] != word[len-1-i]){
      return false
    }
  }
  return true
}
function findPalindromeBreaks(words){
  let notPalindromes = []
  for (let i =0 ; i < words.length ; i++){
    if(!isPalindrome(words[i])){
      notPalindromes.push(i)
    }
  }
  return notPalindromes

}
function findRepeatedPhrases(words, phraseLength) {
  const repeated = [];

  if (phraseLength <= 0 || phraseLength >= words.length) {
    return repeated;
  }

  const counts = {};
  const lastStartIndex = words.length - phraseLength;

  
  for (let i = 0; i <= lastStartIndex; i++) {
    const phrase = words.slice(i, i + phraseLength).join("\u0000");
    counts[phrase] = (counts[phrase] || 0) + 1;
  }

  
  for (let i = 0; i <= lastStartIndex; i++) {
    const phrase = words.slice(i, i + phraseLength).join("\u0000");
    if (counts[phrase] > 1) {
      repeated.push(i);
    }
  }

  return repeated;
}
function analyzeTexts(texts,phraseLength){
  if(texts.length == 0 || phraseLength <= 0){
    return []
  }
  let arr =[]
  
  for (const words of texts){
    let repeatedPhrases = findRepeatedPhrases(words, phraseLength)
    let palindromeBreaks = findPalindromeBreaks(words)
    arr.push({repeatedPhrases, palindromeBreaks})

  }
  return arr
  
}
