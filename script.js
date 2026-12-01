// ========== Select elements from the page ==========
const timerTab = document.getElementById("timer-tab");
const tasksTab = document.getElementById("tasks-tab");
const timerSection = document.getElementById("timer-section");
const tasksSection = document.getElementById("tasks-section");

const durationSelect = document.getElementById("duration");
const timeDisplay = document.getElementById("time");
const ring = document.getElementById("ring");
const startButton = document.getElementById("start-button");
const resetButton = document.getElementById("reset-button");
const timerMessage = document.getElementById("timer-message");

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskMessage = document.getElementById("task-message");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const clearButton = document.getElementById("clear-button");

// ========== Data ==========
let secondsLeft = 25 * 60;
let timerId = null; // null means the timer is not running
let tasks = []; // array of objects, like { name: "Read", done: false }

// ========== Tab functions ==========

// Shows one section and hides the other
function showTab(tabName) {
  const isTimer = tabName === "timer";

  // toggle(class, true) adds the class, toggle(class, false) removes it
  timerSection.classList.toggle("hidden", !isTimer);
  tasksSection.classList.toggle("hidden", isTimer);
  timerTab.classList.toggle("active", isTimer);
  tasksTab.classList.toggle("active", !isTimer);
}

// ========== Timer functions ==========

// RETURNS a value: turns seconds into text such as "04:09"
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return String(minutes).padStart(2, "0") + ":" + String(seconds).padStart(2, "0");
}

// Puts the time and progress ring on the page (no return value)
function updateTimeDisplay() {
  timeDisplay.textContent = formatTime(secondsLeft);

  const totalSeconds = Number(durationSelect.value) * 60;
  const percentDone = ((totalSeconds - secondsLeft) / totalSeconds) * 100;
  ring.style.setProperty("--progress", percentDone + "%");
}

// Stops the countdown
function stopTimer() {
  clearInterval(timerId);
  timerId = null;
  startButton.textContent = "Start";
}

// Runs once every second while the timer is on
function countDown() {
  secondsLeft = secondsLeft - 1;
  updateTimeDisplay();

  if (secondsLeft === 0) {
    stopTimer();
    timerMessage.textContent = "Time is up!";
  }
}

// Starts the timer, or pauses it if it is already running
function startOrPause() {
  if (timerId !== null) {
    stopTimer();
    timerMessage.textContent = "Paused.";
  } else if (secondsLeft > 0) {
    timerId = setInterval(countDown, 1000);
    startButton.textContent = "Pause";
    timerMessage.textContent = "Timer is running.";
  }
}

// Sets the timer back to the length chosen in the dropdown
function resetTimer() {
  stopTimer();
  secondsLeft = Number(durationSelect.value) * 60;
  timerMessage.textContent = "Ready when you are.";
  updateTimeDisplay();
}

// ========== Task functions ==========

// RETURNS a value: how many tasks are not finished yet
function countUnfinishedTasks() {
  const unfinished = tasks.filter((task) => !task.done);
  return unfinished.length;
}

// Redraws the task list from the array
function displayTasks() {
  taskList.innerHTML = ""; // remove the old list items

  tasks.forEach((task) => {
    const listItem = document.createElement("li");
    listItem.textContent = task.name;

    if (task.done) {
      listItem.classList.add("done");
    }

    listItem.tabIndex = 0; // lets keyboard users select the task
    listItem.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        listItem.click();
      }
    });

    // Clicking a task switches between done and not done
    listItem.addEventListener("click", () => {
      task.done = !task.done;
      displayTasks();
    });

    taskList.appendChild(listItem);
  });

  taskCount.textContent = "Tasks left: " + countUnfinishedTasks();
}

// Adds the typed task to the array
function addTask(event) {
  event.preventDefault(); // stop the page from reloading

  const name = taskInput.value.trim();

  if (name === "") {
    taskMessage.textContent = "Please type a task first.";
    return;
  }

  tasks.push({ name: name, done: false });
  taskInput.value = "";
  taskMessage.textContent = "Click a task to mark it as done.";
  displayTasks();
}

// Keeps only the unfinished tasks
function clearFinishedTasks() {
  tasks = tasks.filter((task) => !task.done);
  displayTasks();
}

// ========== Events ==========
timerTab.addEventListener("click", () => showTab("timer"));
tasksTab.addEventListener("click", () => showTab("tasks"));
durationSelect.addEventListener("change", resetTimer);
startButton.addEventListener("click", startOrPause);
resetButton.addEventListener("click", resetTimer);
taskForm.addEventListener("submit", addTask);
clearButton.addEventListener("click", clearFinishedTasks);

// ========== Run when the page loads ==========
updateTimeDisplay();
displayTasks();
