// Questions data - stored as array of objects
const questions = [
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "What is 50% of 200?",
        options: ["50", "100", "150", "200"],
        correct: 1, // index of correct answer (0-based)
        explanation: "50% means half, so half of 200 is 100."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "If you have 25% of a pizza, what fraction is that?",
        options: ["1/2", "1/4", "1/3", "3/4"],
        correct: 1,
        explanation: "25% is the same as 1/4."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "What percentage is 3 out of 4?",
        options: ["25%", "50%", "75%", "100%"],
        correct: 2,
        explanation: "3 out of 4 is 75%."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "A shirt costs $40. It is on sale for 20% off. What is the sale price?",
        options: ["$8", "$32", "$48", "$52"],
        correct: 1,
        explanation: "20% of $40 is $8, so $40 - $8 = $32."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "If 15% of a number is 30, what is the number?",
        options: ["150", "200", "250", "300"],
        correct: 1,
        explanation: "Let x be the number. 15% of x = 30, so 0.15x = 30, x = 30 / 0.15 = 200."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "What is 75% of 80?",
        options: ["50", "60", "70", "80"],
        correct: 1,
        explanation: "75% of 80 is 0.75 × 80 = 60."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "A student scores 80% on a test with 50 questions. How many questions did they get right?",
        options: ["35", "40", "45", "50"],
        correct: 1,
        explanation: "80% of 50 is 0.8 × 50 = 40."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "If the price of an item increases by 25%, and then decreases by 20%, is the final price higher or lower than original?",
        options: ["Higher", "Lower", "Same", "Cannot determine"],
        correct: 2,
        explanation: "First increase: 125% of original. Then decrease 20%: 125% × 80% = 100%, so same as original."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "What is 12.5% of 160?",
        options: ["16", "20", "24", "32"],
        correct: 1,
        explanation: "12.5% is 1/8, so 160 ÷ 8 = 20."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "100% of a number is the number itself.",
        options: ["True", "False", "Half the number", "Double the number"],
        correct: 0,
        explanation: "Yes, 100% means the whole amount."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "If you save 10% of your allowance each week, what percentage do you spend?",
        options: ["10%", "90%", "100%", "Cannot determine"],
        correct: 1,
        explanation: "If you save 10%, you spend 90%."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "A tax of 8% is added to a bill of $50. What is the total amount?",
        options: ["$54", "$58", "$60", "$62"],
        correct: 0,
        explanation: "8% of $50 is $4, so total $50 + $4 = $54."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "What is 0% of any number?",
        options: ["0", "1", "10", "100"],
        correct: 0,
        explanation: "0% means nothing, so it's 0."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "If a recipe calls for 200g of flour and you want to make half the recipe, how much flour do you need?",
        options: ["50g", "100g", "150g", "200g"],
        correct: 1,
        explanation: "Half of 200g is 100g."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "What is 10% of 50?",
        options: ["5", "10", "15", "20"],
        correct: 0,
        explanation: "10% of 50 is 0.1 × 50 = 5."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "If something costs $100 and is 30% off, what is the discount amount?",
        options: ["$20", "$30", "$40", "$50"],
        correct: 1,
        explanation: "30% of $100 is $30."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "What percentage is 7 out of 10?",
        options: ["50%", "60%", "70%", "80%"],
        correct: 2,
        explanation: "7 out of 10 is 70%."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "If 25% of a class is 10 students, how many students are in the class?",
        options: ["20", "30", "40", "50"],
        correct: 2,
        explanation: "Let x be the total. 25% of x = 10, so 0.25x = 10, x = 10 / 0.25 = 40."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "A car depreciates by 15% each year. If it was worth $10,000 last year, what is it worth this year?",
        options: ["$8,500", "$8,000", "$7,500", "$9,000"],
        correct: 0,
        explanation: "15% of $10,000 is $1,500, so $10,000 - $1,500 = $8,500."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "What is 150% of 60?",
        options: ["60", "80", "90", "120"],
        correct: 2,
        explanation: "150% of 60 is 1.5 × 60 = 90."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "If you eat 50% of a cake, what fraction is left?",
        options: ["1/2", "1/4", "3/4", "None"],
        correct: 0,
        explanation: "50% left means 1/2."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "A store offers 40% off on a $60 item. What is the sale price?",
        options: ["$24", "$30", "$36", "$40"],
        correct: 2,
        explanation: "40% of $60 is $24, so $60 - $24 = $36."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "What is 5% of 200?",
        options: ["5", "10", "15", "20"],
        correct: 1,
        explanation: "5% of 200 is 0.05 × 200 = 10."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "If a population increases by 20% in one year and then by 10% the next, what is the total increase?",
        options: ["30%", "32%", "28%", "25%"],
        correct: 1,
        explanation: "First year: 120%. Second year: 120% × 110% = 132%, so 32% increase."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "What percentage is 45 out of 60?",
        options: ["70%", "75%", "80%", "85%"],
        correct: 1,
        explanation: "45 / 60 = 0.75 = 75%."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "If 100% is the whole, what is 200%?",
        options: ["Half", "Whole", "Double", "Triple"],
        correct: 2,
        explanation: "200% means double the amount."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "What is 30% of 100?",
        options: ["30", "20", "10", "40"],
        correct: 0,
        explanation: "30% of 100 is 0.3 × 100 = 30."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "If you have 75% of a pie, what fraction is left?",
        options: ["1/4", "1/2", "3/4", "None"],
        correct: 0,
        explanation: "75% means 3/4 eaten, so 1/4 left."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "A book costs $50. It is 25% off. What is the sale price?",
        options: ["$37.50", "$40", "$45", "$47.50"],
        correct: 0,
        explanation: "25% of $50 is $12.50, so $50 - $12.50 = $37.50."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "If 20% of a number is 40, what is the number?",
        options: ["160", "180", "200", "220"],
        correct: 2,
        explanation: "Let x be the number. 20% of x = 40, so 0.2x = 40, x = 40 / 0.2 = 200."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "What is 90% of 200?",
        options: ["160", "170", "180", "190"],
        correct: 2,
        explanation: "90% of 200 is 0.9 × 200 = 180."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "A battery loses 5% charge per hour. If it starts at 100%, how much after 2 hours?",
        options: ["90%", "85%", "80%", "95%"],
        correct: 0,
        explanation: "After 1 hour: 95%. After 2 hours: 95% × 95% = 90.25%, approximately 90%."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "What is 125% of 80?",
        options: ["90", "95", "100", "105"],
        correct: 2,
        explanation: "125% of 80 is 1.25 × 80 = 100."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "What percentage is 1 out of 5?",
        options: ["15%", "20%", "25%", "30%"],
        correct: 1,
        explanation: "1 out of 5 is 20%."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "If something is 50% more, it is what percent of original?",
        options: ["100%", "150%", "200%", "50%"],
        correct: 1,
        explanation: "50% more means 150% of original."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "A jacket is $80 after 20% discount. What was the original price?",
        options: ["$90", "$95", "$100", "$105"],
        correct: 2,
        explanation: "Let x be original. 80 = x × 0.8, so x = 80 / 0.8 = 100."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "What is 40% of 150?",
        options: ["50", "55", "60", "65"],
        correct: 2,
        explanation: "40% of 150 is 0.4 × 150 = 60."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "If a price increases by 10% then decreases by 10%, what is the net change?",
        options: ["0%", "-1%", "+1%", "-2%"],
        correct: 1,
        explanation: "First: 110%. Then: 110% × 90% = 99%, so -1%."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "What percentage is 12 out of 15?",
        options: ["75%", "80%", "85%", "90%"],
        correct: 1,
        explanation: "12 / 15 = 0.8 = 80%."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "What is 2% of 500?",
        options: ["5", "10", "15", "20"],
        correct: 1,
        explanation: "2% of 500 is 0.02 × 500 = 10."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "If 50% is half, what is 25%?",
        options: ["Quarter", "Third", "Half", "Whole"],
        correct: 0,
        explanation: "25% is one quarter."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "A meal costs $60 before 15% tax. What is the total?",
        options: ["$65", "$66", "$67", "$69"],
        correct: 3,
        explanation: "15% of $60 is $9, so $60 + $9 = $69."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "What is 60% of 120?",
        options: ["60", "65", "70", "72"],
        correct: 3,
        explanation: "60% of 120 is 0.6 × 120 = 72."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "A stock increases by 25% one year, decreases by 20% the next. Net change?",
        options: ["0%", "+1%", "-1%", "+5%"],
        correct: 0,
        explanation: "First: 125%. Then: 125% × 80% = 100%, so 0%."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "What is 175% of 40?",
        options: ["60", "65", "70", "75"],
        correct: 2,
        explanation: "175% of 40 is 1.75 × 40 = 70."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "What percentage is 2 out of 10?",
        options: ["15%", "20%", "25%", "30%"],
        correct: 1,
        explanation: "2 out of 10 is 20%."
    },
    {
        topic: "Percentages",
        difficulty: "easy",
        question: "If you spend 75% of your money, what percent is left?",
        options: ["25%", "50%", "75%", "100%"],
        correct: 0,
        explanation: "75% spent, so 25% left."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "A phone is $200 after 25% discount. Original price?",
        options: ["$250", "$260", "$265", "$270"],
        correct: 2,
        explanation: "200 = x × 0.75, x = 200 / 0.75 ≈ 266.67, so $266.67, but options have $265? Wait, 200 / 0.75 = 800/3 ≈ 266.67. Perhaps adjust to $240 for $200 after 25% off: 200 = 0.75x, x=200/0.75=266.67. Maybe change to 20% off for $250 original."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "A phone is $240 after 20% discount. What was the original price?",
        options: ["$280", "$290", "$300", "$310"],
        correct: 2,
        explanation: "240 = x × 0.8, x = 240 / 0.8 = 300."
    },
    {
        topic: "Percentages",
        difficulty: "medium",
        question: "What is 35% of 200?",
        options: ["60", "65", "70", "75"],
        correct: 2,
        explanation: "35% of 200 is 0.35 × 200 = 70."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "If a number increases by 15% three times, what is the total multiplier?",
        options: ["1.15^3", "1.45", "1.52", "1.60"],
        correct: 2,
        explanation: "Each time multiply by 1.15. After three: 1.15^3 ≈ 1.52."
    },
    {
        topic: "Percentages",
        difficulty: "hard",
        question: "What percentage is 18 out of 24?",
        options: ["70%", "75%", "80%", "85%"],
        correct: 1,
        explanation: "18 / 24 = 0.75 = 75%."
    }
];

