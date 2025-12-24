const activeUser = JSON.parse(localStorage.getItem('currentUser'))






const addBtn = document.getElementById('add-book');

const msg = document.getElementById('add-book-message');



const genres = [
    "Fantasy",
    "Science Fiction",
    "Mystery",
    "Historical Fiction",
    "Romance",
    "Science",
    "Biography",
    "Self-Help",
    "Drama",
    "Thriller",
    "Art",
    "Adventure",
    "Psychological Fiction",
    "Cyberpunk",
    "Philosophy",
    "Horror",
    "Comedy",
    "Poetry",
    "Children",
    "Young Adult",
    "Religion",
    "Travel",
    "Cooking",
    "Education",
    "Health"
]

const lowerGenres = genres.map(g => g.toLowerCase());


addBtn.addEventListener('click', ()=>{
    const bks = JSON.parse(localStorage.getItem('books'))
    const allIds = bks.map(bk => bk.id)
    let id
    do{
        id = "BK-" + Math.floor(Math.random() * 1000000)
    }while(allIds.includes(id))


    const title = document.getElementById('title').value;
    const author = document.getElementById('author').value;
    const genre = document.getElementById('genre').value.trim().toLowerCase();
    const year = document.getElementById('year').value;
    const cover = document.getElementById('cover-url').value;
    const description = document.getElementById('description').value;

    if(!lowerGenres.includes(genre)){
        msg.textContent = "Invalid genre. Please select a valid genre.";
        return
    }

    if(year<0 || year>2025){
        msg.textContent = "Invalid year. Please enter a valid year.";
        return
    }

    if (!(/^https?:\/\/.+/.test(cover))) {
        msg.textContent = "Invalid cover URL. Please enter a valid URL.";
        return
    }

    const newBook = {
        id,
        title,
        author,
        genre,
        year,
        cover,
        description
    }

    bks.push(newBook);
    localStorage.setItem('books', JSON.stringify(bks));
    msg.textContent = "Book added successfully!";
})