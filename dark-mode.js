const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

if(localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    toggleBtn.textContent = '☀️ Toggle Light Mode';
}

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');

    if(body.classList.contains('dark-mode')) {
        toggleBtn.textContent = '☀️ Toggle Light Mode';
        localStorage.setItem('theme', 'dark');
    }else{
        toggleBtn.textContent = '🌙 Toggle Dark Mode';
        localStorage.setItem('theme', 'light');
    }
});