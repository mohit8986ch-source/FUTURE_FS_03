let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = JSON.parse(localStorage.getItem("total")) || 0;

updateCart();

// LOGIN
function login() {
    let user = document.getElementById("username").value;
    if(user) {
        alert("Welcome " + user);
    } else {
        alert("Enter name");
    }
}

// ADD TO CART
function addToCart(item, price) {
    cart.push({item, price});
    total += price;

    saveCart();
    updateCart();
}

// SAVE
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("total", total);
}

// UPDATE CART
function updateCart() {
    let list = document.getElementById("cart-items");
    list.innerHTML = "";

    cart.forEach((obj, index) => {
        let li = document.createElement("li");
        li.innerHTML = `${obj.item} - ₹${obj.price} 
        <button onclick="removeItem(${index})">❌</button>`;
        list.appendChild(li);
    });

    document.getElementById("total").innerText = "Total: ₹" + total;
}

// REMOVE
function removeItem(index) {
    total -= cart[index].price;
    cart.splice(index, 1);

    saveCart();
    updateCart();
}

// CHECKOUT
function checkout() {
    alert("Order Placed Successfully!");

    cart = [];
    total = 0;

    saveCart();
    updateCart();
}

// WHATSAPP ORDER
function orderNow() {
    let items = cart.map(i => i.item).join(", ");
    let message = `Order: ${items} | Total: ₹${total}`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(message)}`);
}



window.addEventListener("scroll", () => {
    document.querySelectorAll(".fade-in").forEach(el => {
        let top = el.getBoundingClientRect().top;
        if(top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});


function toggleDark() {
    document.body.classList.toggle("dark");
}