// Save the reference to text-field into a variable.
const itemInput = document.querySelector('.item-input');

// Save the reference to new-item button into a variable.
const addButton = document.querySelector('.add-btn');

// Save the reference to unordered or ordered list into a variable.
const itemList = document.querySelector('.item-list');

// Save the reference to paragraph for feedback.
const feedback = document.querySelector('.feedback');

// Start function addItem.
function addItem() {
  // Create list-item and store output in a variable.
  const listItem = document.createElement('li');

  // Check if user entered the value in input text-field.
  if (itemInput.value.trim() !== '') {
    // Use textContent property on created list-item
    // and assign it with the value of the text written in the text-field
    listItem.textContent = itemInput.value.trim();

    // Append list item to unordered list.
    itemList.appendChild(listItem);

    // Clear a feedback-message.
    feedback.textContent = '';

    // Clear the text-field.
    itemInput.value = '';

    // Put the cursor back to text-field
    itemInput.focus();
  } else {
    // Print the message nothing entered in the paragraph "feedback"
    feedback.textContent = 'Nothing entered!';
    itemInput.focus();
  }
}
// End function addItem.

// Register your function addItem for click event on button.
addButton.addEventListener('click', addItem);