// Plain browser JS — no React, no require
let input = document.getElementById("taskInput");
let addbtn = document.getElementById("addbtn");
let tasklist = document.getElementById("tasklist"); 

addbtn.addEventListener("click", () => {
  let taskText = input.value.trim(); 
  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

 
  let li = document.createElement("li");
  li.innerHTML = `
    <span class="task">${taskText}</span>
    <button class="deleteBtn">Delete</button>
  `;

  
  li.querySelector(".task").addEventListener("click", () => {
    li.classList.toggle("completed");
  });

 
  li.querySelector(".deleteBtn").addEventListener("click", () => {
    li.remove();
  });


  tasklist.appendChild(li);

 
  input.value = "";
});
