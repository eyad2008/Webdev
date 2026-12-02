const API_URL = "https://6b0c0bcc4c1437f1e514af33.mockapi.io/food";
const allItemsContainer = document.getElementById("all_items");

// Load menu items from API
async function loadMenu() {
    if (!allItemsContainer) {
        return;
    }

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to load menu items");
        }

        const items = await response.json();
        allItemsContainer.innerHTML = "";

        items.forEach(function (item) {
            const card = document.createElement("div");
            card.className = "oneitem";

            card.innerHTML =
                '<p class="itemname"><b>' + item.name + '</b></p>' +
                '<img class="itemimage" src="' + item.image + '" alt="' + item.name + '">' +
                '<p class="itemprice">' + item.pricing + 'EGP</p>' +
                '<button class="buyitem">Add to cart</button>';

            allItemsContainer.appendChild(card);
        });
    } catch (error) {
        console.log(error);
    }
}

loadMenu();
