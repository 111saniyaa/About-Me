// Displays a message when the visitor clicks Say Hello.

const button = document.getElementById("welcome-btn");
const message = document.getElementById("welcome-result");

button.addEventListener("click", function () {
    message.textContent = "Hello! I'm glad our paths crossed.";
});
/* Standard HTML form */

