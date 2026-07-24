const email = localStorage.getItem("email");
const password = localStorage.getItem("password");

const lemail = document.getElementById('lemail');
const lpassword = document.getElementById('lpassword');
const form = document.getElementById('login');
const showEl = document.getElementById('show-el');

console.log(email, password);


const logSubmit = document.getElementById('loginBtn');


logSubmit.addEventListener('click', function(event) {
    event.preventDefault();
    console.log(`Form submitted with Email: ${lemail.value}, Password: ${lpassword.value }`);

    if (lemail.value === email && lpassword.value === password) {
        alert("Login successful!");
        window.location.href = "welcome.html";
        showEl.textContent = "Login successful!";
        showEl.innerHTML = `
        <p style="color: green;">Login successful!</p> 
        `;

    }else {
        alert("Invalid email or password. Please try again.");
        showEl.innerHTML = `
        <p style="color: red;">Invalid email or password.</p> 
        `;
    }
});