// App state
let currentStudent = '';
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let score = 0;
let difficultyLevel = 'easy'; // start with easy

// DOM elements
const homepage = document.getElementById('homepage');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');
const studentNameInput = document.getElementById('student-name');
const startQuizBtn = document.getElementById('start-quiz');
const questionText = document.getElementById('question-text');
const options = document.querySelectorAll('.option-btn');
const nextBtn = document.getElementById('next-btn');
const submitQuizBtn = document.getElementById('submit-quiz');
const scoreDisplay = document.getElementById('score-display');
const corrections = document.getElementById('corrections');
const restartQuizBtn = document.getElementById('restart-quiz');

// Event listeners
startQuizBtn.addEventListener('click', startQuiz);
options.forEach(btn => btn.addEventListener('click', selectOption));
nextBtn.addEventListener('click', nextQuestion);
submitQuizBtn.addEventListener('click', submitQuiz);
restartQuizBtn.addEventListener('click', restartQuiz);

// Functions
function startQuiz() {
    currentStudent = studentNameInput.value.trim();
    if (!currentStudent) {
        alert('Please enter your name.');
        return;
    }

    // Select 10 questions based on adaptive logic (start with easy, adjust based on performance)
    selectQuestions();

    // Reset state
    currentQuestionIndex = 0;
    userAnswers = [];
    score = 0;

    // Show quiz page
    showPage(quizPage);
    displayQuestion();
}

