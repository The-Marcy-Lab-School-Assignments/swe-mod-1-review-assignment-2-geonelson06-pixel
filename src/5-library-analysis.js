const books = [
  { title: "The Fire Next Time", author: "James Baldwin", pages: 224, available: true, checkouts: 45 },
  { title: "Sister Outsider", author: "Audre Lorde", pages: 192, available: false, checkouts: 38 },
  { title: "The Autobiography of Malcolm X", author: "Malcolm X", pages: 466, available: true, checkouts: 52 },
  { title: "I Know Why the Caged Bird Sings", author: "Maya Angelou", pages: 289, available: true, checkouts: 67 },
  { title: "The Souls of Black Folk", author: "W.E.B. Du Bois", pages: 264, available: false, checkouts: 41 },
  { title: "Their Eyes Were Watching God", author: "Zora Neale Hurston", pages: 219, available: true, checkouts: 59 }
];

const availableBooks = books.filter(book => book.available);

const availableTitles = availableBooks.map(book => book.title);

const popularBookTitles = books
  .filter(book => book.checkouts > 50)
  .map(book => book.title);

const totalCheckouts = books.reduce((total, book) => {
  return total + book.checkouts;
}, 0);

const mostCheckouts = books.reduce((max, book) => {
  return book.checkouts > max ? book.checkouts : max;
}, 0);