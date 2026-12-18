 

 const faqAnswer = document.querySelectorAll(".faq-answer");

 const faqQuestion = document.querySelectorAll(".faq-question");


 faqAnswer[0].style.display = "block";


 faqQuestion.forEach(function (question) {
    question.addEventListener("click", function () {
         const currentAnswer = question.parentElement.querySelector(".faq-answer");
const currentIcon = question.querySelector("img");
         
        faqAnswer.forEach(function (answer) {
            if (answer !== currentAnswer) {
         answer.style.display = "none";
         answer.parentElement.querySelector("img").src = "images/icon-plus.svg";

            }
    });

        if (currentAnswer.style.display === "none") {
            currentAnswer.style.display = "block";
            currentIcon.src = "images/icon-minus.svg";
        } else {
            currentAnswer.style.display = "none";
            currentIcon.src = "images/icon-plus.svg";

        }
    });

    
 });