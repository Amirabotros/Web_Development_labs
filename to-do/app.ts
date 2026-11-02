// Define interface for a Todo item
interface Todo {
    id: number;
    text: string;
    completed: boolean;
}

// State management
let todos: Todo[] = [
    { id: 1, text: "See Lecture", completed: false },
    { id: 2, text: "Solve assignment", completed: false }
];

let currentFilter: string = "all";

// DOM Element references
const todoInput = document.getElementById("todoInput") as HTMLInputElement;
const addBtn = document.getElementById("addBtn") as HTMLButtonElement;
const todoList = document.getElementById("todoList") as HTMLUListElement;
const itemsLeft = document.getElementById("itemsLeft") as HTMLElement;
const clearCompletedBtn = document.getElementById("clearCompletedBtn") as HTMLButtonElement;
const clearAllBtn = document.getElementById("clearAllBtn") as HTMLButtonElement;
const filterBtns = document.querySelectorAll(".filter-btn");

// Function to render todos based on current filter
function renderTodos(): void {
    todoList.innerHTML = "";

    // Filter array using ES6 filter method
    const filteredTodos = todos.filter((todo: Todo) => {
        if (currentFilter === "active") return !todo.completed;
        if (currentFilter === "completed") return todo.completed;
        return true;
    });

    filteredTodos.forEach((todo: Todo) => {
        const li = document.createElement("li");
        if (todo.completed) li.classList.add("completed");

        const leftDiv = document.createElement("div");
        leftDiv.className = "task-left";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;
        checkbox.addEventListener("change", () => toggleTodo(todo.id));

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = todo.text;

        // Double-click to edit feature
        span.addEventListener("dblclick", () => makeEditable(span, todo.id));

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.innerHTML = "🗑";
        deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

        li.appendChild(leftDiv);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });

    // Update items left count using ES6 filter
    const activeCount = todos.filter(t => !t.completed).length;
    itemsLeft.textContent = `${activeCount} item${activeCount === 1 ? '' : 's'} left`;
}

// Add a new todo
function addTodo(): void {
    const text = todoInput.value.trim();
    if (text === "") return;

    const newTodo: Todo = {
        id: Date.now(),
        text: text,
        completed: false
    };

    todos.push(newTodo);
    todoInput.value = "";
    renderTodos();
}

// Toggle completion status
function toggleTodo(id: number): void {
    todos = todos.map(todo => 
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    renderTodos();
}

// Delete individual todo
function deleteTodo(id: number): void {
    todos = todos.filter(todo => todo.id !== id);
    renderTodos();
}

// Edit todo inline on double click
function makeEditable(span: HTMLElement, id: number): void {
    const currentText = span.textContent || "";
    const input = document.createElement("input");
    input.type = "text";
    input.value = currentText;
    input.className = "edit-input";
    
    const parent = span.parentNode;
    if (!parent) return;
    
    parent.replaceChild(input, span);
    input.focus();

    input.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter") {
            const updatedText = input.value.trim();
            if (updatedText !== "") {
                todos = todos.map(t => t.id === id ? { ...t, text: updatedText } : t);
            }
            renderTodos();
        }
    });

    input.addEventListener("blur", () => {
        renderTodos();
    });
}

// Event Listeners
addBtn.addEventListener("click", addTodo);
todoInput.addEventListener("keydown", (e: KeyboardEvent) => {
    if (e.key === "Enter") addTodo();
});

filterBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
        filterBtns.forEach(b => b.classList.remove("active"));
        const target = e.target as HTMLElement;
        target.classList.add("active");
        currentFilter = target.getAttribute("data-filter") || "all";
        renderTodos();
    });
});

clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter(t => !t.completed);
    renderTodos();
});

clearAllBtn.addEventListener("click", () => {
    todos = [];
    renderTodos();
});

// Initial render
renderTodos();