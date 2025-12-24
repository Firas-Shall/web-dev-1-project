const activeUser = JSON.parse(localStorage.getItem('currentUser'))
if(activeUser){
    open('home.html', '_self')
}



const userInput = document.getElementById('username')
const passInput = document.getElementById('password')
const loginBtn = document.getElementById('login-btn')
const loginMessage = document.getElementById('login-message')
loginBtn.addEventListener('click', () =>{
    const username = userInput.value
    const password = passInput.value
    let indexedUser = users.findIndex(user => user.username === username && user.password === password)
    if(indexedUser !== -1){
        loginMessage.style.color = 'green'
        loginMessage.textContent = 'Login successful! Redirecting...'
        setTimeout(() => {
            open('home.html', '_self')
        }, 800)
        localStorage.setItem('currentUser', JSON.stringify(users[indexedUser]))

    }else{
        loginMessage.style.color = 'red'
        loginMessage.textContent = 'Invalid username or password.'
    }

})












