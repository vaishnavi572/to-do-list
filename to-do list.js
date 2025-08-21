let button = document.querySelector("button");
let input = document.getElementById("texting");
let ul = document.getElementById("list");

button.addEventListener("click", (e) => {
    e.preventDefault(); // Prevent form from submitting and refreshing the page

    let taskText = input.value.trim();
    if (taskText === "") return; // Do nothing if input is empty

    // Create new list item
    let li = document.createElement("li");

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create label
    let label = document.createElement("label");
    label.appendChild(checkbox);
    label.append(" " + taskText);

    // Append to li
    li.appendChild(label);

    // Add li to the list
    ul.appendChild(li);

    // Clear input box
    input.value = "";
    
});
