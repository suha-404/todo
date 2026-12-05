
// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");

// Function to add a new task
function addTask() {

    // Get the input value
    const taskText = taskInput.value.trim();

    // Check if input is empty
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create a new list item
    const li = document.createElement("li");

    // Create task text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Mark task as completed when clicked
    span.addEventListener("click", function() {
        span.classList.toggle("completed");
    });

    // Create delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-button");

    // Delete task when button is clicked
    deleteButton.addEventListener("click", function() {
        li.remove();
        updateTaskCount();
    });

    // Add elements to list item
    li.appendChild(span);
    li.appendChild(deleteButton);

    // Add list item to task list
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";

    // Update task counter
    updateTaskCount();
}

// Function to update task count
function updateTaskCount() {

    const totalTasks = taskList.children.length;

    taskCount.textContent = "You have " + totalTasks + " tasks";
}

// Add task when button is clicked
addButton.addEventListener("click", addTask);

// Add task when Enter key is pressed
taskInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});
