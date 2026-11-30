// Builds a pyramid string of `rows` using `pattern`, formatting empty slots as
// leading spaces while trimming trailing spaces, and reversing row order when `!bool`.


function pyramid(pattern, rows, bool) {
  let pyramid = [];
  for (let i = 0; i < rows; i++) {
    let arr = new Array(2 * rows - 1);
    pyramid.push(arr);
  }

  let len = 2 * rows - 1;
  let idx = 0;
  for (let i = 0; i < pyramid.length; i++) {
    for (let j = idx; j < len; j++) {
      pyramid[i][j] = pattern;
    }
    idx += 1;
    len -= 1;
  }

  let result = "\n";
  let line = "";

  if (!bool) {
    for (let i = pyramid.length - 1; i >= 0; i--) {
      for (let j = 0; j < pyramid[i].length; j++) {
        line += pyramid[i][j] ?? " ";
      }
      result += line.trimEnd() + "\n";
      line = "";
    }
  } else {
    for (let i = 0; i < pyramid.length; i++) {
      for (let j = 0; j < pyramid[i].length; j++) {
        line += pyramid[i][j] ?? " ";
      }
      result += line.trimEnd() + "\n";
      line = "";
    }
  }

  return result;
}
console.log(pyramid("o", 4, false))
