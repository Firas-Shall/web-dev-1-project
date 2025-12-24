const activeUser = JSON.parse(localStorage.getItem("currentUser"))









function searchBooks(query) {
    query = query.toLowerCase().trim();

    return books.filter(book =>
        book.title.toLowerCase().includes(query) ||
        book.author.toLowerCase().includes(query) ||
        book.genre.toLowerCase().includes(query)
    );
}

const searchInput = document.getElementById("search-input")
searchInput.addEventListener("input", () => {
    const query = searchInput.value;
    const results = searchBooks(query);
    displayBooks(results);
})

function displayBooks(bookArray) {
    const container = document.getElementById("book-list");
    container.innerHTML = "";

    const activeUser = JSON.parse(localStorage.getItem('currentUser'));

    bookArray.forEach(book => {
        const favorited = activeUser.favoriteBooks.some(b => b.id === book.id);
        const btnText = favorited ? "Remove from favorites" : "Add to favorites";
    
        container.innerHTML += `
            <div class="card" style="width: 18rem;">
                <img src=${book.cover} class="card-img-top">
                <div class="card-body">
                    <h5 class="card-title">${book.title}</h5>
                    <p class="card-text">${book.description}</p>
                    
                    <button class="btn btn-primary card-btn" onclick="addToFavorites('${book.id}')">${btnText}</button>
                    <button class="btn btn-primary card-btn" onclick="openGmail('${book.author.replaceAll(' ', '')}@outlook.com')">
                    Contact Author
                    </button>
                    
                </div>
            </div>
        `
    });
}




function openGmail(email) {
    const subject = encodeURIComponent('Hello');
    const body = encodeURIComponent('I want to contact you about your book.');
    const url = `https://mail.google.com/mail/?view=cm&to=${email}&su=${subject}&body=${body}`;
    window.open(url, '_blank'); // opens in a new tab
}

window.onload = () => {
    displayBooks(books);
}

document.getElementById("genreFilter").addEventListener("change", function () {
    const selected = this.value;

    if (selected === "") {
        displayBooks(books);
    } else {
        const filtered = books.filter(book => book.genre === selected);
        displayBooks(filtered);
    }
});





function addToFavorites(bookId) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const favBook = books.find(bk => bk.id === bookId);
    if(!currentUser.favoriteBooks.some(b => b.id ===bookId)) {
        currentUser.favoriteBooks.push(favBook);
    } else {
        currentUser.favoriteBooks = currentUser.favoriteBooks.filter(book=>book.id!==bookId);
        favBook.rating = 0
    }
    users[users.findIndex(user => user.username === currentUser.username)] = currentUser;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('users', JSON.stringify(users));

    const selectedGenre = document.getElementById("genreFilter").value;


    if (selectedGenre === "") {
        displayBooks(books);
    } else {
        const filtered = books.filter(book => book.genre === selectedGenre);
        displayBooks(filtered);
    }
}

document.getElementById("export-csv").addEventListener("click", function () {
    const books = JSON.parse(localStorage.getItem("books"));
    exportToCSV(books);
});

function exportToCSV(books) {
    let csv = "ID,Title,Author,Genre,Year,Cover,Description\n";

    books.forEach(book => {
        const row = [
            book.id,
            `"${book.title}"`,
            `"${book.author}"`,
            book.genre,
            book.year,
            book.cover,
            `"${book.description.replace(/"/g, '""')}"`
        ].join(",");

        csv += row + "\n";
    });

    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "books.csv";
    a.click();

    URL.revokeObjectURL(url);
}

