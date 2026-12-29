
document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("visitor-form");
    const feedback = document.getElementById("form-feedback");

    if (!form || !feedback) return;

    // Purpose: Validate visitor information.
    // Trigger: User submits the form.
    // Outcome: Display errors or a success message.
    // Accessibility: Announce feedback and focus invalid fields.
    form.addEventListener("submit", function (event) {

        // Prevent the browser from submitting or refreshing.
        event.preventDefault();

        const fields = form.querySelectorAll(
            "input[required], textarea[required]"
        );

        let isValid = true;
        let firstInvalid = null;

        // Loop checks every required field.
        // It stops after the last field.
        // Empty values and invalid emails are rejected.
        fields.forEach(function (field) {

            const value = field.value.trim();

            const invalid =
                value === "" ||
                (field.type === "email" &&
                 !field.validity.valid);

            if (invalid) {
                isValid = false;
                field.setAttribute("aria-invalid", "true");
                field.style.borderColor = "red";

                if (!firstInvalid) {
                    firstInvalid = field;
                }
            } else {
                field.setAttribute("aria-invalid", "false");
                field.style.borderColor = "";
            }
        });

        // Selection determines the feedback.
        if (isValid) {
            feedback.textContent =
                "Thank you! Your message was validated successfully.";
            feedback.style.color = "green";
            form.reset();

            fields.forEach(function (field) {
                field.removeAttribute("aria-invalid");
                field.style.borderColor = "";
            });
        } else {
            feedback.textContent =
                "Please complete all fields with a valid email.";
            feedback.style.color = "red";
            firstInvalid.focus();
        }
    });
});
