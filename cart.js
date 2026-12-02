
const itemsTable = document.getElementById("itemsTable");
const loadingMessage = document.getElementById("loadingMessage");

function displayCart() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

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

        deleteButton.addEventListener("click", () => {
            let cart = JSON.parse(localStorage.getItem("cart")) || [];

            cart.splice(index, 1);

            localStorage.setItem("cart", JSON.stringify(cart));

            displayCart();
        });

        actions.appendChild(deleteButton);

        row.append(name, imageCell, price, actions);
        itemsTable.appendChild(row);
    });
}

displayCart();
