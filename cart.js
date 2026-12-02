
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

    if (cart.length > 0) {
        buyNowBtn.style.display = "inline-block";
    } else {
        buyNowBtn.style.display = "none";
        orderForm.style.display = "none";
    }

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
        price.textContent = item.pricing + "*" + (item.quantity || 1) + " = " + (item.pricing * (item.quantity || 1)) + " EGP";

        const count = document.createElement("td");
        count.textContent = item.quantity || 1;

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
        row.append(name, imageCell, price, count, actions);
        itemsTable.appendChild(row);
    });
}
const buyNowBtn = document.getElementById("buyNowBtn");
const orderForm = document.getElementById("orderForm");
const orderPhone = document.getElementById("orderPhone");
// Show the phone number form 
buyNowBtn.addEventListener("click", () => {
    orderForm.style.display = "block";
});

orderForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const phone = orderPhone.value.trim();
    if (!phone) return;

    const userId = localStorage.getItem("bugsShotUserId");
    const response = await fetch("https://6b0c0bcc4c1437f1e514af33.mockapi.io/users/" + userId);
    const user = await response.json();

    // Empty the cart
    user.cart = [];

    await fetch("https://6b0c0bcc4c1437f1e514af33.mockapi.io/users/" + userId, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user)
    });

    alert("Order finished");
    orderForm.reset();
    orderForm.style.display = "none";
    displayCart();
});

displayCart();
