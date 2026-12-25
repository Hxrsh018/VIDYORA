
const App = {
    init() {
        this.setupNavigation();
        this.setupTheme();
        this.setupAssistant();
        this.setupLibrary();
        this.setupProfile();
        this.setupMenu();

        Planner.init();
        Notes.init();
        Quiz.init();
        VirtualLabs.init();
        Analytics.init();

        this.loadProfile();
        this.setMinimumDates();
        this.registerReminders();

        this.navigate("dashboard");
    },

    setupNavigation() {
        document.querySelectorAll("[data-view]").forEach(button => {
            button.addEventListener("click", () => {
                this.navigate(button.dataset.view);
            });
        });

        document.querySelectorAll("[data-goto]").forEach(button => {
            button.addEventListener("click", () => {
                this.navigate(button.dataset.goto);
            });
        });
    },

    navigate(view) {
        const section = document.getElementById(view);
        if (!section || !section.classList.contains("view")) return;

        document.querySelectorAll(".view")
            .forEach(item => item.classList.remove("active"));

        section.classList.add("active");

        document.querySelectorAll(".nav-link")
            .forEach(button => {
                button.classList.toggle(
                    "active",
                    button.dataset.view === view
                );
            });

        const title = document.querySelector(
            `.nav-link[data-view="${view}"]`
        );

        document.getElementById("pageTitle").textContent =
            title ? title.textContent.trim() : "Dashboard";

        document.getElementById("sidebar").classList.remove("open");

        window.scrollTo({ top: 0, behavior: "smooth" });
    },

    setupMenu() {
        document.getElementById("menuToggle")
            .addEventListener("click", () => {
                document.getElementById("sidebar")
                    .classList.toggle("open");
            });
    },

    setupTheme() {
        const saved = StorageManager.get("theme", "dark");

        document.body.classList.toggle(
            "light-theme",
            saved === "light"
        );

        document.getElementById("themeToggle")
            .addEventListener("click", () => {
                document.body.classList.toggle("light-theme");

                const theme = document.body.classList.contains("light-theme")
                    ? "light"
                    : "dark";

                StorageManager.set("theme", theme);
            });
    },

    setupAssistant() {
        document.getElementById("chatForm")
            .addEventListener("submit", e => {
                e.preventDefault();

                const input = document.getElementById("chatInput");
                const question = input.value.trim();

                if (!question) return;

                this.addMessage(question, "user");
                input.value = "";

                setTimeout(() => {
                    this.addMessage(
                        this.getStudyResponse(question),
                        "bot"
                    );
                }, 300);
            });
    },

    addMessage(message, type) {
        const chat = document.getElementById("chatMessages");
        const element = document.createElement("div");

        element.className = `chat-message ${type}`;
        element.textContent = message;

        chat.appendChild(element);
        chat.scrollTop = chat.scrollHeight;
    },

    getStudyResponse(question) {
        const q = question.toLowerCase();

        if (q.includes("timetable") || q.includes("schedule")) {
            return "Open your Timetable section and add your subjects, days and study timings. Try to include short breaks between sessions.";
        }

        if (q.includes("math")) {
            return "For Mathematics, understand the concept first, solve examples step by step and then practise questions independently.";
        }

        if (q.includes("science")) {
            return "For Science, connect theories with real-life examples. Use the Virtual Labs to explore basic scientific relationships.";
        }

        if (q.includes("focus") || q.includes("concentrate")) {
            return "Try studying in short focused sessions. Remove distractions, set one clear goal and take regular breaks.";
        }

        if (q.includes("exam") || q.includes("revision")) {
            return "Make a chapter checklist, revise important concepts and practise questions. Review your mistakes before moving ahead.";
        }

        if (q.includes("motivation")) {
            return "Progress comes from consistent effort. Set a small achievable goal for today and celebrate your learning progress.";
        }

        return "I am VIDYORA's offline Study Assistant. I can provide basic study guidance, productivity suggestions and learning tips. Try asking about Mathematics, Science, revision, focus or timetable planning.";
    },

    setupLibrary() {
        this.renderLibrary();

        document.getElementById("librarySearch")
            .addEventListener("input", () => this.renderLibrary());
    },

    renderLibrary() {
        const query = document.getElementById("librarySearch")
            .value.toLowerCase();

        const items = VIDYORA_DATA.library.filter(item =>
            item.title.toLowerCase().includes(query) ||
            item.subject.toLowerCase().includes(query)
        );

        document.getElementById("libraryList").innerHTML =
            items.map(item => `
                <article class="library-card">
                    <small>${Planner.escape(item.subject)}</small>
                    <h3>${Planner.escape(item.title)}</h3>
                    <p>${Planner.escape(item.description)}</p>
                    <button class="primary-button"
                        data-concept="${item.id}">
                        Explore Concept
                    </button>
                </article>
            `).join("") || '<p class="empty-state">No topics found.</p>';
    },

    setupProfile() {
        document.getElementById("profileForm")
            .addEventListener("submit", e => {
                e.preventDefault();

                const profile = {
                    name: document.getElementById("profileName").value.trim() || "Student",
                    className: document.getElementById("profileClass").value.trim()
                };

                StorageManager.saveProfile(profile);
                this.loadProfile();

                alert("Profile saved successfully!");
            });
    },

    loadProfile() {
        const profile = StorageManager.getProfile();

        document.getElementById("profileName").value = profile.name;
        document.getElementById("profileClass").value = profile.className;

        document.getElementById("sidebarUser").textContent =
            profile.name;

        document.querySelector(".avatar").textContent =
            profile.name.charAt(0).toUpperCase();
    },

    setMinimumDates() {
        const today = new Date().toISOString().split("T")[0];

        document.getElementById("taskDate").value = today;
        document.getElementById("eventDate").value = today;
    },

    registerReminders() {
        if ("Notification" in window) {
            document.getElementById("notificationButton")
                .addEventListener("click", async () => {
                    const permission = await Notification.requestPermission();

                    if (permission === "granted") {
                        alert("Notifications enabled for this browser.");
                    } else {
                        alert("Notification permission was not granted.");
                    }
                });
        } else {
            document.getElementById("notificationButton")
                .addEventListener("click", () => {
                    alert("Browser notifications are not supported here.");
                });
        }
    }
};

document.addEventListener("click", e => {
    const concept = e.target.closest("[data-concept]");

    if (!concept) return;

    const item = VIDYORA_DATA.library.find(
        topic => topic.id === Number(concept.dataset.concept)
    );

    if (!item) return;

    document.getElementById("conceptDetails").innerHTML = `
        <h3>${Planner.escape(item.title)}</h3>
        <p>${Planner.escape(item.subject)}</p>
        <p>${Planner.escape(item.content)}</p>
    `;
});

document.addEventListener("DOMContentLoaded", () => {
    App.init();
});
