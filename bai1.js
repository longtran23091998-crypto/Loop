function printFibonacci(n) {
    let a = 0, b = 1;
    let result = [];
    
    for (let i = 0; i < n; i++) {
        result.push(a);
        let next = a + b;
        a = b;
        b = next;
    }
    console.log(`Dãy ${n} số Fibonacci đầu tiên:`, result.join(", "));
}
// Chạy thử: printFibonacci(10);