/* Your JS here. */
console.log('Hello World!')
const toggle = document.getElementById('toggle-dark');

toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
});