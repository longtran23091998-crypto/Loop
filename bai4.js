function printEmptyRectangle(width = 20, height = 5) {
    console.log(`--- Hình chữ nhật rỗng ${width}x${height} ---`);
    for (let i = 1; i <= height; i++) {
        // Hàng đầu và hàng cuối in đặc sao
        if (i === 1 || i === height) {
            console.log("*".repeat(width));
        } else {
            // Các hàng ở giữa chỉ in sao ở biên biên
            let spaces = " ".repeat(width - 2);
            console.log("*" + spaces + "*");
        }
    }
}
// Chạy thử: printEmptyRectangle(20, 5);