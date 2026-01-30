/* ---------- LOGIN ---------- */
function login() {
    const role = document.getElementById("role").value;
    localStorage.setItem("currentUserRole", role);

    if (role === "authority") {
        window.location.href = "authority.html";
    } else {
        window.location.href = "index.html";
    }
}

/* ---------- SELL ITEM ---------- */
function submitItem() {
    const name = document.getElementById("name").value;
    const price = document.getElementById("price").value;
    const image = document.getElementById("image").value;

    let items = JSON.parse(localStorage.getItem("items")) || [];

    items.push({
        id: Date.now(),
        name,
        price,
        image,
        status: "pending"
    });

    localStorage.setItem("items", JSON.stringify(items));
    alert("Item submitted for approval");
}

/* ---------- LOAD MARKETPLACE ---------- */
function loadMarketplace() {
    const container = document.getElementById("products");
    if (!container) return;

    const items = JSON.parse(localStorage.getItem("items")) || [];
    const approved = items.filter(i => i.status === "approved");

    container.innerHTML = "";

    approved.forEach(item => {
        container.innerHTML += `
            <div class="card">
                <img src="${item.image}">
                <h3>${item.name}</h3>
                <p class="price">KES ${item.price}</p>
                <button onclick="addToCart(${item.id})">Add to Cart</button>
            </div>
        `;
    });
}

/* ---------- CART ---------- */
function addToCart(id) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(id);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart");
}

function loadCart() {
    const container = document.getElementById("cart");
    if (!container) return;

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const items = JSON.parse(localStorage.getItem("items")) || [];

    container.innerHTML = "";

    cart.forEach(id => {
        const item = items.find(i => i.id === id);
        if (item) {
            container.innerHTML += `
                <div class="card">
                    <p>${item.name} - KES ${item.price}</p>
                </div>
            `;
        }
    });
}

/* ---------- AUTHORITY ---------- */
function loadAuthority() {
    const container = document.getElementById("pending");
    if (!container) return;

    const items = JSON.parse(localStorage.getItem("items")) || [];
    container.innerHTML = "";

    items
        .filter(i => i.status === "pending")
        .forEach(item => {
            container.innerHTML += `
                <div class="card">
                    <h3>${item.name}</h3>
                    <p>KES ${item.price}</p>
                    <button onclick="approveItem(${item.id})">Approve</button>
                    <button onclick="rejectItem(${item.id})">Reject</button>
                </div>
            `;
        });
}

function approveItem(id) {
    updateStatus(id, "approved");
}

function rejectItem(id) {
    updateStatus(id, "rejected");
}

function updateStatus(id, status) {
    let items = JSON.parse(localStorage.getItem("items")) || [];
    items = items.map(i => i.id === id ? { ...i, status } : i);
    localStorage.setItem("items", JSON.stringify(items));
    loadAuthority();
}

/* ---------- AUTO LOAD ---------- */
loadMarketplace();
loadCart();
loadAuthority();
