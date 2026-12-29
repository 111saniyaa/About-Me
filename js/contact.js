// CST-120 Milestone 7
// Purpose: Validate the contact form before submission.

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (event) {

    if (!form.checkValidity()) {

        event.preventDefault();

        form.querySelector(":invalid").focus();
    }

    form.classList.add("was-validated");

});