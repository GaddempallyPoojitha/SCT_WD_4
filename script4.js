let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(filter = "all", search = "") {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    if (filter === "completed" && !task.completed) return;
    if (filter === "pending" && task.completed) return;
    if (search && !task.text.toLowerCase().includes(search.toLowerCase())) return;

    const li = document.createElement("li");
    li.className = task.completed ? "completed" : "";

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";
    taskInfo.innerHTML = `<strong>${task.text}</strong>
                          <small>${task.dateTime ? "⏰ " + task.dateTime : ""}</small>
                          <span class="task-category ${task.category}">${task.category}</span>`;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = task.completed ? "↩ Undo" : "✔ Done";
    completeBtn.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks(filter, search);
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏ Edit";
    editBtn.onclick = () => {
      const newTask = prompt("Edit task:", task.text);
      if (newTask) {
        tasks[index].text = newTask;
        saveTasks();
        renderTasks(filter, search);
      }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑 Delete";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks(filter, search);
    };

    actions.appendChild(completeBtn);
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(taskInfo);
    li.appendChild(actions);
    taskList.appendChild(li);
  });
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskDateTime = document.getElementById("taskDateTime");
  const taskCategory = document.getElementById("taskCategory");

  if (taskInput.value.trim() === "") {
    alert("Please enter a task!");
    return;
  }

  tasks.push({
    text: taskInput.value,
    dateTime: taskDateTime.value,
    category: taskCategory.value,
    completed: false
  });

  saveTasks();
  renderTasks();

  taskInput.value = "";
  taskDateTime.value = "";
}

function filterTasks(type) {
  renderTasks(type, document.getElementById("searchInput").value);
}

function searchTasks() {
  const searchValue = document.getElementById("searchInput").value;
  renderTasks("all", searchValue);
}

// Initial render
renderTasks();
