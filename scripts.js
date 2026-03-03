const form = document.getElementById("task-form");
const input = document.getElementById("task-input");

const todoList = document.getElementById("todo-list");
const doingList = document.getElementById("doing-list");
const doneList = document.getElementById("done-list");

let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

// ===== Lưu =====
function saveTasks() {
    localStorage.setItem("tasks",
        JSON.stringify(tasks));
}

// ===== Thêm task =====
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = input.value.trim();

    if (!name) {
        alert("Nhập công việc!");
        return;
    }

    tasks.push({
        id: Date.now(),
        name: name,
        status: "todo"
    });

    input.value = "";

    saveTasks();
    renderTasks();
});

// ===== Đổi trạng thái =====
function changeStatus(id) {

    const task = tasks.find(t => t.id === id);

    if (task.status === "todo")
        task.status = "doing";
    else if (task.status === "doing")
        task.status = "done";

    saveTasks();
    renderTasks();
}

// ===== Tạo task =====
function createTask(task) {

    const div = document.createElement("div");
    div.className = "task";

    let button = "";

    if (task.status === "todo")
        button =
        `<button onclick="changeStatus(${task.id})">
            Bắt đầu
        </button>`;

    else if (task.status === "doing")
        button =
        `<button onclick="changeStatus(${task.id})">
            Hoàn thành
        </button>`;

    div.innerHTML = `
        <p>${task.name}</p>
        ${button}
    `;

    return div;
}

// ===== Render =====
function renderTasks() {

    todoList.innerHTML = "";
    doingList.innerHTML = "";
    doneList.innerHTML = "";

    tasks.forEach(task => {

        const element = createTask(task);

        if (task.status === "todo")
            todoList.appendChild(element);

        else if (task.status === "doing")
            doingList.appendChild(element);

        else
            doneList.appendChild(element);
    });
}

// ===== Load trang =====
renderTasks();