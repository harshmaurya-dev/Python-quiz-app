const questions = [
{
question:"Who developed Python?",
options:["James Gosling","Guido van Rossum","Dennis Ritchie","Bjarne Stroustrup"],
answer:"Guido van Rossum"
},
{
question:"Which keyword is used to define a function in Python?",
options:["function","def","fun","define"],
answer:"def"
},
{
question:"What is the correct file extension for Python files?",
options:[".pt",".python",".py",".pyt"],
answer:".py"
},
{
question:"Which function is used to display output in Python?",
options:["echo()","display()","print()","show()"],
answer:"print()"
},
{
question:"Which data type is used to store True or False values?",
options:["int","str","bool","float"],
answer:"bool"
},

];

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextBtn = document.getElementById("next-btn");
const current = document.getElementById("current");
const total = document.getElementById("total");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const scoreText = document.getElementById("score");

let currentQuestion = 0;
let score = 0;

total.textContent = questions.length;

function loadQuestion() {
    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    current.textContent = currentQuestion + 1;

    optionsElement.innerHTML = "";

    q.options.forEach(option => {
        const btn = document.createElement("div");
        btn.classList.add("option");
        btn.textContent = option;

        btn.addEventListener("click", () => selectAnswer(btn, option));
        optionsElement.appendChild(btn);
    });
}

function selectAnswer(selected, option) {

    const correctAnswer = questions[currentQuestion].answer;
    const allOptions = document.querySelectorAll(".option");

    allOptions.forEach(btn => {
        btn.style.pointerEvents = "none";

        if(btn.textContent === correctAnswer){
            btn.classList.add("correct");
        }
    });

    if(option === correctAnswer){
        score++;
    }else{
        selected.classList.add("wrong");
    }
}

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if(currentQuestion < questions.length){
        loadQuestion();
    }else{
        showResult();
    }
});

function showResult(){
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    scoreText.textContent =
        `${score} / ${questions.length}`;
}

function restartQuiz(){
    currentQuestion = 0;
    score = 0;

    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");

    loadQuestion();
}

loadQuestion();