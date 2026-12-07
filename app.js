const orderButtons = document.querySelectorAll(".order-btn");
const orderCounts = document.querySelectorAll(".order-count");

// Loop through every order button
orderButtons.forEach(function(button, items) {

    let count = 0;

    // Listen for button clicks
    button.addEventListener("click", function() {

        // Increase the counter
        count++;

        // Display the updated number
        orderCounts[items].textContent = count;

    });

});
 

const orderForm = document.getElementById("orderForm");
const orderResult = document.getElementById("order-result");

orderForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();

    const itemSelect = document.getElementById("item");
    const item = itemSelect.options[itemSelect.selectedIndex].text;

    const quantity = Number(document.getElementById("quantity").value);

    if (!Number.isInteger(quantity) || quantity < 1) {
        orderResult.textContent = "Please enter a valid quantity.";
        orderResult.className = "error-message";
        return;
    }

    orderResult.innerHTML = `
        <h2>Order Successful!</h2>
        <p>Thank you, ${escapeHTML(name)}!</p>

        <h3>Your Order Details</h3>
        <p><strong>Name:</strong> ${escapeHTML(name)}</p>
        <p><strong>Email:</strong> ${escapeHTML(email)}</p>
        <p><strong>Food:</strong> ${escapeHTML(item)}</p>
        <p><strong>Quantity:</strong> ${quantity}</p>

        <p>Thank you for choosing PASCAL'S CARTEEN!</p>
    `;

    orderResult.className = "success-message";

    orderForm.reset();
});

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}

