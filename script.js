function welcomeMessage(){
alert("Welcome to Sanju's Cafe! Enjoy Your Food");
}


function  showMessage(event){
event.preventDefault();
document.getElementById("response").innerHTML="Thank you!Your Message has been received.";}

let cart = [];

function addItem(name, price) {

    let item = cart.find(
        product => product.name === name &&
        product.price === price
    );

    if (item) {
        item.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    displayCart();
}

function displayCart() {

    let cartHTML = "";
    let total = 0;

    if (cart.length === 0) {
        cartHTML = "Your cart is empty.";
    }

    cart.forEach((item, index) => {

        let amount = item.price * item.quantity;
        total += amount;

        cartHTML += `
        <p>
        ${item.name} - ₹${item.price}
        <br>
        Quantity: ${item.quantity}

        <button onclick="changeQty(${index},1)">+</button>

        <button onclick="changeQty(${index},-1)">-</button>

        <button onclick="removeItem(${index})">Remove</button>

        <br>
        Subtotal: ₹${amount}
        </p>
        `;
    });

    document.getElementById("cart-items").innerHTML = cartHTML;
    document.getElementById("total").innerText = total;
}

function changeQty(index, change) {

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

function removeItem(index) {

    cart.splice(index, 1);
    displayCart();
}

function placeOrder() {

    let name = document.getElementById("customerName").value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    if (cart.length === 0) {
        alert("Please select some food items!");
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += item.price * item.quantity;
    });

    // Enter your cafe UPI ID here
    let upiID = "kushwahaashish566-1@oksbi";

    let cafeName = "Sanjus Cafe";

    let upiLink =
        "upi://pay?pa=" + encodeURIComponent(upiID) +
        "&pn=" + encodeURIComponent(cafeName) +
        "&am=" + total +
        "&cu=INR" +
        "&tn=" + encodeURIComponent("Cafe Order");

    document.getElementById("payment-amount").innerText = total;

    document.getElementById("payment-section").style.display = "block";

    document.getElementById("qrcode").innerHTML = "";

    new QRCode(document.getElementById("qrcode"), {
        text: upiLink,
        width: 220,
        height: 220
    });

    document.getElementById("payment-section").scrollIntoView({
        behavior: "smooth"
    });
}

function sendOrderWhatsApp() {

    let name = document.getElementById("customerName").value.trim();

    let total = 0;
    let message = "New Order - Sanju's Cafe%0A";
    message += "Customer: " + encodeURIComponent(name) + "%0A%0A";

    cart.forEach(item => {

        let amount = item.price * item.quantity;
        total += amount;

        message += encodeURIComponent(item.name) +
        " x " + item.quantity +
        " = Rs. " + amount + "%0A";
    });

    message += "%0ATotal: Rs. " + total;

    let whatsappNumber = "919956097053";

    window.open(
        "https://wa.me/" + whatsappNumber + "?text=" + message,
        "_blank"
    );
}