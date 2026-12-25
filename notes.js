
const Notes = {
    init() {
        document.getElementById("noteForm")
            .addEventListener("submit", e => {
                e.preventDefault();

                const notes = StorageManager.getNotes();

                notes.unshift({
                    id: Date.now(),
                    title: document.getElementById("noteTitle").value.trim(),
                    content: document.getElementById("noteContent").value.trim(),
                    date: new Date().toLocaleDateString()
                });

                StorageManager.saveNotes(notes);
                e.target.reset();
                this.render();
            });

        document.getElementById("noteSearch")
            .addEventListener("input", () => this.render());

        this.render();
    },

    escape(value) {
        return Planner.escape(value);
    },

    render() {
        const notes = StorageManager.getNotes();
        const query = document.getElementById("noteSearch").value.toLowerCase();

        const filtered = notes.filter(note =>
            note.title.toLowerCase().includes(query) ||
            note.content.toLowerCase().includes(query)
        );

        document.getElementById("notesList").innerHTML =
            filtered.map(note => `
                <article class="note-card">
                    <button class="delete-button"
                        data-note-delete="${note.id}">×</button>

                    <h3>${this.escape(note.title)}</h3>
                    <p>${this.escape(note.content)}</p>
                    <small>${this.escape(note.date)}</small>
                </article>
            `).join("") || '<p class="empty-state">No notes found.</p>';

        document.getElementById("totalNotes").textContent = notes.length;

        if (typeof Analytics !== "undefined") {
            Analytics.render();
        }
    }
};

document.addEventListener("click", e => {
    const button = e.target.closest("[data-note-delete]");

    if (!button) return;

    const id = Number(button.dataset.noteDelete);

    StorageManager.saveNotes(
        StorageManager.getNotes().filter(note => note.id !== id)
    );

    Notes.render();
});
