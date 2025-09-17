



var AddBtn = document.querySelector("#AddBtn");
var todoListUlBox = document.querySelector(".todo-list");
var inp = document.querySelector("#inputBtn");
var toggle = document.getElementById("ToggleBtn");
var body = document.querySelector(".container");

// Theme toggle
toggle.addEventListener("click", function () {
    this.classList.toggle("fa-sun");
    if (this.classList.toggle("fa-moon")) {
        body.style.background = "white";
        body.style.color = "black";
    } else {
        body.style.background = "black";
        body.style.color = "white";
    }
    body.style.transition = "1s";
});


// Add todo on Enter key press
inp.addEventListener("keyup", function (e) {
    if (e.key == "Enter" && inp.value !== '') {
        addTodoItem(inp.value);
        inp.value = "";
    } else if (e.key == "Enter") {
        alert("Empty input will not work. Please write something.");
    }
});

// Add todo on Add button click
AddBtn.addEventListener("click", function () {
    if (inp.value !== "") {
        addTodoItem(inp.value);
        inp.value = "";
    } else {
        alert("Empty input will not work. Please write something.");
    }
});



// Function to add todo item
function addTodoItem(text) {
    var listItem = document.createElement("li");
    listItem.classList.add("todo-item");
    listItem.innerHTML = `<span>${text}</span>
                          <i class="fa-solid fa-trash"></i>`;

    // Toggle color on click
    listItem.addEventListener("click", function () {
        listItem.classList.toggle("liColorChange");
    });

    // Delete item on trash icon click
    listItem.querySelector("i").addEventListener("click", function () {
        listItem.remove();
    });

    todoListUlBox.appendChild(listItem);
}
