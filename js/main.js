document.addEventListener("DOMContentLoaded", function () {

    // Initialize Bootstrap tooltips.
    // Tooltips support mouse hover and keyboard focus.

    const tooltipElements = document.querySelectorAll(
        '[data-bs-toggle="tooltip"]'
    );

    tooltipElements.forEach(function (element) {
        new bootstrap.Tooltip(element);
    });

});