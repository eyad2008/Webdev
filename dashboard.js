
<<<<<<< HEAD
const API_URL = "https://6b0c0bcc4c1437f1e514af33.mockapi.io/food";
=======
// API URL
const API_URL = "http://localhost:3000/items";
>>>>>>> 95b7f33a617c38dbf0cf942f3ddff21fbf423d2b

// HTML Elements
const itemForm = document.getElementById("itemForm");
const itemName = document.getElementById("itemName");
const itemPrice = document.getElementById("itemPrice");
const itemImage = document.getElementById("itemImage");
const itemsTable = document.getElementById("itemsTable");
const formTitle = document.getElementById("formTitle");
const saveButton = document.getElementById("saveButton");
const cancelButton = document.getElementById("cancelButton");
const loadingMessage = document.getElementById("loadingMessage");

// Current Editing ID
let editingId = null;
let oldImage = "";

// Convert Image to Base64
function readImage(file) {
    return new Promise(function(resolve, reject) {
        const reader = new FileReader();

        reader.onload = function() {
            resolve(reader.result);
        };

        reader.onerror = function() {
            reject(new Error("Could not read image"));
        };

        reader.readAsDataURL(file);
    });
}

// 1. READ - Get Items from API
async function getItems() {
    loadingMessage.style.display = "block";

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load items");
        }

        const items = await response.json();

        displayItems(items);

    } catch (error) {
        console.log(error);
        loadingMessage.textContent =
<<<<<<< HEAD
            "Cannot connect to API. Check MockAPI.";

=======
            "Cannot connect to API. Check JSON Server.";
>>>>>>> 95b7f33a617c38dbf0cf942f3ddff21fbf423d2b
    }
}

// Display Items in Table
function displayItems(items) {
    itemsTable.innerHTML = "";

    loadingMessage.style.display = "none";

    items.forEach(function(item) {
        const row = document.createElement("tr");

        const idCell = document.createElement("td");
        idCell.textContent = item.id;

        const imageCell = document.createElement("td");
        const image = document.createElement("img");

        image.src = item.image;
        image.alt = item.name;

        imageCell.appendChild(image);

        const nameCell = document.createElement("td");
        nameCell.textContent = item.name;

        const priceCell = document.createElement("td");
        priceCell.textContent = item.pricing + " EGP";

        const actionsCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {
            editItem(item);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteItem(item.id);
        });

        actionsCell.append(editButton, deleteButton);

        row.append(
            idCell,
            imageCell,
            nameCell,
            priceCell,
            actionsCell
        );

        itemsTable.appendChild(row);
    });
}

// 2. CREATE / 3. UPDATE
itemForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const imageFile = itemImage.files[0];

    const itemData = {
        name: itemName.value.trim(),
<<<<<<< HEAD

        pricing: Number(itemPrice.value),

        image: itemImage.value.trim()

    };

    if (
        !itemData.name ||
        !itemData.image ||
        !Number.isFinite(itemData.pricing) ||
        itemData.pricing < 0
    ) {
=======
        price: Number(itemPrice.value),
        image: oldImage
    };

    if (!itemData.name ||
        !Number.isFinite(itemData.price) ||
        itemData.price < 0) {

>>>>>>> 95b7f33a617c38dbf0cf942f3ddff21fbf423d2b
        alert("Please enter valid item information");
        return;
    }

    try {
        // Read new image if selected
        if (imageFile) {
            itemData.image = await readImage(imageFile);
        }

        // Image is required only when adding a new item
        if (editingId === null && !imageFile) {
            alert("Please select an image");
            return;
        }

        let response;

        if (editingId === null) {

            // CREATE - POST
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(itemData)
            });

        } else {

            // UPDATE - PUT
            response = await fetch(API_URL + "/" + editingId, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(itemData)
            });
        }

        if (!response.ok) {
            throw new Error("Operation failed");
        }

        resetForm();
        getItems();

    } catch (error) {
        console.log(error);
        alert("Something went wrong!");
    }
});

// Edit Item
function editItem(item) {
    editingId = item.id;

    itemName.value = item.name;
<<<<<<< HEAD

    itemPrice.value = item.pricing;
=======
    itemPrice.value = item.price;
>>>>>>> 95b7f33a617c38dbf0cf942f3ddff21fbf423d2b

    // Keep old image
    oldImage = item.image;

    // File input must remain empty
    itemImage.value = "";

    formTitle.textContent = "Edit Item";
    saveButton.textContent = "Update Item";

    cancelButton.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// 4. DELETE
async function deleteItem(id) {
    const confirmation = confirm(
        "Are you sure you want to delete this item?"
    );

    if (!confirmation) {
        return;
    }

    try {
        const response = await fetch(API_URL + "/" + id, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Delete failed");
        }

        getItems();

    } catch (error) {
        console.log(error);
        alert("Could not delete item");
    }
}

// Reset Form
function resetForm() {

    itemForm.reset();

    editingId = null;
    oldImage = "";

    formTitle.textContent = "Add New Item";

    saveButton.textContent = "Add Item";

}

// Cancel Editing
cancelButton.addEventListener("click", function() {

    resetForm();

    cancelButton.style.display = "none";

});

// Load Data When Page Opens
<<<<<<< HEAD

=======
>>>>>>> 95b7f33a617c38dbf0cf942f3ddff21fbf423d2b
getItems();
