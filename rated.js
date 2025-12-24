const activeUser = JSON.parse(localStorage.getItem('currentUser'))



const eachBook = document.getElementById('each-book')
const params = new URLSearchParams(window.location.search);
const bookId = params.get('bookId');
const fb = JSON.parse(localStorage.getItem('currentUser')).favoriteBooks
const thisbook = fb.find(bk => bk.id === bookId)


eachBook.innerHTML = `<div class="ratedbook"><img src="${thisbook.cover}"></div>
<div><h2>${thisbook.title}</h2>
<p>${thisbook.description}</p>
<label for="rate">Rate the book:</label>
 <input type="number"  
name="rate" 
id="rate"
 min="0" max="5"> 
<button id="submit-rating" class="allBtns" onclick="submitRating('${bookId}')">Submit Rating</button>
<h3 style="color: green;" id="rating-message"></h3>
</div>
`

function submitRating(id){
    const rate = document.getElementById('rate').value
    const ratingMessage = document.getElementById('rating-message')
    const fvb = activeUser.favoriteBooks
    const neededbook = fvb.find(bk => bk.id === id)
    const users = JSON.parse(localStorage.getItem('users'))
    if(rate < 0 || rate > 5 || isNaN(rate)){
        ratingMessage.textContent = "Invalid Rating"
        ratingMessage.style.color = 'red'}
        else{
            neededbook.rating = parseInt(rate)
            const userInUsers = users.find(user => user.username === activeUser.username)
            userInUsers.favoriteBooks.find(bk => bk.id === id).rating = parseInt(rate)
            localStorage.setItem('currentUser', JSON.stringify(activeUser));
            localStorage.setItem('users', JSON.stringify(users));``
            ratingMessage.textContent = "Thank you for rating!"
            window.open('favorites.html', '_self')}
    
}