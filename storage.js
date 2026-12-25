
const StorageManager = {
    prefix: "vidyora_",

    get(key, fallback = []) {
        try {
            const value = localStorage.getItem(this.prefix + key);
            return value === null ? fallback : JSON.parse(value);
        } catch {
            return fallback;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(
                this.prefix + key,
                JSON.stringify(value)
            );
            return true;
        } catch (error) {
            console.error("Storage error:", error);
            return false;
        }
    },

    remove(key) {
        localStorage.removeItem(this.prefix + key);
    },

    getTasks() {
        return this.get("tasks", []);
    },

    saveTasks(data) {
        return this.set("tasks", data);
    },

    getNotes() {
        return this.get("notes", []);
    },

    saveNotes(data) {
        return this.set("notes", data);
    },

    getEvents() {
        return this.get("events", []);
    },

    saveEvents(data) {
        return this.set("events", data);
    },

    getTimetable() {
        return this.get("timetable", []);
    },

    saveTimetable(data) {
        return this.set("timetable", data);
    },

    getProfile() {
        return this.get("profile", {
            name: "Student",
            className: ""
        });
    },

    saveProfile(data) {
        return this.set("profile", data);
    },

    getQuizHistory() {
        return this.get("quizHistory", []);
    },

    saveQuizHistory(data) {
        return this.set("quizHistory", data);
    }
};
