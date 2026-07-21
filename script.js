// Elementos del DOM
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');
const taskCount = document.getElementById('taskCount');

// Array para almacenar las tareas
let tasks = [];

// Cargar tareas del localStorage al iniciar
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    updateTaskCount();
});

// Event listener para el botón Agregar
addBtn.addEventListener('click', addTask);

// Event listener para Enter en el input
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

// Función para agregar una tarea
function addTask() {
    const taskText = taskInput.value.trim();

    // Validar que el input no esté vacío
    if (taskText === '') {
        taskInput.focus();
        return;
    }

    // Crear objeto de tarea
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    // Agregar a el array
    tasks.push(task);

    // Guardar en localStorage
    saveTasks();

    // Limpiar input
    taskInput.value = '';
    taskInput.focus();

    // Actualizar la vista
    renderTasks();
    updateTaskCount();
}

// Función para renderizar todas las tareas
function renderTasks() {
    taskList.innerHTML = '';

    if (tasks.length === 0) {
        taskList.innerHTML = '<div class="empty-state"><p>No hay tareas. ¡Añade una para empezar!</p></div>';
        return;
    }

    tasks.forEach(task => {
        const taskItem = document.createElement('li');
        taskItem.className = `task-item ${task.completed ? 'completed' : ''}`;
        taskItem.innerHTML = `
            <div class="checkbox"></div>
            <span class="task-text">${escapeHtml(task.text)}</span>
            <button class="delete-btn">Eliminar</button>
        `;

        // Event listener para marcar como completada
        taskItem.querySelector('.checkbox').addEventListener('click', () => {
            toggleTaskComplete(task.id);
        });

        // Event listener para eliminar
        taskItem.querySelector('.delete-btn').addEventListener('click', () => {
            deleteTask(task.id);
        });

        taskList.appendChild(taskItem);
    });
}

// Función para marcar/desmarcar tarea como completada
function toggleTaskComplete(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );

    saveTasks();
    renderTasks();
    updateTaskCount();
}

// Función para eliminar una tarea
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
    updateTaskCount();
}

// Función para actualizar el contador de tareas
function updateTaskCount() {
    const pendingCount = tasks.filter(task => !task.completed).length;
    taskCount.textContent = pendingCount;
}

// Función para guardar tareas en localStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Función para cargar tareas del localStorage
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
        renderTasks();
    }
}

// Función para escapar caracteres HTML (prevenir XSS)
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, char => map[char]);
}
