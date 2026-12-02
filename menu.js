
const API_URL = "https://6b0c0bcc4c1437f1e514af33.mockapi.io/food";
const menu = document.getElementById("all_items");
function updateCartCount() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    document.getElementById("cartCount").textContent = cart.length;
}
async function loadMenu() {
    try {
        const response = await fetch(API_URL);
if (!response.ok) {
    throw new Error("Failed to load menu");
}
const items = await response.json();
        menu.innerHTML = "";
        items.forEach(item => {
            const card = document.createElement("div");
            card.className = "oneitem";
            const name = document.createElement("p");
            name.className = "itemname";
            name.textContent = item.name;
            const image = document.createElement("img");
            image.className = "itemimage";
            image.src = item.image;
            image.alt = item.name;
            const price = document.createElement("p");
            price.className = "itemprice";
            price.textContent = item.pricing + " EGP";
            const button = document.createElement("button");
            button.className = "buyitem";
            button.textContent = "Add to cart";
            button.addEventListener("click", () => {
                addToCart(item);
            });
            card.append(name, image, price, button);
            menu.appendChild(card);
        });

    } catch (error) {
        console.log("Error loading menu:", error);
    }
}
function addToCart(item) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(item);
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert("Item added to cart!");
}
updateCartCount();
loadMenu();
