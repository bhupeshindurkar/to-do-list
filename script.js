const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage
window.onload = function() {
  let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
  savedTasks.forEach(task => {
    createTaskElement(task.text, task.completed);
  });
};

// Add Task
function addTask() {
  if (taskInput.value.trim() === "") {
    alert("⚠️ Please enter a task!");
    return;
  }
  createTaskElement(taskInput.value, false);
  saveTasks();
  taskInput.value = "";
}

// Create Task Element
function createTaskElement(text, completed) {
  let li = document.createElement("li");
  if (completed) li.classList.add("completed");

  li.innerHTML = `
    <span onclick="toggleComplete(this)">${text}</span>
    <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
  `;
  taskList.appendChild(li);
}

// Mark Complete
function toggleComplete(task) {
  task.parentElement.classList.toggle("completed");
  saveTasks();
}

// Delete Task
function deleteTask(button) {
  button.parentElement.remove();
  saveTasks();
}

// Save tasks to localStorage
function saveTasks() {
  let tasks = [];
  document.querySelectorAll("#taskList li").forEach(li => {
    tasks.push({
      text: li.querySelector("span").innerText,
      completed: li.classList.contains("completed")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
