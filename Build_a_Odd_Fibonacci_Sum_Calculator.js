/*
SumFibs takes an integer as an arguement and returns sum of all Fibonacci numbers that are less or equal of that number
*/

function sumFibs(num){
  let fibs = [0,1]
  let sumOddFibs = 1
  let nextNum = 1

  while(nextNum <= num){
    fibs.push(nextNum)
    if((nextNum)%2==1){
      sumOddFibs += nextNum
    }
    const[a,b] = fibs.slice(-2)
    nextNum = a+b
    

  }
  return sumOddFibs

}

console.log(sumFibs(75025))
