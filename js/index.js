const todoInput = document.querySelector('.todo-input');
const todoButton = document.querySelector('.todo-button');
const todoList = document.querySelector('.todolist')
const filterOption = document.querySelector('.filter-todos')

todoButton.addEventListener('click', addTodo);
todoList.addEventListener('click', checkremove);
filterOption.addEventListener('click', filterTodos);
document.addEventListener("DOMContentLoaded", getLocalTodos);

function addTodo(e) {
    e.preventDefault()
    // alert('ok')
    const todoDiv = document.createElement('div')
    todoDiv.classList.add("todo");
    const newTodo = `
    <li>${todoInput.value}</li>
    <span><i class="fas fa-check-square"></i></span>
    <span><i class="fas fa-trash-alt"></i></span>`
    todoDiv.innerHTML = newTodo

    todoList.appendChild(todoDiv);

    saveLocalTodos(todoInput.value);


    todoInput.value = "";
}

function checkremove(e) {

    // console.log(e.target.classList)
    const cl = [...e.target.classList]
    // console.log(cl)
    const item = e.target
    // console.log(item.parentElement.parentElement)
    if (cl[1] === "fa-check-square") {
        const todo = item.parentElement.parentElement;
        todo.classList.toggle("completed");
    } else if (cl[1] === "fa-trash-alt") {
        const todo = item.parentElement.parentElement;
        removeLocalTodos(todo) ;
        todo.remove();
    }
}

function filterTodos(e) {
    // console.log(e.target.value)
    // console.log(todoList.childNodes)
    const todos = [...todoList.childNodes]
    todos.forEach(function (todo) {
        switch (e.target.value) {
            case "all":
                todo.style.display = "flex";
                break;
            case "completed":
                if (todo.classList.contains("completed")) {
                    todo.style.display = "flex";
                } else {
                    todo.style.display = "none";
                }
                break;
            case "uncompleted":
                if (!todo.classList.contains("completed")) {
                    todo.style.display = "flex";
                } else {
                    todo.style.display = "none";
                }
                break;


        }
    })
}

function saveLocalTodos(todo) {
    let savedTodos = localStorage.getItem('todos')
        ? JSON.parse(localStorage.getItem('todos'))
        : [];

    savedTodos.push(todo);

    localStorage.setItem("todos", JSON.stringify(savedTodos));
}

function getLocalTodos() {
    let savedTodos = localStorage.getItem('todos')
        ? JSON.parse(localStorage.getItem('todos'))
        : [];

    savedTodos.forEach(function (t) {
        const todoDiv = document.createElement('div')
        todoDiv.classList.add("todo");
        const newTodo = `
    <li>${t}</li>
    <span><i class="fas fa-check-square"></i></span>
    <span><i class="fas fa-trash-alt"></i></span>`
        todoDiv.innerHTML = newTodo

        todoList.appendChild(todoDiv);
    })
}

function removeLocalTodos(todo){
    // console.log(todo.children[0].innerHTML);
    let savedTodos = localStorage.getItem('todos')
        ? JSON.parse(localStorage.getItem('todos'))
        : [];
    
    const filter = savedTodos.filter(function(t){
        return t !== todo.children[0].innerHTML
    })

    console.log(filter);
    
    localStorage.setItem('todos' , JSON.stringify(filter)) ;    
}


for()