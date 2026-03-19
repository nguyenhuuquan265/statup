let billNumber = 1;
let cartCount = 0;



// ================================
// MỞ GIỎ HÀNG (SLIDE)
// ================================

function openCart() {

    let cart = document.getElementById("cartBox");

    cart.classList.add("showCart");

}



// ================================
// ĐÓNG GIỎ HÀNG
// ================================

function closeCart() {

    let cart = document.getElementById("cartBox");

    cart.classList.remove("showCart");

}



// ================================
// CLICK ICON GIỎ HÀNG
// ================================

function toggleCart() {

    let cart = document.getElementById("cartBox");

    if (cart.classList.contains("showCart")) {
        closeCart();
    } else {
        openCart();
    }

}



// ================================
// THÊM SẢN PHẨM TỪ MENU
// ================================

function addToCart(button) {

    let row = button.parentElement.parentElement;

    let name = row.cells[1].innerText;
    let price = row.cells[2].querySelector("select").value;

    if (price === "") {
        alert("Vui lòng chọn mức giá");
        return;
    }

    let sugar = row.cells[3].querySelector("select").value;
    let ice = row.cells[4].querySelector("select").value;
    let size = row.cells[5].querySelector("select").value;
    let quantity = Number(row.cells[6].querySelector("input").value);

    if (sugar === "") {
        sugar = "Mặc định";
    }

    if (ice === "") {
        ice = "Mặc định";
    }

    if (size === "") {
        size = "Mặc định";
    }

    if (price === "") {
        alert("Vui lòng chọn giá");
        return;
    }
    let total = price * quantity;

    let cartTable = document.getElementById("cart");

    let newRow = cartTable.insertRow(-1);

    newRow.innerHTML = `
<td>${name}</td>
<td>${formatMoney(price)}</td><td>${sugar}</td>
<td>${ice}</td>
<td>${size}</td>
<td>
<button onclick="changeQuantity(this,-1)">➖</button>
<span class="qty">${quantity}</span>
<button onclick="changeQuantity(this,1)">➕</button>
</td>
<td data-money="${total}">${formatMoney(total)}</td>
<td><button onclick="deleteRow(this)">Xóa</button></td>
`;

    updateTotalMoney();

    increaseCartIcon();

    createFlyEffect(button);

}



// ================================
// TĂNG SỐ LƯỢNG ICON GIỎ HÀNG
// ================================

function increaseCartIcon() {

    cartCount++;

    document.getElementById("cartCount").innerText = cartCount;

}



// ================================
// HIỆU ỨNG BAY VÀO GIỎ HÀNG
// ================================

function createFlyEffect(button) {

    let flyItem = document.createElement("div");

    flyItem.innerHTML = "🥤";

    flyItem.style.position = "fixed";
    flyItem.style.fontSize = "28px";
    flyItem.style.zIndex = "9999";
    flyItem.style.transition = "all 0.8s cubic-bezier(.17,.67,.83,.67)";

    document.body.appendChild(flyItem);

    let start = button.getBoundingClientRect();
    let end = document.querySelector(".cart-icon").getBoundingClientRect();

    flyItem.style.left = start.left + "px";
    flyItem.style.top = start.top + "px";

    setTimeout(function () {

        flyItem.style.left = end.left + "px";
        flyItem.style.top = end.top + "px";
        flyItem.style.transform = "scale(0.3)";

    }, 10);

    setTimeout(function () {

        flyItem.remove();

    }, 800);

}



// ================================
// XÓA SẢN PHẨM KHỎI GIỎ HÀNG
// ================================

function deleteRow(button) {

    let row = button.parentElement.parentElement;

    row.remove();

    cartCount--; // trừ 1 loại sản phẩm

    if (cartCount < 0) {
        cartCount = 0;
    }

    document.getElementById("cartCount").innerText = cartCount;

    updateTotalMoney();

}



// ================================
// TÍNH TỔNG TIỀN
// ================================

function updateTotalMoney() {

    let cartTable = document.getElementById("cart");

    let sum = 0;

    for (let i = 1; i < cartTable.rows.length; i++) {

        sum += Number(cartTable.rows[i].cells[6].dataset.money);

    }

document.getElementById("sum").innerText = "Tổng tiền: " + formatMoney(sum);
}



// ================================
// ORDER BILL
// ================================

function order() {

    let now = new Date();

    let date = now.toLocaleDateString('vi-VN');
    let time = now.toLocaleTimeString();

    let cart = document.getElementById("cart");

    if (cart.rows.length <= 1) {
        alert("Giỏ hàng trống");
        return;
    }

    let billList = document.getElementById("billList");

    let billBox = document.createElement("div");

    billBox.className = "bill";

    let billTotal = 0;
    
    let html = `
<h3>Bill #${billNumber}</h3>
<p>Ngày: ${date}</p>
<p>Giờ order: ${time}</p>

<button onclick="deleteBill(this)">Xóa Bill</button>

<table border="1">

<tr>
<th>Tên</th>
<th>Giá</th>
<th>Đường</th>
<th>Đá</th>
<th>Size</th>
<th>Số lượng</th>
<th>Tổng tiền</th>
</tr>
`;

    for (let i = 1; i < cart.rows.length; i++) {

        let row = cart.rows[i];

        html += "<tr>";

        for (let j = 0; j < 7; j++) {

            html += `<td>${row.cells[j].innerText}</td>`;

        }

        html += "</tr>";

billTotal += Number(row.cells[6].dataset.money);
    }

    html += `
<tr>
<td colspan="6"><b>Tổng Bill</b></td>
<td><b>${formatMoney(billTotal)}</b></td></tr>
</table>
`;

    billBox.innerHTML = html;
    billList.appendChild(billBox);
    billNumber++;
    cart.innerHTML = `
<tr>
<th>Tên</th>
<th>Giá</th>
<th>Đường</th>
<th>Đá</th>
<th>Size</th>
<th>Số lượng</th>
<th>Tổng tiền</th>
<th>Xóa</th>
</tr>
`;

    cartCount = 0;
    document.getElementById("cartCount").innerText = 0;

    updateTotalMoney();

    closeCart();

}



// ================================
// XÓA BILL
// ================================

function deleteBill(button) {

    let bill = button.closest(".bill");

    bill.remove();

}

      
// ================================
// LOAD TRANG (ẨN GIỎ HÀNG)
// ================================

window.onload = function () {

    let cart = document.getElementById("cartBox");

    cart.classList.remove("showCart");

};
function autoSize(select) {

    let row = select.parentElement.parentElement;

    let sizeSelect = row.cells[5].querySelector("select");

    if (select.value == "20000") {
        sizeSelect.value = "500ml";
    }

    else if (select.value == "25000") {
        sizeSelect.value = "750ml";
    }

}
function formatMoney(money){
return Number(money).toLocaleString("vi-VN") + "đ";
}
function changeQuantity(button, change){

    let row = button.parentElement.parentElement;

    let qtyElement = row.querySelector(".qty");

    let quantity = Number(qtyElement.innerText);

    quantity += change;

    if(quantity < 1){
        quantity = 1;
    }

    qtyElement.innerText = quantity;

    // lấy giá
    let priceText = row.cells[1].innerText.replace("đ","").replace(/\./g,"");

    let price = Number(priceText);

    // tính lại tiền
    let total = price * quantity;

    // cập nhật tiền dòng
    row.cells[6].innerText = formatMoney(total);

    // cập nhật data-money để tính tổng
    row.cells[6].dataset.money = total;

    // cập nhật tổng tiền giỏ hàng
    updateTotalMoney();
}