
const readline = require("readline");
const fs = require("fs");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function getInput(question) {
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      resolve(answer);
    });
  });
}


// ---------------- Todo list ----------------

async function toDoList() {
  const option = await getInput(`
    What do you want to do?

    1.Add the Task
    2.Read all Tasks
    3.Update the Task
    4.Delete the Task
    5.Exit

    Choose the option number:
  `);

  switch (option) {
    case "1": {
      console.log("----------- Adding Task ------------------");
      await addTaskHandeling();
      toDoList();
      return;
    }

    case "2": {
      console.log("----------- Reading Tasks ------------------");
      readTasks();
      toDoList();
      return;
    }

    case "3": {
      console.log("----------- Updating Task ------------------");
      await updateTask();
      toDoList();
      return;
    }

    case "4": {
      console.log("----------- Deleting Task ------------------");
      await deleteTask()
      toDoList();
      return;
    }

    case "5": {
      console.log("Good bye tata");
      rl.close();
      return;
    }

    default: {
      console.log("Invalid option choose correct option");
      toDoList();
      return;
    }
  }
}


// ---------------- Data Folder and File ----------------

const folderPath = "./data";
const filePath = "./data/Tasks.json";

function isFileFolder() {
  try {
    if (!fs.existsSync(folderPath)) {
      console.log("Data folder not found. Creating folder...");
      fs.mkdirSync(folderPath);
      console.log("Folder created successfully 🗂️");
    }

    fileCreation();

  } catch (error) {
    console.log("Something went wrong:", error.message);
  }
}

function fileCreation() {
  if (!fs.existsSync(filePath)) {
    console.log("Tasks.json not found. Creating file...");
    fs.writeFileSync(filePath, "[]", "utf8");
    console.log("File created successfully 📄");
  }
}


// -------------------- Option Functions -------------------

// Option 1 - Add the Task

async function addTaskHandeling() {
  isFileFolder();

  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const newTaskTitle = await getInput("Enter the task title: ");

  data.push({
    id: data.length + 1,
    title: newTaskTitle,
    isComplete: false
  });

  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

  console.log("New task is added successfully ✅");
}


// Option 2 - Read All Tasks

function readTasks() {
  isFileFolder();

  const data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  console.log(`The file contains ${data.length} Task(s)\n`);

  data.forEach((task) => {
    console.log(`${task.id}. Title: ${task.title}
   isComplete: ${task.isComplete}`);

    console.log(" ");
  });
}


// Option 3 - Update Task

async function updateTask() {
  readTasks();

  let updatingData;

  do {
    const updatingId = Number(
      await getInput("Enter the number/id of a task to update: ")
    );

    let data = JSON.parse(fs.readFileSync(filePath, "utf8"));

    updatingData = data.find((task) => task.id === updatingId);

    if (updatingData) {
      let option;

      do {
        option = Number(await getInput(`
What do you want to update?
1. Title
2. isComplete

Choose 1 or 2: `));

        switch (option) {
          case 1: {
            const newTitle = await getInput("Enter new title: ");

            data = data.map((task) => {
              if (task.id === updatingId) {
                return {
                  ...task,
                  title: newTitle
                };
              }

              return task;
            });

            fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

            console.log("New task title was changed ✅");
            break;
          }

          case 2: {
            const newStatus = await getInput(
              "Enter the status of completion (true / false): "
            );

            if (newStatus === "true" || newStatus === "false") {
              data = data.map((task) => {
                if (task.id === updatingId) {
                  return {
                    ...task,
                    isComplete: newStatus === "true"
                  };
                }

                return task;
              });

              fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

              console.log("New task status was changed ✅");
            } else {
              console.log("Please enter true or false ❌");
            }

            break;
          }

          default: {
            console.log("Please enter a correct option ‼️");
            break;
          }
        }

      } while (option !== 1 && option !== 2);

      return;

    } else {
      console.log(" ");
      console.log("Please enter correct ID ‼️");
    }

  } while (!updatingData);
}


async function deleteTask() {
  readTasks();

  const deletingId = +await getInput(
    "Enter the number/id of a task you want to delete: "
  );

  let data = JSON.parse(fs.readFileSync(filePath, "utf8"));

  const deletingData = data.find((task) => task.id === deletingId);

  if (deletingData) {
    data = data.filter((task) => task.id !== deletingId);

    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));

    console.log("Deletion was successful ✅");

    console.log("Here is the new data 👇");
    readTasks();
  } else {
    console.log("Please enter a correct task ID ❌");
  }

  console.log("--------------------------------------");
}

// ---------------- Start Todo List ----------------

toDoList();
