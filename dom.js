const dom = {
  todoForm: document.querySelector(".todo-form"),
  todoInput: document.querySelector(".todo-input"),
  todoList: document.querySelector(".todo-list"),
  todoSubmit: document.querySelector(".todo-submit"),

  createTodoItem: (todoText) => {
    const todoItem = document.createElement("li");
    const editButton = document.createElement("button");
    const removeButton = document.createElement("button");

    todoItem.innerHTML = `<span>${todoText}</span>`;
    editButton.innerText = "✏️";
    removeButton.innerText = "❌";

    todoItem.appendChild(editButton);
    todoItem.appendChild(removeButton);
    return todoItem;
  },

  renderTodoItem: (item) => {
    dom.todoList.appendChild(item);
  },

  clearInput: () => {
    dom.todoInput.value = "";
  },

  setEditingMode: (text) => {
    dom.todoSubmit.innerText = "Edit Todo";
    dom.todoInput.value = text;
    dom.todoInput.focus();
  },

  setAddingMode: () => {
    dom.todoSubmit.innerText = "Add Todo";
    dom.todoInput.value = "";
  }
};
