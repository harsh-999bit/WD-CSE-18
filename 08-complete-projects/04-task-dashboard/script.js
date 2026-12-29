const TASK_KEY = "wd_cse18_dashboard_tasks";
let tasks = JSON.parse(localStorage.getItem(TASK_KEY) || "[]");
let filter = "all";

const listEl = document.getElementById("taskList");
const form = document.getElementById("taskForm");

function render() {
  localStorage.setItem(TASK_KEY, JSON.stringify(tasks));
  const total = tasks.length;
  const done = tasks.filter((t) => t.done).length;
  document.getElementById("statTotal").textContent = String(total);
  document.getElementById("statDone").textContent = String(done);
  document.getElementById("statActive").textContent = String(total - done);

  const visible = tasks.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  listEl.innerHTML = "";
  visible.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.done ? "done" : "";

    const left = document.createElement("label");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = task.done;
    cb.addEventListener("change", () => {
      task.done = cb.checked;
      render();
    });

    const span = document.createElement("span");
    span.className = "title";
    span.textContent = ` ${task.title} `;

    const badge = document.createElement("span");
    badge.className = `badge ${task.priority}`;
    badge.textContent = task.priority;
    left.append(cb, span, badge);

    const del = document.createElement("button");
    del.type = "button";
    del.className = "del";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      render();
    });

    li.append(left, del);
    listEl.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("taskTitle").value.trim();
  const priority = document.getElementById("taskPriority").value;
  if (!title) return;
  tasks.unshift({ id: String(Date.now()), title, priority, done: false });
  form.reset();
  render();
});

document.querySelectorAll(".filters button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.status;
    render();
  });
});

render();
