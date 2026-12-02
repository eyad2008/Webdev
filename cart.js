
const itemsTable = document.getElementById("itemsTable");
const loadingMessage = document.getElementById("loadingMessage");

async function displayCart() {
    const userId = localStorage.getItem("bugsShotUserId");
    if (!userId) {
        itemsTable.innerHTML = "";
        loadingMessage.textContent = "Please sign in first.";
        return;
    }

    const response = await fetch("https://6b0c0bcc4c1437f1e514af33.mockapi.io/users/" + userId);
    if (!response.ok) return;
    const user = await response.json();
    const cart = user.cart || [];

    itemsTable.innerHTML = "";
    loadingMessage.style.display = "none";

    cart.forEach((item, index) => {
        const row = document.createElement("tr");

        const name = document.createElement("td");
        name.textContent = item.name;

        const imageCell = document.createElement("td");
        const image = document.createElement("img");
        image.src = item.image;
        image.alt = item.name;
        imageCell.appendChild(image);

        const price = document.createElement("td");
        price.textContent = item.pricing + " EGP";

        const actions = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", async () => {
            cart.splice(index, 1);
            user.cart = cart;

            await fetch("https://6b0c0bcc4c1437f1e514af33.mockapi.io/users/" + userId, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(user)
            });

            if (typeof restoreSavedUser === "function") {
                restoreSavedUser();
            }

            displayCart();
        });

        actions.appendChild(deleteButton);

        row.append(name, imageCell, price, actions);
        itemsTable.appendChild(row);
    });
}

displayCart();
