// Get references to DOM elements
let taskInput = document.getElementById("task-input");
let addTaskBtn = document.getElementById("add-task-btn");
let taskList = document.getElementById("task-list");

// This array stores all task objects (our application state)
let tasks = [];

// Adds a new task to the array
function addTask() {    
    const trimmedInput = taskInput.value.trim();

    // Prevent empty tasks
    if (trimmedInput === "") {
        return;
    }

    // Create a new task object
    tasks.push({
        id: Date.now(),          // Unique ID
        text: trimmedInput,      // Task text
        completed: false         // Completion status
    });

    // Clear input field
    taskInput.value = "";

    // Re-render the task list
    renderTasks();
}

// Deletes a task by filtering it out of the array
function deleteTask(taskID) {
    tasks = tasks.filter(function(task){
        return task.id !== taskID;
    });

    renderTasks();
}

// Toggles the completed status of a task
function toggleTask(taskID) {
    tasks = tasks.map(function(task) {
        if (task.id === taskID) {
            return {
                ...task,
                completed: !task.completed
            };
        }
        return task;
    });

    renderTasks();
}

// Renders all tasks to the screen
function renderTasks() {

    // Clear the list before rebuilding it
    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        // Create list item (row)
        const li = document.createElement("li");
        li.classList.add("task-item");

        // Create span for task text
        const span = document.createElement("span");
        span.textContent = task.text;

        // Apply completed style if needed
        if (task.completed) {
            span.classList.add("completed");
        }

        // Clicking anywhere on the row toggles completion
        li.addEventListener("click", function() {
            toggleTask(task.id);
        });

        // Create delete button
        const delButton = document.createElement("button");
        delButton.textContent = "Delete";
        delButton.classList.add("delete-btn");

        // Prevent row click when deleting
        delButton.addEventListener("click", function(event){
            event.stopPropagation(); // stops row toggle
            deleteTask(task.id);
        });

        // Add elements to row
        li.appendChild(span);
        li.appendChild(delButton);

        // Add row to task list
        taskList.appendChild(li);
    });
}

// Event listeners
addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});