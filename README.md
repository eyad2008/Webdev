# Bugs Shot — Online Food Delivery Web Application

## 📖 Introduction
**Bugs Shot** is a responsive online food delivery web application that enables customers to browse a dynamic restaurant menu, create an account, manage a persistent shopping cart, and complete food orders online. It also includes an administrative **Food Dashboard** for managing menu items in real time.

---

## 🎯 Project Goals & Problem Solved
Ordering food online often requires a seamless experience for customers alongside an easy-to-use management interface for restaurant administrators. **Bugs Shot** solves this by providing:
- **For Customers:** A clean, responsive interface to register/sign in, explore available dishes with pricing, add items to a user-specific shopping cart, and place orders effortlessly.
- **For Administrators:** A dedicated dashboard with full CRUD (Create, Read, Update, Delete) capabilities connected to a cloud backend API to keep the menu up to date without manual code changes.

---

## ✨ Key Features & Functionality

### 1. User Authentication & Persistent Cart
- **Sign Up & Sign In:** Users can create new accounts or log into existing accounts with validation against stored user records.
- **Session Persistence:** Active user sessions are saved in `localStorage` (`bugsShotUserId`) so users remain logged in across page reloads.
- **User-Synced Shopping Cart:** Cart items and quantities are synced directly to each user's profile via MockAPI, dynamically updating the navbar cart counter and checkout table.

### 2. Customer Menu & Checkout Flow
- **Dynamic Menu (`index.html`):** Fetches food items from the API and displays them in a responsive grid layout.
- **Shopping Cart & Order Checkout (`cart.html`):** Displays itemized costs in EGP, allows item removal, and provides an order confirmation form with phone number validation.

### 3. Admin Food Dashboard (`dashboard.html`)
- **Full CRUD Operations:**
  - **Read:** Dynamically fetches and renders all menu items in an organized management table.
  - **Create:** Adds new food items with automatic client-side image resizing/compression (`HTML5 Canvas` to Base64) before sending a `POST` request.
  - **Update:** Populates existing item details into the form for editing and updates records via `PUT` requests.
  - **Delete:** Prompts for user confirmation before sending a `DELETE` request and updating the UI dynamically.

### 4. Interactive UI Enhancements
- **Scroll Progress Bar:** Visual indicator at the top of the viewport tracking page scroll progress.
- **Back to Top Button:** Smooth-scrolling button that appears after scrolling down the page.
- **Navbar Scroll Effect:** Sticky navigation bar that transitions smoothly on scroll.
- **Custom Scrollbar:** Styled browser scrollbar matching the application's color palette.
- **Responsive Design:** Media queries supporting desktop, tablet (`1024px`, `768px`), and mobile (`480px`) viewports.

---

## 🛠️ Technologies Used
- **HTML5** — Semantic page structure (`index.html`, `dashboard.html`, `cart.html`)
- **CSS3** — Modular stylesheets (`general.css`, `information.css`, `items.css`, `dashboard.css`, `cart.css`) using Flexbox, CSS Grid, and Media Queries
- **Vanilla JavaScript (ES6+)** — DOM manipulation, Fetch API (`async/await`), `localStorage`, and HTML5 Canvas image compression
- **MockAPI** — RESTful backend endpoints (`/food` and `/users`) for data persistence

---

## 👥 Team Members & Responsibilities

| Team Member | Role & Responsibilities |
| :--- | :--- |
| **Marym Morsi** | • Built the main landing and menu page (`index.html`) and shopping cart page (`cart.html`).<br>• Designed and implemented all global and page-specific stylesheets (`general.css`, `information.css`, `items.css`, `cart.css`), including responsive media queries and custom scrollbar styling. |
| **Hana Gamal** | • Built the administrative dashboard page and styling (`dashboard.html`, `dashboard.css`).<br>• Implemented dashboard CRUD UI logic and client-side image resizing (`dashboard.js`), dynamic menu rendering (`menu.js`), cart table rendering (`cart.js`), and interactive UI effects (`ui.js`). |
| **Eyad Ashraf** | • Designed and configured the MockAPI backend endpoints (`/food` and `/users`).<br>• Implemented user authentication, session management, and user-synced cart logic (`authentication-cart.js`).<br>• Integrated REST API `fetch` operations (`GET`, `POST`, `PUT`, `DELETE`) across all JavaScript files. |

---

## 🚀 How to Run Locally
1. Clone the repository using Git:
   ```bash
   git clone <repository-url>
   ```
2. Open the project folder and launch `index.html` in any modern web browser (or via VS Code Live Server).
3. Ensure an active internet connection so the application can communicate with the MockAPI endpoints.