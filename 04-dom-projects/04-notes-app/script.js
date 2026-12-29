const NOTES_KEY = "wd_cse18_notes";
const form = document.getElementById("noteForm");
const titleInput = document.getElementById("noteTitle");
const bodyInput = document.getElementById("noteBody");
const grid = document.getElementById("notesGrid");

let notes = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]");

function renderNotes() {
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  grid.innerHTML = "";
  notes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "note";
    const h2 = document.createElement("h2");
    h2.textContent = note.title;
    const p = document.createElement("p");
    p.textContent = note.body;
    const del = document.createElement("button");
    del.type = "button";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      notes = notes.filter((n) => n.id !== note.id);
      renderNotes();
    });
    card.append(h2, p, del);
    grid.appendChild(card);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  notes.unshift({
    id: String(Date.now()),
    title: titleInput.value.trim(),
    body: bodyInput.value.trim(),
  });
  form.reset();
  renderNotes();
});

renderNotes();
