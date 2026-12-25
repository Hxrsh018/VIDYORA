
const Analytics = {
    init() {
        this.render();
    },

    render() {
        const tasks = StorageManager.getTasks();
        const notes = StorageManager.getNotes();
        const history = StorageManager.getQuizHistory();

        const completed = tasks.filter(t => t.completed).length;

        const attempts = history.length;

        const average = attempts
            ? Math.round(
                history.reduce((sum, item) =>
                    sum + item.score / item.total * 100, 0
                ) / attempts
            )
            : 0;

        document.getElementById("analyticsTasks").textContent = completed;
        document.getElementById("analyticsNotes").textContent = notes.length;
        document.getElementById("analyticsQuizzes").textContent = attempts;
        document.getElementById("analyticsScore").textContent = average + "%";

        document.getElementById("quizScore").textContent =
            history.reduce((sum, item) => sum + item.score, 0);

        const chart = document.getElementById("analyticsChart");

        const values = [
            { label: "Tasks", value: tasks.length },
            { label: "Done", value: completed },
            { label: "Notes", value: notes.length },
            { label: "Quizzes", value: attempts }
        ];

        const max = Math.max(1, ...values.map(v => v.value));

        chart.innerHTML = values.map(item => `
            <div style="flex:1;text-align:center">
                <div style="
                    height:${Math.max(8, item.value / max * 120)}px;
                    background:linear-gradient(180deg,#8b7cff,#48d9e8);
                    border-radius:8px 8px 0 0;
                    margin:0 auto;
                    max-width:55px">
                </div>
                <small>${item.label}</small>
                <p>${item.value}</p>
            </div>
        `).join("");
    }
};
