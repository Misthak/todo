const API_URL = 'http://localhost:5000/api/todos';

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// 1. Fetch and display all todos
async function fetchTodos() {
  try {
    const res = await fetch(API_URL);
    const todos = await res.json();
    renderTodos(todos);
  } catch (error) {
    console.error('Error fetching todos:', error);
  }
}

// Render todos to the DOM
function renderTodos(todos) {
  todoList.innerHTML = '';

  todos.forEach((todo) => {
    const li = document.createElement('li');

    const span = document.createElement('span');
    span.textContent = todo.text;
    span.className = `todo-text ${todo.completed ? 'completed' : ''}`;
    span.onclick = () => toggleTodo(todo._id);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.onclick = () => deleteTodo(todo._id);

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });
}

// 2. Add a new todo
todoForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;

  try {
    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    });
    todoInput.value = '';
    fetchTodos();
  } catch (error) {
    console.error('Error adding todo:', error);
  }
});

// 3. Toggle completed status
async function toggleTodo(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
    });
    fetchTodos();
  } catch (error) {
    console.error('Error updating todo:', error);
  }
}

// 4. Delete a todo
async function deleteTodo(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });
    fetchTodos();
  } catch (error) {
    console.error('Error deleting todo:', error);
  }
}

// Load todos when page opens
fetchTodos();