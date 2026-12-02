// API URL
const API_URL = "https://6b0c0bcc4c1437f1e514af33.mockapi.io/food";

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

let editingId = null;
let oldImage = "";

// Resize image before converting to Base64
function readImage(file) {
    return new Promise(function (resolve, reject) {
        const reader = new FileReader();

        reader.onload = function () {
            const img = new Image();

            img.onload = function () {
                const canvas = document.createElement("canvas");
                const maxWidth = 150;
                let scale = 1;

                if (img.width > maxWidth) {
                    scale = maxWidth / img.width;
                }

                canvas.width = img.width * scale;
                canvas.height = img.height * scale;

                const ctx = canvas.getContext("2d");
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                resolve(canvas.toDataURL("image/jpeg", 0.6));
            };

            img.onerror = function (error) {
                reject(error);
            };

            img.src = reader.result;
        };

        reader.onerror = function (error) {
            reject(error);
        };

        reader.readAsDataURL(file);
    });
}

// Get items from API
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
        loadingMessage.textContent = "Cannot connect to API. Check MockAPI.";
    }
}

// Display items in table
function displayItems(items) {
    itemsTable.innerHTML = "";
    loadingMessage.style.display = "none";

    items.forEach(function (item) {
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
        editButton.addEventListener("click", function () {
            editItem(item);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", function () {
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

// Add or update item
itemForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const imageFile = itemImage.files[0];
    const nameValue = itemName.value.trim();
    const priceValue = Number(itemPrice.value);

    if (
        !nameValue ||
        isNaN(priceValue) ||
        priceValue < 0 ||
        (editingId === null && !imageFile)
    ) {
        alert("Please enter valid item information and select an image");
        return;
    }

    try {
        let imageData = oldImage;
        if (imageFile) {
            imageData = await readImage(imageFile);
        }

        const itemData = {
            name: nameValue,
            pricing: priceValue,
            image: imageData
        };

        let response;

        if (editingId === null) {
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(itemData)
            });
        } else {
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

// Fill form to edit item
function editItem(item) {
    editingId = item.id;

    itemName.value = item.name;
    itemPrice.value = item.pricing;
    oldImage = item.image;
    itemImage.value = "";

    formTitle.textContent = "Edit Item";
    saveButton.textContent = "Update Item";
    cancelButton.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Delete item
async function deleteItem(id) {
    const confirmation = confirm("Are you sure you want to delete this item?");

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

// Reset form
function resetForm() {
    itemForm.reset();
    editingId = null;
    oldImage = "";
    formTitle.textContent = "Add New Item";
    saveButton.textContent = "Add Item";
    cancelButton.style.display = "none";
}

cancelButton.addEventListener("click", resetForm);

// Load items when page opens
getItems();
