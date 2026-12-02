/*
This function takes in sna strands and pairs it with with the matchin strand, just like in a DNA molecule.

*/

function pairElement(strs) {
  const dna = [];
  for (const str of strs) {
    switch (true) {
      case str === "A":
        dna.push(["A", "T"]);
        break;
      case str === "T":
        dna.push(["T", "A"]);
        break;
      case str === "C":
        dna.push(["C", "G"]);
        break;
      case str === "G":
        dna.push(["G", "C"]);
        break;
    }
  }

  return dna;
}

console.log(pairElement("ATCGA")) 
  // [ [ 'A', 'T' ],
  // [ 'T', 'A' ],
  // [ 'C', 'G' ],
  // [ 'G', 'C' ],
  // [ 'A', 'T' ] ]
