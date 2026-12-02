const USERS_API_URL = "https://6b0c0bcc4c1437f1e514af33.mockapi.io/users";
const STORAGE_USER_ID_KEY = "bugsShotUserId";

const forms = document.querySelectorAll(".contactusform");
const signInForm = forms[0] || null;
const signUpForm = forms[1] || null;
const signContainer = document.querySelector(".sign");

let signInEmail = null;
let signInPassword = null;
if (signInForm) {
    signInEmail = signInForm.querySelector('input[type="email"]');
    signInPassword = signInForm.querySelector('input[type="password"]');
}

let signUpName = null;
let signUpEmail = null;
let signUpPassword = null;
let signUpPhone = null;
if (signUpForm) {
    signUpName = signUpForm.querySelector('input[type="text"]');
    signUpEmail = signUpForm.querySelector('input[type="email"]');
    signUpPassword = signUpForm.querySelector('input[type="password"]');
    signUpPhone = signUpForm.querySelector('input[type="tel"]');
}

const cartCountEl = document.getElementById("cartCount");
const menuContainer = document.getElementById("all_items");

let currentUser = null;

// Status banner below the Sign in / Sign up section
const authStatusBox = document.createElement("div");
authStatusBox.style.textAlign = "center";
authStatusBox.style.margin = "12px auto";
authStatusBox.style.fontWeight = "bold";

if (signContainer) {
    signContainer.insertAdjacentElement("afterend", authStatusBox);
}

// Update navbar cart count
function updateCartCount() {
    if (!cartCountEl) {
        return;
    }

    let cart = [];
    if (currentUser && currentUser.cart) {
        cart = currentUser.cart;
    }

    let totalItems = 0;
    for (let i = 0; i < cart.length; i++) {
        totalItems += cart[i].quantity || 1;
    }

    cartCountEl.textContent = totalItems;
}

// Fill saved user info into UI
function applyUserToUI(user) {
    currentUser = user;

    if (!user) {
        authStatusBox.innerHTML = "";
        updateCartCount();
        return;
    }

    if (signInEmail) signInEmail.value = user.email || "";
    if (signUpName) signUpName.value = user.name || "";
    if (signUpEmail) signUpEmail.value = user.email || "";
    if (signUpPassword) signUpPassword.value = user.password || "";
    if (signUpPhone) signUpPhone.value = user.phone || "";

    authStatusBox.innerHTML =
        '<span>Logged in as: ' + user.name + ' (' + user.email + ')</span>' +
        '<button type="button" id="logoutUserBtn" style="margin-left:10px; padding:4px 10px; cursor:pointer;">Logout</button>';

    const logoutBtn = document.getElementById("logoutUserBtn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", function () {
            localStorage.removeItem(STORAGE_USER_ID_KEY);
            currentUser = null;
            if (signInForm) signInForm.reset();
            if (signUpForm) signUpForm.reset();
            applyUserToUI(null);
        });
    }

    updateCartCount();
}

// Restore saved user when page loads
async function restoreSavedUser() {
    const savedId = localStorage.getItem(STORAGE_USER_ID_KEY);
    if (!savedId) {
        return;
    }

    try {
        const response = await fetch(USERS_API_URL + "/" + savedId);
        if (!response.ok) {
            localStorage.removeItem(STORAGE_USER_ID_KEY);
            return;
        }
        const user = await response.json();
        applyUserToUI(user);
    } catch (error) {
        console.log(error);
    }
}

// Sign in existing user
if (signInForm) {
    signInForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const email = signInEmail ? signInEmail.value.trim().toLowerCase() : "";
        const password = signInPassword ? signInPassword.value.trim() : "";

        if (!email || !password) {
            alert("Please enter your email and password.");
            return;
        }

        try {
            const res = await fetch(USERS_API_URL);
            if (!res.ok) {
                throw new Error("Failed to load users");
            }
            const users = await res.json();

            let foundUser = null;
            for (let i = 0; i < users.length; i++) {
                if ((users[i].email || "").toLowerCase() === email) {
                    foundUser = users[i];
                    break;
                }
            }

            if (!foundUser) {
                alert("Account not found. Please sign up first.");
                return;
            }

            if (foundUser.password !== password) {
                alert("Incorrect password.");
                return;
            }

            localStorage.setItem(STORAGE_USER_ID_KEY, foundUser.id);
            applyUserToUI(foundUser);
            alert("Welcome back, " + foundUser.name + "!");
        } catch (error) {
            console.log(error);
            alert("Could not sign in. Check MockAPI.");
        }
    });
}

