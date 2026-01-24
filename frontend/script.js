const API = "http://localhost:3000/api/tasks";

const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

document.addEventListener("DOMContentLoaded", loadTasks);

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = input.value.trim();
  if (!title) return;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  input.value = "";
  loadTasks();
});

async function loadTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  list.innerHTML = "";

  tasks.forEach(task => {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = task.title;

    const actions = document.createElement("div");
    actions.className = "actions";

    // ✅ EDIT (normal edit & save)
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = async () => {
      const newTitle = prompt("Edit task", task.title);
      if (!newTitle || newTitle.trim() === "") return;

      await fetch(`${API}/${task._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle })
      });

      loadTasks();
    };

    // ✅ DELETE (delete only selected task)
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = async () => {
      await fetch(`${API}/${task._id}`, {
        method: "DELETE"
      });

      loadTasks();
    };

    actions.append(editBtn, deleteBtn);
    li.append(span, actions);
    list.appendChild(li);
  });
}
