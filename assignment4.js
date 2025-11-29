// ----------------------------
// Lab 4: Prompt Quizzer
// ----------------------------

// 1. Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "delhi"
    },
    {
        question: "Which language runs in a browser (JavaScript / Python)?",
        answer: "javascript"
    },
    {
        question: "What keyword is used to declare a variable in JavaScript?",
        answer: "let"
    },
    {
        question: "What symbol is used for single-line comments in JavaScript?",
        answer: "//"
    },
    {
        question: "What method is used to print something in the console?",
        answer: "console.log"
    }
];

// 2. Function to Run the Quiz
function runQuiz() {

    // 3. Score Initialization
    let score = 0;

    // 4. Loop Through Questions
    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        // If user presses cancel
        if (userAnswer === null) {
            alert("You cancelled the quiz!");
            return;
        }

        // 6. Normalize Input
        userAnswer = userAnswer.toLowerCase().trim();

        // 7. Check Answer
        if (userAnswer === quizQuestions[i].answer) {
            score++;
            // 8. Feedback
            alert("Correct! 🎉");
        } else {
            alert("Wrong ❌. Correct answer is: " + quizQuestions[i].answer);
        }
    }

    // 9. Final Score
    alert("Quiz complete! Your final score is: " + score + " / " + quizQuestions.length);
}

// 10. Run the Quiz
runQuiz();

