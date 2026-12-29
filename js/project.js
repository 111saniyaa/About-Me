// Select HTML elements.

const input = document.getElementById("new-project");
const button = document.getElementById("add-project");
const list = document.getElementById("dynamic-project-list");
const total = document.getElementById("project-count");
const feedback = document.getElementById("project-feedback");

// Count project ideas using a loop.

function countProjects() {
    let count = 0;

    for (let i = 0; i < list.children.length; i++) {
        count++;
    }

    total.textContent = "Total ideas: " + count;
}

// Add a project idea.

button.addEventListener("click", function () {

    if (input.value.trim() === "") {
        feedback.textContent = "Please enter an idea.";
        return;
    }

    let item = document.createElement("li");
    item.textContent = input.value + " ";

    let remove = document.createElement("button");
    remove.textContent = "Remove";

    // Remove an idea.

    remove.addEventListener("click", function () {
        item.remove();
        countProjects();
    });

    item.appendChild(remove);
    list.appendChild(item);

    input.value = "";
    feedback.textContent = "";

    countProjects();
});