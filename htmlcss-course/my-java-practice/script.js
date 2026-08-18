const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

// Load tasks when page opens
window.onload = loadTasks;

function addTask() {
    if (input.value.trim() === "") return;

    let task = input.value.trim();
    createTaskElement(task, false);
    saveTask(task, false);
    input.value = "";
}

function createTaskElement(task, completed) {
    let li = document.createElement("li");
    li.textContent = task;

    if (completed) {
        li.classList.add("completed");
    }

    // Mark completed on click
    li.onclick = () => {
        li.classList.toggle("completed");
        updateStorage();
    };

    // Delete button
    let delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.onclick = (e) => {
        e.stopPropagation();
        li.remove();
        updateStorage();
    };

    li.appendChild(delBtn);
    list.appendChild(li);
}

// Save new task to localStorage
function saveTask(task, completed) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ task, completed });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load saved tasks
function loadTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.forEach(t => createTaskElement(t.task, t.completed));
}

// Update localStorage after changes
function updateStorage() {
    let tasks = [];
    document.querySelectorAll("li").forEach(li => {
        tasks.push({
            task: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });
    localStorage.setItem("tasks", JSON.stringify(tasks));
}
