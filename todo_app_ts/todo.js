"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var todos = [];
var nextId = 1;
function addTodo(task) {
    var newTodo = {
        id: nextId++,
        task: task,
        completed: false,
    };
    todos.push(newTodo);
    console.log("Added:", newTodo);
}
function removeTodo(id) {
    todos = todos.filter(function (todo) { return todo.id !== id; });
    console.log("Removed todo with id:", id);
}
function displayTodos() {
    console.log("Todo List:");
    todos.forEach(function (todo) {
        console.log("".concat(todo.id, ". ").concat(todo.task, " - ").concat(todo.completed ? "Done" : "Pending"));
    });
}
addTodo("Learn TypeScript");
addTodo("Build Todo App");
displayTodos();
removeTodo(1);
displayTodos();
