const ebooks = [
  new EBook(320, 'Мастер и Маргарита', false, true),
  new EBook(480, 'Преступление и наказание', false, false),
];

ebooks.forEach((book) => book.show());
