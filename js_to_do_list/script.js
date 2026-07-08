function addTask(){
    let task = document.getElementById("taskInput").value;
    if (task === ""){
        alert("Please enter task")
        return;
    }

    let li = document.createElement("li");

    li.textContent= task;
    
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Detele";
    deleteButton.onclick= function(){
        li.remove();
        updateCounter();
    } 
    deleteButton.className = "deleteBtn"
    li.appendChild(deleteButton);


    let doneButton = document.createElement("button");
    doneButton.textContent= "Done";
    doneButton.onclick = function(){
        li.style.textDecoration= "line-through";
        li.style.color = "gray";
    }
    doneButton.className= "doneBtn"
    li.appendChild(doneButton);

    
    let list = document.getElementById("taskList");
    list.appendChild(li);
  

    document.getElementById("taskInput").value = "";
   }
