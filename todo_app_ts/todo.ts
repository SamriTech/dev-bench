export {};

interface Todo {
  id: number;
  task: string;
  completed: boolean;
}

let todos: Todo[] = [];
let nextId = 1;

function addTodo(task: string): void {
  const newTodo: Todo = {
    id: nextId++,
    task,
    completed: false,
  };
  todos.push(newTodo);
  console.log("Added:", newTodo);
}


function removeTodo(id: number): void {
  todos = todos.filter(todo => todo.id !== id);
  console.log("Removed todo with id:", id);
}

function displayTodos(): void {
  console.log("Todo List:");

  todos.forEach(todo => {
    console.log(`${todo.id}. ${todo.task} - ${todo.completed ? "Done" : "Pending"}`);
  });
}

addTodo("Learn TypeScript");
addTodo("Build Todo App");

displayTodos();

removeTodo(1);

displayTodos();
