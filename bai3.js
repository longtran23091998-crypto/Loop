function printTriangles(height = 5) {
    // Kiểu 1: Góc vuông dưới - trái
    console.log("--- Kiểu 1: Góc dưới - trái ---");
    for (let i = 1; i <= height; i++) {
        console.log("*".repeat(i));
    }

    // Kiểu 2: Góc vuông trên - trái
    console.log("\n--- Kiểu 2: Góc trên - trái ---");
    for (let i = height; i >= 1; i--) {
        console.log("*".repeat(i));
    }

    // Kiểu 3: Góc vuông dưới - phải
    console.log("\n--- Kiểu 3: Góc dưới - phải ---");
    for (let i = 1; i <= height; i++) {
        let spaces = " ".repeat(height - i);
        let stars = "*".repeat(i);
        console.log(spaces + stars);
    }

    // Kiểu 4: Góc vuông trên - phải
    console.log("\n--- Kiểu 4: Góc trên - phải ---");
    for (let i = height; i >= 1; i--) {
        let spaces = " ".repeat(height - i);
        let stars = "*".repeat(i);
        console.log(spaces + stars);
    }
}
// Chạy thử: printTriangles(5);