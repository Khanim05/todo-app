document.addEventListener("DOMContentLoaded", () => {

    let input = document.querySelector(".input");
    let form = document.querySelector('form');
    let list = document.querySelector(".list");

    form.addEventListener("submit", createTodo);

    let refreshTodos = JSON.parse(localStorage.getItem("todo") || "[]");
    refreshTodos.forEach(element => {
        createTodoFromStorage(element)
    });

    function createTodo(e) {
        e.preventDefault();

        if (!input.value.trim()) {
            return;

        }

        addTodoToUI(input.value);
        addTodoToStorage(input.value);

        input.value=""
    }
    function addTodoToUI(values) {
        let listItem = document.createElement("li");
        listItem.classList.add("list-item");

        let text = document.createElement("p");
        text.classList.add("text");
        text.textContent = values
        
        let settings = document.createElement("div");
        settings.classList.add("settings");

        let delIcon = document.createElement("div");
        delIcon.classList.add("del-icon");

        let deleteIcon = document.createElement("i");
        deleteIcon.classList.add("fa-solid", "fa-trash", "delete");

        let editIcon = document.createElement("div");
        editIcon.classList.add("edit-icon");

        let edit = document.createElement("i");
        edit.classList.add("fa-solid", "fa-pen-to-square", "edit")

        editIcon.appendChild(edit);
        delIcon.appendChild(deleteIcon);
        settings.append(delIcon, editIcon);
        listItem.append(text, settings);
        list.appendChild(listItem);

        delIcon.addEventListener("click", (e) => {
            let parentElement = e.target.closest(".list-item");
            parentElement.remove()
            updateStorage();
        })

        editIcon.addEventListener("click", (e) => {
            let parentElement = e.target.closest(".list-item");
            let currentText = parentElement.querySelector(".text")
            input.value = currentText.textContent;

            form.removeEventListener("submit", createTodo);
            form.addEventListener("submit", editHandle);
            function editHandle(e) {
                e.preventDefault()
                currentText.textContent = input.value;
                input.value = ""

                form.addEventListener("submit", createTodo);
                form.removeEventListener("submit", editHandle);
                updateStorage();
            }




        })

    }
    
    let clear = document.querySelector(".clear");
    
    clear.addEventListener("click", clearAll);
    function clearAll(e) {
        e.preventDefault();
        let allListItem = document.querySelectorAll(".list-item")
        allListItem.forEach(Element => {
            Element.remove();
        });
        updateStorage();
    }
    function addTodoToStorage(textValue) {
        let todoData = JSON.parse(localStorage.getItem("todo") || "[]");
        todoData.push(textValue)
        localStorage.setItem("todo", JSON.stringify(todoData));
    }
    function createTodoFromStorage(textValue) {
        addTodoToUI(textValue)
    }

    function updateStorage() {
        let allTexts = [...document.querySelectorAll(".list-item .text")].
            map(el => el.textContent);

        localStorage.setItem("todo", JSON.stringify(allTexts))

    }
}
)




