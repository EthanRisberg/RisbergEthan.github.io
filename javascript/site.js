//localStorage.setItem("It's a secret to everybody.", "Blah Blah Blah");

const key = "It's a secret to everybody."
const span = document.querySelector('span')
const userInput = document.querySelector('#input')
const button = document.querySelector('button')

button.addEventListener('click', () =>{
    localStorage.setItem(key, userInput.value);
} )

const storedValue = localStorage.getItem(key) || 'Welcome'









