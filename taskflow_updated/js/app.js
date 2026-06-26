const API = "https://6a1d3348bcc4f20d5ca421e3.mockapi.io/tasks";
let editingId = null;
let tasks = [];

// DOM Elements
const form = document.getElementById("task-form");
const list = document.getElementById("task-list");
const cancelBtn = document.getElementById("cancel-edit");

if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
}

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser) {
    document.getElementById("welcomeUser").textContent =
        `Welcome, ${currentUser.fullname}!`;
}

// GET - Load Tasks
async function loadTasks() {
    try {
        const response = await fetch(API);


        if (!response.ok) {
            throw new Error("Failed to load tasks");
        }


        tasks = await response.json();


        renderTasks();


    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// POST - Add Task
async function addTask(task) {
    try {
        const response = await fetch(API, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });

        if (!response.ok) {
            throw new Error("Failed to create task");
        }

        await loadTasks();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// PUT - Update Task
async function updateTask(task) {
    try {
        const response = await fetch(`${API}/${task.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(task)
        });

        if (!response.ok) {
            throw new Error("Failed to update task");
        }

        await loadTasks();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// DELETE - Remove Task
async function deleteTask(id) {
    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete task");
        }

        await loadTasks();

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
}

// Form Submit
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const title = form.title.value.trim();

    if (!title) {
        alert("Title is required");
        return;
    }

    const task = {
        title: title,
        description: form.description.value.trim(),
        priority: form.priority.value,
        status: form.status.value,
        dueDate: form.dueDate.value
    };

    if (editingId) {
        task.id = editingId;
        await updateTask(task);

        editingId = null;

        form.querySelector("button[type='submit']").textContent = "Add Task";

        cancelBtn.style.display = "none";

    } else {
        await addTask(task);
        cancelBtn.style.display = "none";
    }

    form.reset();
});

// Render Tasks
function renderTasks() {
    list.innerHTML = "";

    tasks.forEach(task => {

        const li = document.createElement("li");
        li.className = `task-card task-${task.priority}`;

        if (task.status === "done") {
            li.classList.add("completed");
        }

        const info = document.createElement("div");

        info.innerHTML = `
        <h3>${task.title}</h3>

        <p>${task.description || "No description"}</p>

        <span class="priority-badge priority-${task.priority}">
            ${task.priority.toUpperCase()}
        </span>

        <p>
            Status:
            <span class="status-${task.status}">
                ${task.status}
            </span>
        </p>

        <p>
            Due Date:
            ${task.dueDate || "N/A"}
        </p>
    `   ;

        // EDIT
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => startEdit(task));

        // DONE
        const doneBtn = document.createElement("button");
        doneBtn.textContent = "Mark Done";

        // ✅ disable if already done
        if (task.status === "done") {
            doneBtn.disabled = true;
            doneBtn.textContent = "Completed";
        }

        doneBtn.addEventListener("click", () => {
            updateTask({
                ...task,
                status: "done"
            });
        });

        // DELETE
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteTask(task.id));

        li.appendChild(info);
        li.appendChild(editBtn);
        li.appendChild(doneBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });

    updateDashboard();
}

//Edit tasks
function startEdit(task) {

    form.title.value = task.title;
    form.description.value = task.description || "";
    form.priority.value = task.priority;
    form.status.value = task.status;
    form.dueDate.value = task.dueDate || "";

    editingId = task.id;

    form.querySelector("button[type='submit']").textContent = "Update Task";
    cancelBtn.style.display = "inline-block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

function cancelEdit() {
    editingId = null;
    form.reset();
    form.querySelector("button[type='submit']").textContent = "Add Task";
    cancelBtn.addEventListener("click", cancelEdit);
    cancelBtn.style.display = "none";
}

function updateDashboard() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.status === "done").length;
    const pending = total - completed;

    const totalEl = document.getElementById("totalTasks");
    const completedEl = document.getElementById("completedTasks");
    const pendingEl = document.getElementById("pendingTasks");

    console.log(totalEl, completedEl, pendingEl);

    if (!totalEl || !completedEl || !pendingEl) {
        console.error("Dashboard elements not found!");
        return;
    }

    totalEl.textContent = total;
    completedEl.textContent = completed;
    pendingEl.textContent = pending;
}

// Initial Load
document.addEventListener("DOMContentLoaded", loadTasks);

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("task-form");
    const list = document.getElementById("task-list");
    const cancelBtn = document.getElementById("cancel-edit");

    cancelBtn.addEventListener("click", cancelEdit);

});

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function (e) {

        e.preventDefault();

        localStorage.removeItem("loggedIn");
        localStorage.removeItem("currentUser");

        window.location.href = "login.html";

    });

}