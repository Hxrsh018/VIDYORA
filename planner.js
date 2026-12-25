
const Planner = {
    calendarDate: new Date(),

    init() {
        this.renderTasks();
        this.renderCalendar();
        this.renderEvents();
        this.renderTimetable();

        document.getElementById("taskForm")
            .addEventListener("submit", e => {
                e.preventDefault();

                const tasks = StorageManager.getTasks();

                tasks.push({
                    id: Date.now(),
                    title: document.getElementById("taskInput").value.trim(),
                    priority: document.getElementById("taskPriority").value,
                    date: document.getElementById("taskDate").value,
                    completed: false
                });

                StorageManager.saveTasks(tasks);
                e.target.reset();
                this.renderTasks();
            });

        document.getElementById("eventForm")
            .addEventListener("submit", e => {
                e.preventDefault();

                const events = StorageManager.getEvents();

                events.push({
                    id: Date.now(),
                    title: document.getElementById("eventTitle").value.trim(),
                    date: document.getElementById("eventDate").value
                });

                StorageManager.saveEvents(events);
                e.target.reset();
                this.renderCalendar();
                this.renderEvents();
            });

        document.getElementById("timetableForm")
            .addEventListener("submit", e => {
                e.preventDefault();

                const start = document.getElementById("startTime").value;
                const end = document.getElementById("endTime").value;

                if (end <= start) {
                    alert("End time must be after start time.");
                    return;
                }

                const list = StorageManager.getTimetable();

                list.push({
                    id: Date.now(),
                    subject: document.getElementById("subjectInput").value.trim(),
                    day: document.getElementById("dayInput").value,
                    start,
                    end
                });

                StorageManager.saveTimetable(list);
                e.target.reset();
                this.renderTimetable();
            });

        document.getElementById("previousMonth")
            .addEventListener("click", () => {
                this.calendarDate.setMonth(
                    this.calendarDate.getMonth() - 1
                );
                this.renderCalendar();
            });

        document.getElementById("nextMonth")
            .addEventListener("click", () => {
                this.calendarDate.setMonth(
                    this.calendarDate.getMonth() + 1
                );
                this.renderCalendar();
            });
    },

    renderTasks() {
        const tasks = StorageManager.getTasks();

        const html = tasks.map(task => `
            <div class="task-item ${task.completed ? "completed" : ""}">
                <input type="checkbox"
                    ${task.completed ? "checked" : ""}
                    data-task-check="${task.id}"
                    aria-label="Mark task complete">

                <div class="task-info">
                    <strong>${this.escape(task.title)}</strong>
                    <small>${this.escape(task.date)}</small>
                </div>

                <span class="priority">${this.escape(task.priority)}</span>

                <button class="delete-button"
                    data-task-delete="${task.id}"
                    aria-label="Delete task">×</button>
            </div>
        `).join("");

        const output = html || '<p class="empty-state">No tasks yet. Add your first task!</p>';

        document.getElementById("plannerTasks").innerHTML = output;
        document.getElementById("dashboardTasks").innerHTML =
            html || '<p class="empty-state">Your tasks will appear here.</p>';

        document.getElementById("taskCount").textContent =
            `${tasks.length} tasks`;

        document.getElementById("totalTasks").textContent = tasks.length;
        document.getElementById("completedTasks").textContent =
            tasks.filter(t => t.completed).length;

        const completed = tasks.filter(t => t.completed).length;
        const percent = tasks.length
            ? Math.round(completed / tasks.length * 100)
            : 0;

        document.getElementById("progressPercent").textContent =
            percent + "%";

        document.getElementById("progressCircle").style.background =
            `conic-gradient(var(--primary) ${percent * 3.6}deg, var(--surface-2) 0deg)`;

        if (typeof Analytics !== "undefined") {
            Analytics.render();
        }
    },

    renderCalendar() {
        const year = this.calendarDate.getFullYear();
        const month = this.calendarDate.getMonth();

        const first = new Date(year, month, 1);
        const last = new Date(year, month + 1, 0);

        document.getElementById("calendarMonth").textContent =
            first.toLocaleDateString("en-US", {
                month: "long",
                year: "numeric"
            });

        const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

        const today = new Date();
        const todayKey = this.dateKey(today);
        const events = StorageManager.getEvents();

        let html = names.map(name =>
            `<div class="calendar-day"><strong>${name}</strong></div>`
        ).join("");

        for (let i = 0; i < first.getDay(); i++) {
            html += '<div class="calendar-day muted-day"></div>';
        }

        for (let day = 1; day <= last.getDate(); day++) {
            const key = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

            const hasEvent = events.some(event => event.date === key);
            const isToday = key === todayKey;

            html += `
                <div class="calendar-day
                    ${isToday ? "today" : ""}
                    ${hasEvent ? "has-event" : ""}">
                    <strong>${day}</strong>
                    ${hasEvent ? "<small> • Event</small>" : ""}
                </div>
            `;
        }

        document.getElementById("calendarGrid").innerHTML = html;
    },

    renderEvents() {
        const events = StorageManager.getEvents();

        document.getElementById("calendarEvents").innerHTML =
            events.map(event => `
                <div class="task-item">
                    <div class="task-info">
                        <strong>${this.escape(event.title)}</strong>
                        <small>${this.escape(event.date)}</small>
                    </div>
                    <button class="delete-button"
                        data-event-delete="${event.id}">×</button>
                </div>
            `).join("") || '<p class="empty-state">No events added.</p>';
    },

    renderTimetable() {
        const list = StorageManager.getTimetable();

        document.getElementById("timetableList").innerHTML =
            list.map(item => `
                <div class="task-item">
                    <div class="task-info">
                        <strong>${this.escape(item.subject)}</strong>
                        <small>${this.escape(item.day)} • ${this.escape(item.start)} - ${this.escape(item.end)}</small>
                    </div>
                    <button class="delete-button"
                        data-time-delete="${item.id}">×</button>
                </div>
            `).join("") || '<p class="empty-state">No study sessions added.</p>';
    },

    dateKey(date) {
        return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,"0")}-${String(date.getDate()).padStart(2,"0")}`;
    },

    escape(value) {
        return String(value).replace(/[&<>"']/g, c => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[c]);
    }
};

document.addEventListener("click", e => {
    const taskCheck = e.target.closest("[data-task-check]");
    const taskDelete = e.target.closest("[data-task-delete]");
    const eventDelete = e.target.closest("[data-event-delete]");
    const timeDelete = e.target.closest("[data-time-delete]");

    if (taskCheck) {
        const id = Number(taskCheck.dataset.taskCheck);
        const tasks = StorageManager.getTasks();
        const task = tasks.find(t => t.id === id);

        if (task) task.completed = taskCheck.checked;

        StorageManager.saveTasks(tasks);
        Planner.renderTasks();
    }

    if (taskDelete) {
        const id = Number(taskDelete.dataset.taskDelete);
        StorageManager.saveTasks(
            StorageManager.getTasks().filter(t => t.id !== id)
        );
        Planner.renderTasks();
    }

    if (eventDelete) {
        const id = Number(eventDelete.dataset.eventDelete);
        StorageManager.saveEvents(
            StorageManager.getEvents().filter(e => e.id !== id)
        );
        Planner.renderCalendar();
        Planner.renderEvents();
    }

    if (timeDelete) {
        const id = Number(timeDelete.dataset.timeDelete);
        StorageManager.saveTimetable(
            StorageManager.getTimetable().filter(t => t.id !== id)
        );
        Planner.renderTimetable();
    }
});
