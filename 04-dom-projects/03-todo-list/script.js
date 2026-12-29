const STORAGE_KEY = "wd_cse18_todos";
const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const filterBtns = document.querySelectorAll(".filters button");

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let activeFilter = "all";

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  const visible = todos.filter((t) => {
    if (activeFilter === "active") return !t.done;
    if (activeFilter === "completed") return t.done;
    return true;
  });

  list.innerHTML = "";
  visible.forEach((todo) => {
    const li = document.createElement("li");
    li.className = todo.done ? "done" : "";
    li.dataset.id = todo.id;

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;

    const span = document.createElement("span");
    span.textContent = ` ${todo.text}`;
    label.append(checkbox, span);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "del";
    del.textContent = "Delete";

    li.append(label, del);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  todos.push({ id: String(Date.now()), text, done: false });
  input.value = "";
  saveAndRender();
});

list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const id = li.dataset.id;

  if (e.target.matches(".del")) {
    todos = todos.filter((t) => t.id !== id);
    saveAndRender();
  } else if (e.target.matches('input[type="checkbox"]')) {
    todos = todos.map((t) => (t.id === id ? { ...t, done: e.target.checked } : t));
    saveAndRender();
  }
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    saveAndRender();
  });
});

saveAndRender();
