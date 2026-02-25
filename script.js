// Section Switching
function showSection(sectionId) {

    let sections = document.querySelectorAll(".content-section");

    sections.forEach(section => {
        section.classList.add("hidden");
    });

    document.getElementById(sectionId).classList.remove("hidden");
}


// To-Do Function
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = task;

    // Remove task when clicked
    li.onclick = function () {
        li.remove();
    };

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}


// Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let formMessage = document.getElementById("formMessage");

    if (name === "" || email === "" || message === "") {
        formMessage.style.color = "red";
        formMessage.textContent = "All fields are required!";
        return;
    }

    if (!email.includes("@")) {
        formMessage.style.color = "red";
        formMessage.textContent = "Enter valid email!";
        return;
    }

    formMessage.style.color = "green";
    formMessage.textContent = "Form submitted successfully!";
});