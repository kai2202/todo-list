const inputBox = document.querySelector("input")
const listContainer = document.querySelector(".list")

function addTask() {
    const value = inputBox.value.trim()
    if (value === "") {
        alert("You must write something")
        return
    }

    const li = document.createElement("li")
    li.textContent = value

    const span = document.createElement("span")
    span.textContent = "\u00d7"
    li.appendChild(span)

    listContainer.appendChild(li)
    inputBox.value = ""
}

// enter key adds task
inputBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask()
})

// handle click on list items or delete span
listContainer.addEventListener("click", (e) => {
    const li = e.target.closest("li")
    if (!li || !listContainer.contains(li)) return

    if (e.target.closest("span")) {
        li.remove()
        return
    }

    li.classList.toggle("checked")
})