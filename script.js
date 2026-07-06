let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const question = document.getElementById("question");
const options = document.getElementById("options");
const questionCount = document.getElementById("question-count");
const scoreText = document.getElementById("score");
const nextBtn = document.getElementById("next-btn");
const previousBtn = document.getElementById("previous-btn");
const restartBtn = document.getElementById("restart-btn");
const message = document.querySelector(".message");


const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyper Transfer Markup Language",
            "None",
        ],
        answer: "Hyper Text Markup Language",
    },
    {
        question: "Which CSS property changes the background color?",
        options: ["color", "background-color", "font-color", "border-color"],
        answer: "background-color",
    },
    {
        question: "Which CSS property changes text color?",
        options: ["font-color", "text-color", "color", "background-color"],
        answer: "color",
    },
    {
        question: "Which CSS property enables Flexbox?",
        options: ["display: block", "display: flex", "display: grid", "display: inline"],
        answer: "display: flex",
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["if", "let", "switch", "for"],
        answer: "let",
    },
    {
        question: "Which method adds an item to the end of an array?",
        options: ["push()", "pop()", "shift()", "slice()"],
        answer: "push()",
    },
    {
        question: "Which function prints something in the console?",
        options: ["console.log()", "alert()", "prompt()", "document.write()"],
        answer: "console.log()",
    },
    {
        question: "Which keyword is used to create a function?",
        options: ["create", "method", "function", "define"],
        answer: "function",
    },
    {
        question: "Which event occurs when a button is clicked?",
        options: ["onclick", "onhover", "onscroll", "onchange"],
        answer: "onclick",
    },
    {
        question: "Which company developed JavaScript?",
        options: ["Microsoft", "Netscape", "Google", "Apple"],
        answer: "Netscape",
    },
];

// LOAD QUESTION
function loadQuestion() {
    const q = quizData[currentQuestion]; // Get the current question object

    question.innerText = q.question; //Convert object question text into HTML element
    questionCount.innerText = `Question ${currentQuestion + 1} of ${quizData.length}`; //Increase questionCounter according to the questions.
    scoreText.innerText = `Score: ${score}`; // Changes score dynamically

    options.innerHTML = ""; // Clear previous options
    selectedAnswer = null; // Reset selected answer

    // Loop through all options of current question
    q.options.forEach((option) => {
        const btn = document.createElement("button");
        btn.classList.add("option-btn"); // Add CSS class to button
        btn.innerText = option; // Add text to button

        btn.onclick = function () {
            selectedAnswer = option;

            // reset borders
            document.querySelectorAll(".option-btn").forEach((b) => {
                b.style.border = "2px solid #ccc";
            });

            // highlight selected
            btn.style.border = "2px solid #a5b4fc";
        };

        options.appendChild(btn); // Display button in options area
    });
}

// NEXT BUTTON 
nextBtn.onclick = function () {

    // Check if selected answer is correct
    if (selectedAnswer === quizData[currentQuestion].answer) {
        score++;
    } // Increase score by 1

    // If more questions are left
    if (currentQuestion < quizData.length - 1) {
        currentQuestion++; // Move to next question
        loadQuestion();  // Show next question
    } else {
        showResult();    // Show final result after last question
    }
};

// PREVIOUS BUTTON
previousBtn.onclick = function () {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
};

// RESULT SCREEN
function showResult() {
    question.innerText = "Quiz Finished 🎉";

    if (score >= 8) {
        message.innerText = "🎉 Excellent! You really know your stuff!";
    } else if (score >= 5) {
        message.innerText = "👍 Good job! Keep practicing to improve.";
    } else {
        message.innerText = "📚 Don't worry! Practice more and try again.";
    }

    options.innerHTML = ""; //options empty or don't see

    nextBtn.style.display = "none";
    previousBtn.style.display = "none";
    restartBtn.style.display = "inline-block";
    scoreText.innerText = `Final Score: ${score}/${quizData.length}`;
    questionCount.innerText = "";
}

//  RESTART (SAFE RESET)
restartBtn.onclick = function () {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = null;

    message.innerText = ""; // remove result message

    nextBtn.style.display = "inline-block";
    previousBtn.style.display = "inline-block";
    restartBtn.style.display = "none";

    loadQuestion();
};

// START
restartBtn.style.display = "none";
loadQuestion();