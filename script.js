let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

let currentFilter = 'all';

const taskinput = document.getElementById("taskinput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

function renderTasks(){
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if(currentFilter === "active")
            return !task.completed;

        if(currentFilter === "completed")
            return task.completed;

        return true;

        
    })

    filteredTasks.forEach(task =>{

        const li = document.createElement("li");

        li.innerHTML = `
        <span class="${task.completed ? 'completed' : ''}">
            ${task.text}
            </span>

            <div class="task-buttons">

            <button class="complete" 
            onclick="toggleComplete(${task.id})">
                </button>


                <button class="edit"
                onclick="editTask(${task.id})">
                    Edit
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });

    saveTasks();
    }

    addBtn.addEventListener("click",()=>{

        const text = taskinput.ariaValueMax.trim();

        if(text === "")
            return;

        tasks.push({
            id:Date.now(),
            text,
            completed:false
        });

        taskinput.value ="";

        renderTasks();
    });

    function deleteTask(id){

        tasks = tasks.filter(task => task.id !==id);

        renderTasks();
    }

    function toggleComplete(id){

        tasks = tasks.map(task =>{
            if(task.id === id){
                return{
                    ...task,
                    completed:!task.completed
                };
            }
            return task;
        })
        renderTasks();
    }

    function editTasks(id){

        let task = tasks.find(tasks => task.id===id);
        let updatedText = prompt("Edit Task", task.text);
        if(updatedText){

            task.text = updatedText;

            renderTasks();
        }
    }

    filterBtns.forEach(btn =>{

        btn.addEventListener("click",()=>{

            document
            .querySelector(".active")
            .classList
            .remove("active")

            btn.classList.add("active");

            currentFilter = btn.dataset.filter;

            renderTasks();
        });
    });

    renderTasks();