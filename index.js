let task = "Покормить кота";
let completedTaskCount = 0;

function showTask(task) {
  if (!task) {
    console.log("Задача отсутствует");
  } else {
    console.log(task);
  }
}

showTask(task);

function setTask(taskDescription) {
  if (task) {
    console.log("Не могу добавить задачу, завершите или удалите предыдущую");
  } else {
    task = taskDescription;
  }

  console.log(task);
}

setTask("Помыть пол");

const completeTask = () => {
  if (!task) {
    console.log("Задача отсутствует");
  } else {
    task = "";
    completedTaskCount++;
  }
  console.log(task, completedTaskCount);
}

completeTask();

const deleteTask = function () {
  if (!task) {
    console.log("Задача отсутствует");
  } else {
    task = "";
  }

  console.log("Задача удалена", task);
};
deleteTask();
