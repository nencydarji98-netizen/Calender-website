
// =================================
// CALENDAR
// =================================

// Start from December 2026

let year = 2026;
let month = 11;


// Generate calendar

function generateCalendar() {

    // Find the weekday of the first day
    let firstDay = new Date(year, month, 1).getDay();


    // Find total days in the month
    let totalDays = new Date(year, month + 1, 0).getDate();


    // Get month name
    let monthName = new Date(year, month, 1).toLocaleString(
        "default",
        { month: "long" }
    );


    // Display month and year
    document.getElementById("monthYear").innerText =
        monthName + " " + year;


    // Get calendar container
    let calendar = document.getElementById("calendarDates");

    calendar.innerHTML = "";


    // Create empty spaces
    for (let i = 0; i < firstDay; i++) {

        let empty = document.createElement("div");

        calendar.appendChild(empty);

    }


    // Create date boxes
    for (let day = 1; day <= totalDays; day++) {

        let dateBox = document.createElement("div");

        dateBox.innerText = day;


        // Highlight today's date
        let today = new Date();

        if (
            day === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {

            dateBox.classList.add("today");

        }


        calendar.appendChild(dateBox);

    }

}



// =================================
// CHANGE MONTH
// =================================

function changeMonth(direction) {

    month = month + direction;


    // Move to next year
    if (month > 11) {

        month = 0;
        year++;

    }


    // Move to previous year
    if (month < 0) {

        month = 11;
        year--;

    }


    generateCalendar();

}



// =================================
// TO DO LIST
// =================================


// Load saved tasks

let tasks = JSON.parse(
    localStorage.getItem("myTasks") || "[]"
);


// Add new task

function addTask() {

    let input = document.getElementById("todoInput");

    let taskName = input.value.trim();


    if (taskName === "") {

        alert("Please enter a task!");

        return;

    }


    let task = {

        id: Date.now(),

        name: taskName,

        completed: false

    };


    tasks.push(task);

    saveTasks();

    input.value = "";

    displayTasks();

}



// Save tasks

function saveTasks() {

    localStorage.setItem(
        "myTasks",
        JSON.stringify(tasks)
    );

}



// Display tasks

function displayTasks() {

    let taskList = document.getElementById("taskList");

    taskList.innerHTML = "";


    tasks.forEach(function(task) {

        let li = document.createElement("li");


        // Check completed task

        if (task.completed) {

            li.classList.add("completed");

        }


        // Checkbox

        let checkbox = document.createElement("input");

        checkbox.type = "checkbox";

        checkbox.checked = task.completed;


        checkbox.onchange = function() {

            task.completed = checkbox.checked;

            saveTasks();

            displayTasks();

        };


        // Task name

        let span = document.createElement("span");

        span.innerText = task.name;


        // Delete button

        let deleteButton = document.createElement("button");

        deleteButton.innerText = "❌";


        deleteButton.onclick = function() {

            tasks = tasks.filter(function(item) {

                return item.id !== task.id;

            });

            saveTasks();

            displayTasks();

        };


        // Add elements to list

        li.appendChild(checkbox);

        li.appendChild(span);

        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

}



// =================================
// NOTES
// =================================


// Load saved notes

let savedNote = localStorage.getItem("myNote") || "";

let noteInput = document.getElementById("noteInput");

noteInput.value = savedNote;


// Save notes automatically

noteInput.addEventListener("input", function() {

    localStorage.setItem("myNote", noteInput.value);

    document.getElementById("saveMessage").innerText =
        "♡ Your notes are saved!";

});



// =================================
// START EVERYTHING
// =================================

generateCalendar();

displayTasks();
