const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password'); 
const form = document.getElementById('myForm');

const showEl = document.getElementById('show');
const uData = document.getElementById('udata');

console.log(`Username: ${username.value}, Email: ${email.value}, Password: ${password.value}`);

addEventListener('submit', function(event) {
    event.preventDefault();
    console.log(`Form submitted with Username: ${username.value}, Email: ${email.value}, Password: ${password.value }`);

    this.localStorage.setItem("username", username.value);
    this.localStorage.setItem("email", email.value);
    this.localStorage.setItem("password", password.value);

    // Clear the form
    form.reset();
    showEl.textContent = "Registration successful!";
    showEl.style.color = "green";
    // uData.textContent = `"Data stored in localStorage: Username: ${this.localStorage.getItem("username")}, Email: ${this.localStorage.getItem("email")}, Password: ${this.localStorage.getItem("password")}`;
    // uData.innerHTML = `
    // <h3>Data stored in localStorage:</h3>
    // <p>Username: ${this.localStorage.getItem("username")}</p>
    // <p>Email: ${this.localStorage.getItem("email")}</p>
    // <p>Password: ${this.localStorage.getItem("password")}</p>
    
    // `
});



