const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("adButton");
const taskList = document.getElementById("taskList");

//Event tambah tugas
addBtn.addEventListener("click", function () {
  const taskText = taskInput.value.trim();

  if (taskText !== "") {
    const li = document.createElement("li");
    li.textContent = taskText;

    //tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.style.marginLeft = "10px";
    deleteBtn.addEventListener("click", () => {
      li.remove();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);
    taskInput.value = ""

    
  }else{
    const li = document.createElement("li")
    li.textContent = 'data tidak boleh kosong'
    taskList.appendChild(li)
    setTimeout(()=> {
        li.remove()
    }, 3000);
  }
});
