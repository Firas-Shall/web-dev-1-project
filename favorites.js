const activeUser = JSON.parse(localStorage.getItem("currentUser"))


const favBooks = document.getElementById("favorite-book-list");

function displayBooks(bookArray) {
    const container = document.getElementById("favorite-book-list");
    container.innerHTML = "";
    const updatedUser = JSON.parse(localStorage.getItem("currentUser"));
    const favs = updatedUser.favoriteBooks
    

    if(!favs || favs.length === 0) {
    favBooks.innerHTML = "<h2>You have no favorite books yet.</h2>";
    }else{



    favs.forEach(book => {
        
        container.innerHTML += `
            <div class="card" style="width: 18rem;">
                <img src=${book.cover} class="card-img-top">
                <div class="card-body">
                    <h5 class="card-title">${book.title}</h5>
                    <p class="card-text">${book.description}</p>
                    ${displayRating(book.rating)}
                    <button class="btn btn-primary card-btn" onclick="removeFavorites('${book.id}')">Remove from favorites</button>
                    <button class="btn btn-primary card-btn" id="rateBtn" onclick="location.href='rating.html?bookId=${book.id}'">Rate</button>
                </div>
            </div>
        `
    });
}
}

function displayRating(bookRating){
    let html = `<div class="rating">`
    for(let i = 0; i<bookRating; i++){
        html += `<span class="star">&#9733;</span>`
    }
    html += `</div>`
    return html
}

window.onload = () => {
    displayBooks(books);
}

function removeFavorites(bookId) {
    const updUs = JSON.parse(localStorage.getItem('currentUser'));
    const users = JSON.parse(localStorage.getItem('users'));
    updUs.favoriteBooks = updUs.favoriteBooks.filter(book => book.id !== bookId);
    const bookInBooks = books.find(bk => bk.id === bookId);
    bookInBooks.rating = 0

    users[users.findIndex(user => user.username === updUs.username)] = updUs;
    localStorage.setItem('currentUser', JSON.stringify(updUs));
    localStorage.setItem('users', JSON.stringify(users));
    displayBooks(books);
}