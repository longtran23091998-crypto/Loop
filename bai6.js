function printHeartShape() {
    console.log("--- Hình trái tim ASCII ---");
    // Phần tai của trái tim
    for (let i = 1; i < 4; i += 2) {
        let spaces1 = " ".repeat(4 - i - 1);
        let stars1 = "*".repeat(i + 1);
        let spaces2 = " ".repeat(4 - i);
        let stars2 = "*".repeat(i + 1);
        console.log(spaces1 + stars1 + spaces2 + stars2);
    }
    // Phần thân và đáy thu hẹp dần
    for (let i = 0; i < 5; i++) {
        let spaces = " ".repeat(i);
        let stars = "*".repeat(10 - (i * 2));
        console.log(spaces + stars);
    }
}
// Chạy thử: printHeartShape();