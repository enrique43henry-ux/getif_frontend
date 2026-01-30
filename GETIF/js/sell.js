document.getElementById("sellForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let price = document.getElementById("price").value;
    let image = document.getElementById("image").value;

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.push({ name, price, image });

    localStorage.setItem("products", JSON.stringify(products));

    alert("Item posted successfully!");
    window.location.href = "index.html";
});
