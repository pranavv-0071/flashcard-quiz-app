const flashcards = [
{ question: "What is HTML?", answer: "HTML is a markup language" },
{ question: "What is CSS?", answer: "CSS styles web pages" },
{ question: "What is JavaScript?", answer: "JavaScript makes web pages interactive" },
{ question: "What is DOM?", answer: "Document Object Model" }
];

let currentIndex = 0;
const card = document.querySelector(".card");
const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");

function showCard() {
questionEl.textContent = flashcards[currentIndex].question;
answerEl.textContent = flashcards[currentIndex].answer;
card.classList.remove("flip");
}

function flipCard() {
card.classList.toggle("flip");
}

function nextCard() {
currentIndex = (currentIndex + 1) % flashcards.length;
showCard();
}

showCard();