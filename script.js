const data = [
  {
    id: 1,
    title: "The Lord of the Rings",
    publicationDate: "1954-07-29",
    author: "J. R. R. Tolkien",
    genres: [
      "fantasy",
      "high-fantasy",
      "adventure",
      "fiction",
      "novels",
      "literature",
    ],
    hasMovieAdaptation: true,
    pages: 1216,
    translations: {
      spanish: "El señor de los anillos",
      chinese: "魔戒",
      french: "Le Seigneur des anneaux",
    },
    reviews: {
      goodreads: {
        rating: 4.52,
        ratingsCount: 630994,
        reviewsCount: 13417,
      },
      librarything: {
        rating: 4.53,
        ratingsCount: 47166,
        reviewsCount: 452,
      },
    },
  },
  {
    id: 2,
    title: "The Cyberiad",
    publicationDate: "1965-01-01",
    author: "Stanislaw Lem",
    genres: [
      "science fiction",
      "humor",
      "speculative fiction",
      "short stories",
      "fantasy",
    ],
    hasMovieAdaptation: false,
    pages: 295,
    translations: {},
    reviews: {
      goodreads: {
        rating: 4.16,
        ratingsCount: 11663,
        reviewsCount: 812,
      },
      librarything: {
        rating: 4.13,
        ratingsCount: 2434,
        reviewsCount: 0,
      },
    },
  },
  {
    id: 3,
    title: "Dune",
    publicationDate: "1965-01-01",
    author: "Frank Herbert",
    genres: ["science fiction", "novel", "adventure"],
    hasMovieAdaptation: true,
    pages: 658,
    translations: {
      spanish: "",
    },
    reviews: {
      goodreads: {
        rating: 4.25,
        ratingsCount: 1142893,
        reviewsCount: 49701,
      },
    },
  },
  {
    id: 4,
    title: "Harry Potter and the Philosopher's Stone",
    publicationDate: "1997-06-26",
    author: "J. K. Rowling",
    genres: ["fantasy", "adventure"],
    hasMovieAdaptation: true,
    pages: 223,
    translations: {
      spanish: "Harry Potter y la piedra filosofal",
      korean: "해리 포터와 마법사의 돌",
      bengali: "হ্যারি পটার এন্ড দ্য ফিলোসফার্স স্টোন",
      portuguese: "Harry Potter e a Pedra Filosofal",
    },
    reviews: {
      goodreads: {
        rating: 4.47,
        ratingsCount: 8910059,
        reviewsCount: 140625,
      },
      librarything: {
        rating: 4.29,
        ratingsCount: 120941,
        reviewsCount: 1960,
      },
    },
  },
  {
    id: 5,
    title: "A Game of Thrones",
    publicationDate: "1996-08-01",
    author: "George R. R. Martin",
    genres: ["fantasy", "high-fantasy", "novel", "fantasy fiction"],
    hasMovieAdaptation: true,
    pages: 835,
    translations: {
      korean: "왕좌의 게임",
      polish: "Gra o tron",
      portuguese: "A Guerra dos Tronos",
      spanish: "Juego de tronos",
    },
    reviews: {
      goodreads: {
        rating: 4.44,
        ratingsCount: 2295233,
        reviewsCount: 59058,
      },
      librarything: {
        rating: 4.36,
        ratingsCount: 38358,
        reviewsCount: 1095,
      },
    },
  },
];

function getBooks() {
  return data;
}

function getBook(id) {
  return data.find((d) => d.id === id);
}

const book = getBook(2);

console.log(book);

//Now study destructing, rest and spread operation ,
// liternal

const {
  title,
  publicationDate,
  author,
  genres,
  pages,
  translations,
  hasMovieAdaptation,
} = book;

console.log(title, genres);

// add values in the genere

const newgenres = [...genres, "Action"];
console.log(newgenres);

const booklist =
  pages > 1000 ? `book has Pages more than 100` : `less than 1000`;
console.log(booklist);

const name1 = data
  .filter((book) => book.pages === 835)
  .map((book) => book.title);
console.log(` Books : ${name1}`);

function getdate(str) {
  return str.split("-")[0];
}

console.log(getdate(publicationDate));
console.log(hasMovieAdaptation && "Has adoptation");

function reviewCounts(book) {
  const getReviews = book.reviews?.goodreads?.reviewsCount ?? 0;
  const librarycount = book.reviews?.librarything?.reviewsCount ?? 0;

  return getReviews + librarycount;
}
const title_author = data.map((book) => {
  return {
    title: book.title,
    author: book.author,
  };
});

const title_author2 = data.map((book) => ({
  title: book.title,
  author: book.author,
  reviewCounts: reviewCounts(book),
}));

console.log(title_author);
console.log(title_author2);
// Filter function displaying all books having more than 500 and hasMovieadaption
const adv = data
  .filter((book) => book.pages > 500)
  .filter((book) => book.hasMovieAdaptation);
console.log(adv);

const advbook = data
  .filter((book) => book.genres.includes("adventure"))
  .map((book) => book.title);
console.log(advbook);
//Reduce Function

// this work on sum=0, sum=sum+a;

const pagesCount = data.reduce((count, book) => count + book.pages, 0);
console.log(`Pages in All books are  ${pagesCount}`);

// Sort method

const x = [1, 7, 4, 5, 10, 2];

const sortarr = x.sort((a, b) => a - b);
console.log(sortarr);
console.log(x);

// arr.sort() is not muted it change also the original array
//First take the copy of the array
// arr.slice().sort()
const sortedbypages = data.slice().sort((a, b) => b.pages - a.pages);

console.log(sortedbypages);

// Many operation need to be mutuable
// How to add ,delete and update elements in Array
// 1) Add bOOK IN THE ARRAY

const newBook = {
  id: 6,
  title: "Harry Potter and the Chamber of Secrets",
  author: "J.K.Rowling",
};
//MAKE USE OF SPREAD OPERATOR
const addBook = [...data, newBook];
console.log(addBook);

// DELETE THE BOOK

function delBook(id) {
  return data.filter((book) => book.id !== id);
}

console.log(delBook(1));
//3 TO UPDATE THE BOOK
//FOR THAT WE MAKE USE OF TERNARY OPERATOR
//THIS WILL DISPLAY THE EMPTY UPDATED ARRAY OBJECT WITH ID=1
//const updateBook = data.map((book) => (book.id === 1 ? {} : data));
const updateBook = addBook.map((book) =>
  book.id === 6 ? { ...addBook, pages: 500 } : addBook
);
console.log("**************");
console.log(updateBook);
