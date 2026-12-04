let items = JSON.parse(localStorage.getItem("campusItems")) || [];

items.forEach(function(item) {
    if (!item.id) item.id = Date.now() + Math.random();
    if (!item.status) item.status = "Available";
});

function saveItems() {
    localStorage.setItem("campusItems", JSON.stringify(items));
}

function displayItems(list = items) {
    let container = document.getElementById("items");
    container.innerHTML = "";

    if (list.length === 0) {
        container.textContent = "No items found.";
        return;
    }

    list.forEach(function(item) {
        let card = document.createElement("div");

        let name = document.createElement("h3");
        name.textContent = item.name;

        let type = document.createElement("p");
        type.textContent = "Type: " + item.type;

        let location = document.createElement("p");
        location.textContent = "Location: " + item.location;

        let status = document.createElement("p");
        status.textContent = "Status: " + item.status;

        card.append(name, type, location, status);

        if (item.type === "Found" && item.status !== "Returned") {
            let button = document.createElement("button");
            button.textContent = "Mark as Returned";

            button.onclick = function() {
                markReturned(item.id);
            };

            card.appendChild(button);
        }

        container.appendChild(card);
    });
}

function addItem(type) {
    let name = document.getElementById("itemName").value.trim();
    let location = document.getElementById("itemLocation").value.trim();

    if (name === "" || location === "") {
        alert("Please enter both item name and location.");
        return;
    }

    items.push({
        id: Date.now() + Math.random(),
        name: name,
        location: location,
        type: type,
        status: "Available"
    });

    saveItems();

    document.getElementById("itemName").value = "";
    document.getElementById("itemLocation").value = "";

    displayItems();
    alert("Item reported successfully!");
}

function markReturned(id) {
    let item = items.find(function(item) {
        return item.id === id;
    });

    if (item) {
        item.status = "Returned";
        saveItems();
        displayItems();
        alert("Item marked as returned!");
    }
}

function searchItems() {
    let search = document.getElementById("search").value.toLowerCase().trim();

    let results = items.filter(function(item) {
        return item.name.toLowerCase().includes(search) ||
               item.location.toLowerCase().includes(search);
    });

    displayItems(results);
}

saveItems();
displayItems();