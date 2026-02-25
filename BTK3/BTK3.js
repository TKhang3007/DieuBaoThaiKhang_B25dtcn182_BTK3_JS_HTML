let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];

let revenues = [1500, 2800, 1200, -500, 3200];

const orderReports = (orders, revenues) => {
    let newArray = orders.forEach((element) => {
        revenues.forEach((elements) => {
            console.log(`${element[0]} mang về ${elements[0]} USD`);
        });
    });
}

