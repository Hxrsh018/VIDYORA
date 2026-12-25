
const Quiz = {
    questions: [],
    index: 0,
    score: 0,
    selected: null,

    init() {
        document.getElementById("startQuiz")
            .addEventListener("click", () => this.start());

        document.getElementById("nextQuestion")
            .addEventListener("click", () => this.next());
    },

    start() {
        const category = document.getElementById("quizCategory").value;

        this.questions = [...VIDYORA_DATA.quizzes[category]];
        this.index = 0;
        this.score = 0;

        document.getElementById("quizSetup").hidden = true;
        document.getElementById("quizArea").hidden = false;
        document.getElementById("quizResult").hidden = true;

        this.render();
    },

    render() {
        const q = this.questions[this.index];

        this.selected = null;

        document.getElementById("quizQuestion").textContent =
            `Question ${this.index + 1}/${this.questions.length}: ${q.question}`;

        document.getElementById("quizOptions").innerHTML =
            q.options.map((option, i) => `
                <button class="quiz-option"
                    data-answer="${i}">
                    ${Planner.escape(option)}
                </button>
            `).join("");

        document.getElementById("nextQuestion").disabled = true;
        document.getElementById("nextQuestion").textContent =
            this.index === this.questions.length - 1
                ? "Finish Quiz"
                : "Next Question";
    },

    next() {
        if (this.selected === null) return;

        const q = this.questions[this.index];

        if (this.selected === q.answer) {
            this.score++;
        }

        if (this.index < this.questions.length - 1) {
            this.index++;
            this.render();
        } else {
            this.finish();
        }
    },

    finish() {
        const history = StorageManager.getQuizHistory();

        history.push({
            date: new Date().toLocaleDateString(),
            score: this.score,
            total: this.questions.length
        });

        StorageManager.saveQuizHistory(history);

        document.getElementById("quizArea").hidden = true;

        const result = document.getElementById("quizResult");
        result.hidden = false;

        const percent = Math.round(
            this.score / this.questions.length * 100
        );

        result.innerHTML = `
            <h2>Quiz Completed!</h2>
            <h1>${this.score}/${this.questions.length}</h1>
            <p>You scored ${percent}%</p>
            <button class="primary-button" id="retryQuiz">
                Try Again
            </button>
        `;

        document.getElementById("retryQuiz")
            .addEventListener("click", () => {
                document.getElementById("quizSetup").hidden = false;
                result.hidden = true;
            });

        Analytics.render();
    }
};

document.addEventListener("click", e => {
    const option = e.target.closest("[data-answer]");

    if (!option || document.getElementById("quizArea").hidden) return;

    Quiz.selected = Number(option.dataset.answer);

    document.querySelectorAll(".quiz-option")
        .forEach(button => button.classList.remove("selected"));

    option.classList.add("selected");

    document.getElementById("nextQuestion").disabled = false;
});
