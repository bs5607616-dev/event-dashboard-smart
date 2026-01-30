const addBtn = document.getElementById("addBtn");
const eventList = document.getElementById("eventList");
const clearAll = document.getElementById("clearAll");
const sample = document.getElementById("sample");

// Add Event
addBtn.onclick = () => {
    const title = titleInput.value;
    const date = dateInput.value;
    const category = categoryInput.value;
    const desc = descInput.value;

    if (!title || !date) {
        alert("Fill required fields");
        return;
    }

    addEvent(title, date, category, desc);
    clearInputs();
};

// Helper references
const titleInput = document.getElementById("title");
const dateInput = document.getElementById("date");
const categoryInput = document.getElementById("category");
const descInput = document.getElementById("desc");

// Function
function addEvent(t, d, c, des) {
    if (eventList.classList.contains("empty")) {
        eventList.innerHTML = "";
        eventList.classList.remove("empty");
    }

    const div = document.createElement("div");
    div.className = "event";
    div.innerHTML = `
        <strong>${t}</strong>
        <small> (${c})</small>
        <p>${d}</p>
        <p>${des}</p>
        <button>Delete</button>
    `;
    eventList.appendChild(div);
}

// Delete using delegation
eventList.onclick = (e) => {
    if (e.target.tagName === "BUTTON") {
        e.target.parentElement.remove();
        if (eventList.children.length === 0) {
            eventList.innerHTML = "No events yet. Add your first event!";
            eventList.classList.add("empty");
        }
    }
};

// Clear All
clearAll.onclick = () => {
    eventList.innerHTML

