function editTask(index) {
  const list = document.getElementById("list");
  const li = list.children[index];
  const next = prompt("Edit task:", li.textContent);
  if (next !== null) li.textContent = next;
}