// Sign up new user
if (signUpForm) {
    signUpForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = signUpName ? signUpName.value.trim() : "";
        const email = signUpEmail ? signUpEmail.value.trim().toLowerCase() : "";
        const password = signUpPassword ? signUpPassword.value.trim() : "";
        const phone = signUpPhone ? signUpPhone.value.trim() : "";

        if (!name || !email || !password || !phone) {
            alert("Please fill in all sign up fields.");
            return;
        }

        try {
            const res = await fetch(USERS_API_URL);
            if (!res.ok) {
                throw new Error("Failed to check users");
            }
            const users = await res.json();

            for (let i = 0; i < users.length; i++) {
                if ((users[i].email || "").toLowerCase() === email) {
                    alert("This email is already registered. Please use Sign in.");
                    return;
                }
            }

            const createRes = await fetch(USERS_API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password,
                    phone: phone,
                    cart: []
                })
            });

            if (!createRes.ok) {
                throw new Error("Failed to create user");
            }

            const newUser = await createRes.json();
            localStorage.setItem(STORAGE_USER_ID_KEY, newUser.id);
            applyUserToUI(newUser);
            alert("Account created and saved!");
        } catch (error) {
            console.log(error);
            alert("Could not save user data. Check MockAPI.");
        }
    });
}

// Save updated cart to MockAPI
async function syncCartToAPI(updatedCart) {
    if (!currentUser) {
        return;
    }

    const response = await fetch(USERS_API_URL + "/" + currentUser.id, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            name: currentUser.name,
            email: currentUser.email,
            password: currentUser.password,
            phone: currentUser.phone,
            cart: updatedCart
        })
    });

    if (!response.ok) {
        throw new Error("Failed to update cart");
    }

    currentUser = await response.json();
    updateCartCount();
}

// Add item to user cart
if (menuContainer) {
    menuContainer.addEventListener("click", async function (event) {
        if (!event.target.classList.contains("buyitem")) {
            return;
        }

        if (!currentUser) {
            alert("Please sign in or sign up first so your cart saves to your account.");
            if (signContainer) {
                signContainer.scrollIntoView({ behavior: "smooth" });
            }
            return;
        }

        const card = event.target.closest(".oneitem");
        if (!card) {
            return;
        }

        const nameEl = card.querySelector(".itemname");
        const priceEl = card.querySelector(".itemprice");
        const imageEl = card.querySelector(".itemimage");

        const itemName = nameEl ? nameEl.textContent.trim() : "Item";
        const priceText = priceEl ? priceEl.textContent : "0";
        const itemPrice = parseFloat(priceText.replace(/[^0-9.]/g, "")) || 0;
        const itemImage = imageEl ? imageEl.getAttribute("src") : "";

        const updatedCart = [];
        if (currentUser.cart && Array.isArray(currentUser.cart)) {
            for (let i = 0; i < currentUser.cart.length; i++) {
                updatedCart.push(currentUser.cart[i]);
            }
        }

        let found = false;
        for (let i = 0; i < updatedCart.length; i++) {
            if (updatedCart[i].name === itemName) {
                updatedCart[i].quantity = (updatedCart[i].quantity || 1) + 1;
                found = true;
                break;
            }
        }

        if (!found) {
            updatedCart.push({
                name: itemName,
                pricing: itemPrice,
                image: itemImage,
                quantity: 1
            });
        }

        try {
            await syncCartToAPI(updatedCart);
        } catch (error) {
            console.log(error);
            alert("Failed to save item to your cart.");
        }
    });
}

restoreSavedUser();
