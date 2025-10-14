const myLibrary = [];

class Book {
  constructor(title, author, pages, status) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.status = status;
    this.id = crypto.randomUUID();
  }
}

function addBookToLibrary(title, author, pages, status) {
    const newBook = new Book(title, author, pages, status);
    myLibrary.push(newBook);
}

addBookToLibrary('The Hobbit', 'Tolkien', 295, false);
addBookToLibrary('1984', 'Orwell', 328, false);
addBookToLibrary('The Algebra of Wealth', 'Scott galloway', 300, true);

function displayBooks() {
  const container = document.getElementById('book-container');
  container.innerHTML = '';
    myLibrary.forEach(book => {
      const card = document.createElement('div');
      const titleElement = document.createElement('h3');
      const authorElement = document.createElement('p');
      const statusElement = document.createElement('p');
      const pagesElement = document.createElement('p');

      card.classList.add('book-card');
      titleElement.classList.add('book-title');
      if (book.status) {
        statusElement.classList.add('book-status-read');
      } else {
        statusElement.classList.add('book-status-unread');
      };
      authorElement.classList.add('book-author');
      pagesElement.classList.add('book-pages');

      titleElement.textContent = book.title;
      authorElement.textContent = `Author: ${book.author}`;
      pagesElement.textContent = `Pages: ${book.pages}`;
      statusElement.textContent = book.status ? 'Read' : 'Not read yet';
      card.appendChild(titleElement);
      card.appendChild(authorElement);
      card.appendChild(pagesElement);
      card.appendChild(statusElement);
      document.getElementById('book-container').appendChild(card);
    });
};

displayBooks();
addBookToLibrary('New Book', 'New Author', 100, true);
displayBooks();