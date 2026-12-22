const form = document.getElementById("todo-form");
const input = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const filters = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];
let filter = "all";

const save = () => localStorage.setItem("myTasks", JSON.stringify(tasks));

function render() {
  taskList.innerHTML = "";
  const list = tasks.filter(t => filter === "active" ? !t.completed : filter === "completed" ? t.completed : true);

  list.forEach(t => {
    const li = document.createElement("li");
    li.className = `task-item${t.completed ? " completed" : ""}`;

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = t.completed;
    cb.onchange = () => { t.completed = cb.checked; save(); render(); };

    const span = document.createElement("span");
    span.textContent = t.text;

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "delete-btn";
    del.onclick = () => { tasks = tasks.filter(i => i.id !== t.id); save(); render(); };

    li.append(cb, span, del);
    taskList.appendChild(li);
  });

  taskCount.textContent = `${tasks.filter(t => !t.completed).length} tasks remaining`;
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: Date.now(), text, completed: false });
  save(); render();
  input.value = "";
  input.focus();
});

filters.forEach(btn => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    filters.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render();
  });
});

render();