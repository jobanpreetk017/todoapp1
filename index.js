const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded", loadTasks);

function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(task => renderTask(task));
}

function saveTasks(tasks) {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTask(task) {
    const li = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    const span = document.createElement("span");
    span.textContent = task.name;
    if (task.completed) span.classList.add("completed");
    const editBtn = document.createElement("button");
    editBtn.textContent = "✏️";
    const delBtn = document.createElement("button");
    delBtn.textContent = "❌";

    checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked;
        if (task.completed) span.classList.add("completed");
        else span.classList.remove("completed");
        updateTask(task);
    });

    delBtn.addEventListener("click", () => {
        li.remove();
        deleteTask(task.id);
    });

    editBtn.addEventListener("click", () => {
        const newName = prompt("Update task name:", task.name);
        if (newName) {
            task.name = newName;
            span.textContent = newName;
            updateTask(task);
        }
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    taskList.appendChild(li);
}

function updateTask(updatedTask) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const newTasks = tasks.map(t => t.id === updatedTask.id ? updatedTask : t);
    saveTasks(newTasks);
}

function deleteTask(id) {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const newTasks = tasks.filter(t => t.id !== id);
    saveTasks(newTasks);
}

taskInput.addEventListener("keydown", e => {
    if (e.key === "Enter") {
        e.preventDefault();
        const name = taskInput.value.trim();
        if (name) {
            const task = { id: Date.now(), name, completed: false };
            renderTask(task);
            const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
            tasks.push(task);
            saveTasks(tasks);
            taskInput.value = "";
        }
    }
});
