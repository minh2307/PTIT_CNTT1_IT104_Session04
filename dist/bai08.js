"use strict";
const order1 = {
    orderId: "ORD001",
    customerName: "Nguyễn Sơn Minh",
    items: [
        { product: { id: "P01", name: "Điện thoại", price: 500 }, quantity: 2 },
        { product: { id: "P02", name: "Ốp lưng", price: 50 }, quantity: 3 },
    ],
    note: "Giao hàng trong giờ hành chính.",
};
const order2 = {
    orderId: "ORD002",
    customerName: "Trần Thị Mai",
    items: [
        { product: { id: "P03", name: "Máy tính bảng", price: 800 }, quantity: 1 },
        { product: { id: "P04", name: "Bút cảm ứng", price: 120 }, quantity: 2 },
    ],
};
const order3 = {
    orderId: "ORD003",
    customerName: "Lê Văn Hùng",
    items: [
        {
            product: { id: "P05", name: "Tai nghe Bluetooth", price: 150 },
            quantity: 4,
        },
        { product: { id: "P06", name: "Sạc dự phòng", price: 200 }, quantity: 1 },
        { product: { id: "P07", name: "Cáp sạc", price: 80 }, quantity: 2 },
    ],
    note: "Liên hệ trước khi giao.",
};
const calculateOrderTotal = (items) => {
    return items.reduce((total, item) => {
        return total + item.product.price * item.quantity;
    }, 0);
};
const printOrder = (order) => {
    console.log(`Đơn hàng: ${order.orderId}
               Khách hàng: ${order.customerName}`);
    console.log("Sản phẩm:\n");
    for (let item of order.items) {
        const itemTotal = item.product.price * item.quantity;
        console.log(`- ${item.product.name} x ${item.quantity} -> ${itemTotal},000 VND\n`);
    }
    console.log(`Tổng cộng: ${calculateOrderTotal(order.items)},000 VND`);
    if (order.note !== undefined) {
        console.log(`Ghi chú: ${order.note}`);
    }
};
printOrder(order1);
