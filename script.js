const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');
function addTask() {
  if (inputBox.value === ''){
    alert("You must write something!");
  } else {
    const li = document.createElement('li');
    li.textContent = inputBox.value;
    listContainer.appendChild(li);
    inputBox.value = ''; // Clear the input box after adding the task
  }
    
  // Add event listener for checking off tasks
  li.addEventListener('click', function() {
    li.classList.toggle('checked');
  });
}