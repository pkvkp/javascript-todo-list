const events = {
  editMode: false,
  editItem: null,

  initialize: () => {
    dom.todoForm.addEventListener("submit", events.handleFormSubmit);
    dom.todoList.addEventListener("click", events.handleListClick);
  },

  handleFormSubmit: (event) => {
    event.preventDefault();
    const todoText = dom.todoInput.value.trim();

    if (todoText !== "") {
      if (events.editMode) {
        events.editItem.firstChild.textContent = todoText;
        dom.setAddingMode();
        events.editMode = false;
        events.editItem = null;
      } else {
        const newItem = dom.createTodoItem(todoText);
        dom.renderTodoItem(newItem);
      }
      dom.clearInput();
    } else {
      alert("Please enter a valid task");
    }
  },

  handleListClick: (event) => {
    const target = event.target;

    if (target.tagName === "BUTTON") {
      const todoItem = target.parentNode;
      if (target.innerText === "❌") {
        todoItem.remove();
      } else if (target.innerText === "✏️") {
        events.editMode = true;
        events.editItem = todoItem;
        dom.setEditingMode(todoItem.firstChild.textContent);
      }
    }
  }
};
