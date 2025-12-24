let users = JSON.parse(localStorage.getItem('users'))


if(users=== null || users.length === 0){
    users = [
    {username: 'admin', password: 'admin123', favoriteBooks: []},
    {username: 'user1', password: 'password1', favoriteBooks: []},
    {username: 'user2', password: 'password2', favoriteBooks: []},
    {username: 'user3', password: 'password3', favoriteBooks: []}
    ]
    localStorage.setItem('users', JSON.stringify(users));
}

