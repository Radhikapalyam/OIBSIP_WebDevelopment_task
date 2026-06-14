function updateCounts() {

    document.getElementById("totalTasks").innerText =
    document.querySelectorAll("#pendingList li, #completedList li").length;

    document.getElementById("pendingTasksCount").innerText =
    document.querySelectorAll("#pendingList li").length;

    document.getElementById("completedTasksCount").innerText =
    document.querySelectorAll("#completedList li").length;
}

function addTask() {

    let task =
    document.getElementById("taskInput").value.trim();

    let priority =
    document.getElementById("priority").value;

    if(task === ""){
        alert("Please Enter a Task");
        return;
    }

    let li = document.createElement("li");

    let now = new Date();

    li.innerHTML = `
        <h3>${task}</h3>

        <span class="priority ${priority.toLowerCase()}">
            ${priority}
        </span>

        <div class="date">
            📅 ${now.toLocaleString()}
        </div>

        <div class="taskBtns">

            <button class="completeBtn">
                ✔ Complete
            </button>

            <button class="editBtn">
                ✏ Edit
            </button>

            <button class="deleteBtn">
                🗑 Delete
            </button>

        </div>
    `;

    document.getElementById("pendingList")
    .appendChild(li);

    // Complete Button

    li.querySelector(".completeBtn")
    .onclick = function() {

        document.getElementById("completedList")
        .appendChild(li);

        this.remove();

        updateCounts();
    };

    // Edit Button

    li.querySelector(".editBtn")
    .onclick = function() {

        let taskTitle =
        li.querySelector("h3");

        let newTask = prompt(
            "Edit Task",
            taskTitle.innerText
        );

        if(newTask && newTask.trim() !== ""){
            taskTitle.innerText = newTask;
        }
    };

    // Delete Button

    li.querySelector(".deleteBtn")
    .onclick = function() {

        li.remove();

        updateCounts();
    };

    document.getElementById("taskInput").value = "";

    updateCounts();
}

// Search Function

function searchTasks() {

    let input =
    document.getElementById("searchInput")
    .value.toLowerCase();

    let tasks =
    document.querySelectorAll("li");

    tasks.forEach(task => {

        let text =
        task.innerText.toLowerCase();

        if(text.includes(input)){
            task.style.display = "block";
        }
        else{
            task.style.display = "none";
        }

    });
}