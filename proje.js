const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

// ≈÷«›… „Â„…
addBtn.addEventListener('click', () => {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement('li');
    li.textContent = taskText;

    // “— «·Õ–›
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('deleteBtn');
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
    taskInput.value = '';
});

// Õ–› „Â„…
taskList.addEventListener('click', (e) => {
    if (e.target.classList.contains('deleteBtn')) {
        e.target.parentElement.remove();
    } else if (e.target.tagName === 'LI') {
        // ≈ﬂ„«· „Â„…
        e.target.classList.toggle('completed');
    }
});
