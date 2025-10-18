const form = document.getElementById("itemForm");
const input = document.getElementById("itemInput");
const errorMessage = document.getElementById("errorMessage");
const list = document.getElementById("daftar");

let tasks = [];

function render() {
  list.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    if (task.completed) li.classList.add("completed");

    const span = document.createElement("span");
    span.className = "text";
    span.textContent = task.text;
    span.title = "Klik untuk tandai selesai / belum";

    const actions = document.createElement("div");
    actions.className = "item-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.type = "button";
    editBtn.textContent = "Edit";

    const delBtn = document.createElement("button");
    delBtn.className = "delete";
    delBtn.type = "button";
    delBtn.textContent = "Hapus";

    actions.append(editBtn, delBtn);
    li.append(span, actions);
    li.classList.add("enter");
    list.append(li);
  });
}

function save() {
  localStorage.setItem("todo.tasks", JSON.stringify(tasks));
}

function load() {
  const raw = localStorage.getItem("todo.tasks");
  if (raw) {
    try {
      tasks = JSON.parse(raw);
    } catch {
      tasks = [];
    }
  } else {
    tasks = [];
  }
  render();
}

function createTask(text) {
  return { id: Date.now().toString(), text, completed: false };
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const value = input.value.trim();

  if (value === "") {
    errorMessage.textContent = "Field tidak boleh kosong";
    input.classList.remove("valid");
    input.classList.add("invalid");
    return;
  }

  errorMessage.textContent = "";
  input.classList.remove("invalid");
  input.classList.add("valid");

  const task = createTask(value);
  tasks.push(task);
  save();
  render();

  input.value = "";
  input.focus();
});

list.addEventListener("click", function (event) {
  const li = event.target.closest("li");
  if (!li) return;
  const id = li.dataset.id;
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) return;

  if (event.target.classList.contains("delete")) {
    tasks.splice(taskIndex, 1);
    save();
    render();
    return;
  }

  if (event.target.classList.contains("edit")) {
    const newText = prompt("Ubah tugas:", tasks[taskIndex].text);
    if (newText === null) return;
    const trimmed = newText.trim();
    if (trimmed === "") return alert("Teks tidak boleh kosong");
    tasks[taskIndex].text = trimmed;
    save();
    render();
    return;
  }

  if (event.target.classList.contains("text")) {
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
    save();
    render();
  }
});

load();
