// 1. Select the input element and the list element
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// 2. Function to add a new task
function addTask() {
  const taskText = taskInput.value;

  // Check if input is empty
  if (taskText === "") {
    alert("Please write a task first!");
    return;
  }

  // Create a new list item (li)
  const li = document.createElement("li");

  // Create a span to hold the text (so we can edit it later)
  const span = document.createElement("span");
  span.innerText = taskText;
  li.appendChild(span);

  // Replace your existing button creation code with this:

  // --- Create Edit Button with Icon ---
  const editBtn = document.createElement("button");
  editBtn.innerHTML = '<i class="fas fa-edit"></i>'; // Pencil icon
  editBtn.className = "edit-btn";
  editBtn.onclick = function () {
    const newText = prompt("Edit your task:", span.innerText);
    if (newText !== null && newText !== "") {
      span.innerText = newText;
    }
  };
  li.appendChild(editBtn);

  // --- Create Delete Button with Icon ---
  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = '<i class="fas fa-trash"></i>'; // Trash icon
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function () {
    taskList.removeChild(li);
  };
  li.appendChild(deleteBtn);

  // Add the new list item to the main list
  taskList.appendChild(li);

  // Clear the input field
  taskInput.value = "";
}
