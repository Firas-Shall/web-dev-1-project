const activeUser = JSON.parse(localStorage.getItem('currentUser'))
if(activeUser){
    open('home.html', '_self')
}



const newUser = document.getElementById('newusername')
const newPass = document.getElementById('newpassword')
const signupBtn = document.getElementById('signup-btn')
const signupMessage = document.getElementById('signup-message')


signupBtn.addEventListener('click', () =>{
    const name = newUser.value.trim()
    const pass = newPass.value.trim()
    const allUsers = JSON.parse(localStorage.getItem('users'))
    
    let userExists = allUsers.some(user => user.username === name)  
    if(userExists){
        signupMessage.style.color = 'red'
        signupMessage.textContent = 'Username already taken. Please choose another one.'
    }else if(name.length<5||pass.length<8){
        signupMessage.style.color = 'red'
        signupMessage.textContent = 'Invalid username or password'
    }
    else{
        const newUsr = {username: name, password: pass, favoriteBooks: []}
        allUsers.push(newUsr)
        localStorage.setItem('users', JSON.stringify(allUsers))
        localStorage.setItem('currentUser', JSON.stringify(newUsr))
        signupMessage.style.color = 'green'
        signupMessage.textContent = 'Signup successful! Redirecting to home page...'
        window.open('home.html', '_self')
    }
})