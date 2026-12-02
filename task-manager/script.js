const addTaskInput = document.getElementById("add-task-input");
const addTaskButton = document.getElementById("add-task-button");

const tasksList = [];

addTaskButton.addEventListener("click", () => {
  const taskText = addTaskInput.value.trim();
  if (taskText !== "") {
    tasksList.push(taskText);
  }
  addTaskInput.value = "";
});

let number = 2;
