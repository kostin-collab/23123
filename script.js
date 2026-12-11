const navButtons = document.querySelectorAll(".nav-button");
const pages = document.querySelectorAll(".page");

function showPage(pageId) {


    pages.forEach(function(page) {
        page.hidden = true;
    });


    document.getElementById(pageId).hidden = false;


    navButtons.forEach(function(button) {
        button.classList.remove("active");
    });


    const activeButton = document.querySelector(
        '.nav-button[data-page="' + pageId + '"]'
    );

    if (activeButton) {
        activeButton.classList.add("active");
    }

    
}


navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const pageId = button.dataset.page;

        showPage(pageId);

    });

});



const goButton = document.querySelector("[data-go]");

goButton.addEventListener("click", function() {

    showPage(goButton.dataset.go);

});



const answerButtons = document.querySelectorAll(".answer");
const quizResult = document.getElementById("quiz-result");

answerButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.dataset.correct === "true") {

            quizResult.textContent = "Правильно! Это антенна.";

        } else {

            quizResult.textContent = "Неверно. Попробуй ещё раз.";

        }

    });

});


const form = document.getElementById("feedback-form");
const formResult = document.getElementById("form-result");

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const topic = document.getElementById("topic").value;
    const message = document.getElementById("message").value;

    const feedback = {
        name: name,
        email: email,
        topic: topic,
        message: message
    };

    localStorage.setItem("feedback", JSON.stringify(feedback));

    formResult.textContent = "Спасибо! Ваше сообщение сохранено.";

    form.reset();

});

