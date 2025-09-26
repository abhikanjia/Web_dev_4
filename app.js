// Select DOM elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Add task event
addBtn.addEventListener('click', function () {
    const taskText = taskInput.value.trim();
    if (taskText === '') return;

    // Create list item
    const li = document.createElement('li');
    li.className = 'todo-item';

    // Task text
    const span = document.createElement('span');
    span.className = 'todo-text';
    span.textContent = taskText;

    // Complete button
    const completeBtn = document.createElement('button');
    completeBtn.className = 'complete-btn';
    completeBtn.textContent = 'Complete';

    // Remove button
    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = 'Delete';

    // Add buttons and text to item
    li.appendChild(completeBtn);
    li.appendChild(span);
    li.appendChild(removeBtn);

    // Append to list
    todoList.appendChild(li);

    // Clear input
    taskInput.value = '';
});

// Event delegation for marking complete & removing
todoList.addEventListener('click', function (e) {
    if (e.target.classList.contains('remove-btn')) {
        const li = e.target.parentElement;
        todoList.removeChild(li);
    }
    if (e.target.classList.contains('complete-btn')) {
        const li = e.target.parentElement;
        li.classList.toggle('completed');
    }
});

// Allow pressing Enter key to add task
taskInput.addEventListener('keyup', function (e) {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});