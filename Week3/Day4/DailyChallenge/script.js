const tasks = [];
let nextTaskId = 0;

const form = document.querySelector("form");
const taskInput = document.querySelector("#taskInput");
const listTasks = document.querySelector(".listTasks");

function addTask(event) {
    event.preventDefault();

    const text = taskInput.value.trim();
    if (text === "") return;

    const task = { task_id: nextTaskId++, text: text, done: false };
    tasks.push(task);

    const row = document.createElement("div");
    row.classList.add("task");
    row.dataset.taskId = task.task_id;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.classList.add("delete-task");
    deleteButton.setAttribute("aria-label", "Delete " + task.text);

    const icon = document.createElement("i");
    icon.classList.add("fa", "fa-times");
    icon.setAttribute("aria-hidden", "true");
    const fallback = document.createElement("span");
    fallback.classList.add("fallback");
    fallback.textContent = "×";
    fallback.setAttribute("aria-hidden", "true");
    deleteButton.appendChild(icon);
    deleteButton.appendChild(fallback);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = "task-" + task.task_id;

    const label = document.createElement("label");
    label.htmlFor = checkbox.id;
    label.textContent = task.text;

    checkbox.addEventListener("change", () => doneTask(task.task_id, checkbox.checked, row));
    deleteButton.addEventListener("click", () => deleteTask(task.task_id, row));

    row.appendChild(deleteButton);
    row.appendChild(checkbox);
    row.appendChild(label);
    listTasks.appendChild(row);
    taskInput.value = "";
    taskInput.focus();
}

function doneTask(taskId, checked, row) {
    const task = tasks.find(task => task.task_id === taskId);
    if (!task) return;
    task.done = checked;
    row.classList.toggle("done", checked);
}

function deleteTask(taskId, row) {
    const index = tasks.findIndex(task => task.task_id === taskId);
    if (index === -1) return;
    tasks.splice(index, 1);
    row.remove();
}

form.addEventListener("submit", addTask);
