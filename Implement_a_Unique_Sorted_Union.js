/*
uniteUniques function takes varied number of arrays as an arguement and returns an array of unique elements from those arrays
*/

function uniteUniques(arr1, arr2, ...arrs) {
  const uniques = new Set();

  for (const item of arr1) {
    uniques.add(item);
  }

  for (const item of arr2) {
    uniques.add(item);
  }

  for (const arr of arrs) {
    for (const item of arr) {
      uniques.add(item);
    }
  }

  return [...uniques];
}
