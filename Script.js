const quizData = [
{
    question: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Home Tool Markup Language",
        "Hyper Transfer Markup Language"
    ],
    answer: "Hyper Text Markup Language"
},
{
    question: "Which language is used for styling web pages?",
    options: ["HTML", "Python", "CSS", "Java"],
    answer: "CSS"
},
{
    question: "Which language is used for web page interactivity?",
    options: ["JavaScript", "C", "Java", "SQL"],
    answer: "JavaScript"
}
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

const question = document.getElementById("question");
const options = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const scoreDisplay = document.getElementById("score");

function loadQuestion() {
    question.textContent = quizData[currentQuestion].question;
    options.innerHTML = "";

    quizData[currentQuestion].opti