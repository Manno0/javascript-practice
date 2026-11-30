/* Assignment: Build a grade-evaluation utility using four helper functions:
- getAverage(scores): sums all numeric scores in `scores` and returns their arithmetic mean.
- getGrade(score): maps a numeric score to a letter grade ("A+" for 100, "A" for 90-99,
  "B" for 80-89, "C" for 70-79, "D" for 60-69, and "F" otherwise).
- hasPassingGrade(score): converts `score` via `getGrade` and returns true if the grade is
  passing ("A+", "A", "B", "C", or "D"), or false for "F".
- studentMsg(scores, myScore): computes the class average, determines the student's grade and
  pass/fail status for `myScore`, and returns a formatted summary message indicating whether
  the student passed or failed the course.*/

function getAverage(scores){
  let total = 0
  for(let e of scores){
    total+= e
  }
  let average = total / scores.length
  
  return average
}

function getGrade(score){
  
  let grade = ""
  switch(true){
    case score === 100:
      grade = "A+"
      break
    case score >= 90:
      grade = "A"
      break
    case score >= 80:
      grade = "B"
      break
    case score >= 70:
      grade = "C"
      break
    case score >= 60:
      grade = "D"
      break
    default:
      grade = "F"
  }
  return grade
}

function hasPassingGrade(score){
  let grade = getGrade(score)
  let grades = ["A+", "A", "B", "C", "D"]
  return grades.includes(grade)
}
function studentMsg(scores, myScore){
  let average = getAverage(scores)
  let grade = getGrade(myScore)
  let hasPassed = hasPassingGrade(myScore)
  if(hasPassed){
    return `Class average: ${average}. Your grade: ${grade}. You passed the course.`
  } else {
    return `Class average: ${average}. Your grade: ${grade}. You failed the course.`
  }
  

}

console.log(studentMsg([92, 88, 12, 77, 57, 100, 67, 38, 97, 89], 37))
