/*
In this lab I use filter method to filter our the books released before a certain year.
I have also implemented a logic to sort the books by release date in sortByYear function. I pass the callback function to sort method.

*/

const books = [
  {
    title: "Eat That Frog!",
    authorName: "Brian Tracy",
    releaseYear: 2001
  },
  {
    title: "Think and Grow Rich",
    authorName: "Napoleon Hill",
    releaseYear: 1937
  },
  {
    title: "The Third Door",
    authorName: "Alex Banayan",
    releaseYear: 2018
  }
];

function sortByYear(book1, book2){
  if(book1.releaseYear < book2.releaseYear){
    return -1
  } else if(book1.releaseYear > book2.releaseYear){
    return 1
  } else{
    return 0
  }
}

let filteredBooks= books.filter((book)=> book.releaseYear <= 2010)
filteredBooks.sort(sortByYear)
console.log(filteredBooks)