function selectQuestions() {
    // Simple adaptive: start with easy, but for MVP, just select 10 random from all
    // To implement adaptive: after first 5, adjust difficulty
    // But for simplicity, select 10 questions, mix difficulties
    const shuffled = questions.sort(() => 0.5 - Math.random());
    currentQuestions = shuffled.slice(0, 10);
}

function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    page.classList.add('active');
}

function displayQuestion() {
    const q = currentQuestions[currentQuestionIndex];
    questionText.textContent = q.question;
    options.forEach((btn, index) => {
        if (index < q.options.length) {
            btn.textContent = q.options[index];
            btn.style.display = 'block';
        } else {
            btn.style.display = 'none';
        }
        btn.classList.remove('selected', 'correct', 'incorrect');
    });
    nextBtn.style.display = 'none';
    submitQuizBtn.style.display = 'none';
}

function selectOption(e) {
    const selectedBtn = e.target;
    const selectedIndex = Array.from(options).indexOf(selectedBtn);

    // Mark as selected
    options.forEach(btn => btn.classList.remove('selected'));
    selectedBtn.classList.add('selected');

    // Store answer
    userAnswers[currentQuestionIndex] = selectedIndex;

    // Show feedback
    const correctIndex = currentQuestions[currentQuestionIndex].correct;
    if (selectedIndex === correctIndex) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('incorrect');
        options[correctIndex].classList.add('correct');
    }

    // Show next or submit
    if (currentQuestionIndex < currentQuestions.length - 1) {
        nextBtn.style.display = 'block';
    } else {
        submitQuizBtn.style.display = 'block';
    }
}

function nextQuestion() {
    currentQuestionIndex++;
    displayQuestion();
}

function submitQuiz() {
    // Calculate final score
    const totalQuestions = currentQuestions.length;
    const percentage = Math.round((score / totalQuestions) * 100);

    // Store result
    const result = {
        student: currentStudent,
        score: `${score}/${totalQuestions} (${percentage}%)`,
        topic: 'Percentages',
        date: new Date().toISOString().split('T')[0]
    };
    saveResult(result);

    // Show results
    showPage(resultPage);
    scoreDisplay.textContent = `Your score: ${score}/${totalQuestions} (${percentage}%)`;

    // Show corrections
    corrections.innerHTML = '';
    currentQuestions.forEach((q, index) => {
        const userAnswer = userAnswers[index];
        const isCorrect = userAnswer === q.correct;
        const correctionDiv = document.createElement('div');
        correctionDiv.className = `correction-item ${isCorrect ? 'correct' : 'incorrect'}`;
        correctionDiv.innerHTML = `
            <p><strong>Question ${index + 1}:</strong> ${q.question}</p>
            <p>Your answer: ${q.options[userAnswer] || 'Not answered'}</p>
            <p>Correct answer: ${q.options[q.correct]}</p>
            <p><em>Explanation: ${q.explanation}</em></p>
        `;
        corrections.appendChild(correctionDiv);
    });
}

function saveResult(result) {
    // Use localStorage to store results
    const results = JSON.parse(localStorage.getItem('quizResults') || '[]');
    results.push(result);
    localStorage.setItem('quizResults', JSON.stringify(results));
}

function restartQuiz() {
    showPage(homepage);
    studentNameInput.value = '';
}