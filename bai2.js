function calculateFactorial(n) {
    if (n < 0) return null;
    let factorial = 1;
    // Vòng lặp tích lũy (集計)
    for (let i = 1; i <= n; i++) {
        factorial *= i;
    }
    console.log(`Giai thừa của ${n} (${n}!) = ${factorial}`);
    return factorial;
}
// Chạy thử: calculateFactorial(5);