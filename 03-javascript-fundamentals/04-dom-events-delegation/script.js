const input = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const list = document.getElementById("topicList");
const log = document.getElementById("log");

addBtn.addEventListener("click", () => {
  const value = input.value.trim();
  if (!value) {
    log.textContent = "Please enter a topic name.";
    return;
  }

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = value;

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "remove";
  removeBtn.textContent = "Remove";

  li.append(span, removeBtn);
  list.appendChild(li);
  input.value = "";
  log.textContent = `Added "${value}".`;
});

// Event delegation: a single listener on <ul> handles all current and future <li> buttons
list.addEventListener("click", (event) => {
  if (event.target.matches("button.remove")) {
    const li = event.target.closest("li");
    const label = li.querySelector("span").textContent;
    li.remove();
    log.textContent = `Removed "${label}" via event delegation.`;
    return;
  }

  if (event.target.matches("span")) {
    log.textContent = `Bubbled click on "${event.target.textContent}".`;
  }
});
