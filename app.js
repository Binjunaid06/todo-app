document.addEventListener("DOMContentLoaded", () => {
  const input = document.querySelector(".todo-input");
  const addBtn = document.querySelector(".todo-add");
  const list = document.querySelector(".todo-list");

  function addTask() {
    const value = input.value.trim();
    if (value === "") return;

    const li = document.createElement("li");
    li.className = "todo-item";

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = value;

    const actions = document.createElement("div");
    actions.className = "todo-actions";

    const editBtn = document.createElement("button");
    editBtn.className = "btn btn-edit";
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editTask(li, span, editBtn);

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-delete";
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => li.remove();

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    list.appendChild(li);
    input.value = "";
  }

  function editTask(li, span, editBtn) {
    const currentText = span.textContent;
    const inputField = document.createElement("input");
    inputField.type = "text";
    inputField.value = currentText;
    inputField.className = "todo-input";

    const saveBtn = document.createElement("button");
    saveBtn.className = "btn btn-edit";
    saveBtn.textContent = "Save";

    saveBtn.onclick = () => {
      span.textContent = inputField.value;
      li.replaceChild(span, inputField);
      li.querySelector(".todo-actions").replaceChild(editBtn, saveBtn);
    };

    li.replaceChild(inputField, span);
    li.querySelector(".todo-actions").replaceChild(saveBtn, editBtn);
  }

  addBtn.addEventListener("click", addTask);
  input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
  });
});
