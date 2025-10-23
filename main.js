const input = document.getElementById("task-input");
    const addBtn = document.getElementById("add-btn");
    const list = document.getElementById("task-list");
    

    // Load from localStorage
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    function renderTasks() {
      list.innerHTML = "";
      tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.innerHTML = `
          <span class="${task.completed ? "completed" : ""}">${task.text}</span>
          <div>
            <button title='done' class="complete-btn" onclick="toggleTask(${index})">✔</button>
            <button title='delete' class="delete-btn" onclick="deleteTask(${index})">❌</button>
          </div>
        `;
        list.appendChild(li);
      });
      localStorage.setItem("tasks", JSON.stringify(tasks));
    }



  
    addBtn.addEventListener("click", () => {
      if (input.value.trim() !== "") {
        tasks.push({ text: input.value, completed: false });
        input.value = "";
        renderTasks();
      }
    });

    function toggleTask(index) {
      tasks[index].completed = !tasks[index].completed;
      renderTasks();
    }

    function deleteTask(index) {
      tasks.splice(index, 1);
      renderTasks();
    }

    renderTasks();