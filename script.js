const inputBox = document.getElementById('todo-input');
const listContainer = document.getElementById('list-container');
function addTask() {
  if (inputBox.value === ''){
    alert("You must write something!");
  } else {
    const li = document.createElement('li');
    li.textContent = inputBox.value;
    listContainer.appendChild(li);
    inputBox.value = ''; // Clear the input box after adding the task
    const span = document.createElement('span');
    span.textContent = '\u00D7'; // Unicode for multiplication sign (×)
    span.className = 'delete';
    li.appendChild(span);
    saveData();
  }
}

// Improved delegated handler
listContainer.addEventListener('click', function onListClick(e) {
  const li = e.target.closest('li');
  if (li && listContainer.contains(li)) {
    // Click anywhere inside an <li> toggles checked
    li.classList.toggle('checked');
    // If the click was specifically on a delete control, remove the li
    if (e.target.closest('.delete') || e.target.matches('.delete')) {
      li.remove();
    }
    saveData();
  }
}, false);

function saveData(){
  localStorage.setItem('data', listContainer.innerHTML);
}
function showTasks() {
  listContainer.innerHTML = localStorage.getItem('data') || '';
}
showTasks();