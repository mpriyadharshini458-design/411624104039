const api = "http://localhost:3000/tasks";

// Add Task
async function addTask() {

    let task = document.getElementById("task").value.trim();

    if(task===""){
        alert("Enter Task");
        return;
    }

    await fetch(api,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            task:task
        })
    });

    document.getElementById("task").value="";

    displayTasks();
}

// Display Tasks
async function displayTasks(){

    let response = await fetch(api);

    let tasks = await response.json();

    let output="";

    tasks.forEach((t)=>{

        output+=`
        <div class="task">

            <span>${t.task}</span>

            <div>

                <button class="update"
                onclick="updateTask('${t._id}')">
                Update
                </button>

                <button class="delete"
                onclick="deleteTask('${t._id}')">
                Delete
                </button>

            </div>

        </div>
        `;
    });

    document.getElementById("taskList").innerHTML=output;
}

// Update Task
async function updateTask(id){

    let newTask = prompt("Update Task");

    if(newTask==null || newTask.trim()==""){
        return;
    }

    await fetch(api+"/"+id,{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({
            task:newTask
        })
    });

    displayTasks();
}

// Delete Task
async function deleteTask(id){

    if(confirm("Delete this task?")){

        await fetch(api+"/"+id,{
            method:"DELETE"
        });

        displayTasks();
    }
}

displayTasks();