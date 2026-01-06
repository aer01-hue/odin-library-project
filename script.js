const myLibrary = [];

// --- Book Object Definition ---

/**
 * Book Constructor Function
 * @param {string} author
 * @param {string} title
 * @param {number} pages
 * @param {boolean} read
 */
class Book {
    constructor(author, title, pages, read) {
        this.author = author;
        this.title = title;
        this.pages = pages;
        this.read = read;
        this.id = crypto.randomUUID();
    }
}

Book.prototype.toggleReadStatus = function() {
    this.read = !this.read;
};

// --- Core Array Management Functions ---

function addBookToLibrary(author, title, pages, read) {
    const newBook = new Book(author, title, pages, read);
    myLibrary.push(newBook);
    displayBooks();
}

function removeBook(bookId) {
    const bookIndex = myLibrary.findIndex(book => book.id === bookId);

    if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
    }
    displayBooks();
}

function changeReadStatus(bookId) {
    const bookToUpdate = myLibrary.find(book => book.id === bookId);

    if (bookToUpdate) {
        bookToUpdate.toggleReadStatus();
    }
    displayBooks();
}

// --- Display/Rendering Functions ---

function displayBooks() {
    const bookContainer = document.getElementById('book-container');
    
    while (bookContainer.firstChild) {
        bookContainer.removeChild(bookContainer.firstChild);
    }
    
    myLibrary.forEach(book => {
        // --- Card Structure ---
        const card = document.createElement('div');
        card.classList.add('book-card');

        // --- Title (h3) ---
        const title = document.createElement('h3');
        title.textContent = book.title;

        // --- Author (p) ---
        const author = document.createElement('p');
        author.textContent = `Author: ${book.author}`;

        // --- Pages (p) ---
        const pages = document.createElement('p');
        pages.textContent = `Pages: ${book.pages}`;

        // ---- Read Status (p) ---
        const readStatus = document.createElement('p');
        const readStatusText = book.read ? 'Read' : 'Not Read Yet';
        const readStatusClass = book.read ? 'read-true' : 'read-false';

        readStatus.classList.add('read-status', readStatusClass);
        readStatus.textContent = readStatusText;

        // --- Action Buttons Container ---
        const actionsDiv = document.createElement('div');
        actionsDiv.classList.add('card-actions');

        // --- Toggle Read Button ---
        const toggleBtn = document.createElement('button');
        toggleBtn.classList.add('toggle-read-btn');
        toggleBtn.textContent = 'Toggle Read Status';
        toggleBtn.setAttribute('data-id', book.id);

        // --- Remove Button ---
        const removeBtn = document.createElement('button');
        removeBtn.classList.add('remove-btn');
        removeBtn.textContent = 'Remove';
        removeBtn.setAttribute('data-id', book.id);

        // --- Action Buttons ---
        actionsDiv.appendChild(toggleBtn);
        actionsDiv.appendChild(removeBtn);

        // --- Card ---
        card.appendChild(title);
        card.appendChild(author);
        card.appendChild(pages);
        card.appendChild(readStatus);
        card.appendChild(actionsDiv);

        bookContainer.appendChild(card);
    });

    addCardEventListeners();
}

function addCardEventListeners() {
    document.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const bookId = e.target.getAttribute('data-id');
            removeBook(bookId);
        });
    });

    document.querySelectorAll('.toggle-read-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            const bookId = e.target.getAttribute('data-id');
            changeReadStatus(bookId);
        });
    });
}

// --- Form and Sidebar Logic ---

const newBookBtn = document.getElementById('new-book-btn');
const sidebar = document.getElementById('sidebar');
const closeSidebarBtn = document.getElementById('close-sidebar-btn');
const newBookForm = document.getElementById('new-book-form');

newBookBtn.addEventListener('click', () => {
    sidebar.classList.add('open');
});

closeSidebarBtn.addEventListener('click', () => {
    sidebar.classList.remove('open');
});

newBookForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value.trim();
    const author = document.getElementById('author').value.trim();
    const pages = document.getElementById('pages').value;
    const read = document.getElementById('read').checked;

    // Basic validation
    if (title && author && Number(pages) > 0) {
        addBookToLibrary(author, title, Number(pages), read);
        newBookForm.reset();
        sidebar.classList.remove('open');
    
    } else {
        alert('Please ensure Title, Author, and Page count are valid.');
    }
});

// --- Initialization ---

addBookToLibrary('J.R.R. Tolkien', 'The Hobbit', 310, true);
addBookToLibrary('Issac Asimov', 'Foundation', 244, true);
addBookToLibrary('Frank Herbert', 'Dune', 412, false);

displayBooks();