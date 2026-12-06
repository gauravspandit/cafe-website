
// Initial Variables

let itemCount = 0;
let totalPrice = 0;
let orders = [];

// Add Item Function

function addItem(name, price) {

    itemCount++;
    totalPrice += price;

    orders.push({
        name: name,
        price: price
    });

    updateOrder();
}

// Update Order Function

function updateOrder() {

    document.getElementById("count").textContent = itemCount;

    document.getElementById("total").textContent = totalPrice;

    const orderList = document.getElementById("orderList");

    orderList.innerHTML = "";

    orders.forEach(function (item) {

        const li = document.createElement("li");

        li.textContent = item.name + " - ₹" + item.price;

        orderList.appendChild(li);

    });
}

// Clear Order Function

function resetOrder() {

    itemCount = 0;
    totalPrice = 0;
    orders = [];

    updateOrder();
}
