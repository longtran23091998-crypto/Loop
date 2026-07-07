function calculateCompoundInterest(principal, months, monthlyRate) {
    let currentBalance = principal;
    const rate = monthlyRate / 100; // Đổi phần trăm (Ví dụ: 1% -> 0.01)

    // Sử dụng vòng lặp tích lũy theo từng tháng
    for (let month = 1; month <= months; month++) {
        let interestOfThisMonth = currentBalance * rate;
        currentBalance += interestOfThisMonth; // Lãi cộng dồn vào gốc (複利)
    }

    let totalInterest = currentBalance - principal;
    console.log(`--- KẾT QUẢ TÍNH LÃI KÉP BAN ĐẦU: ${principal.toLocaleString()} VNĐ ---`);
    console.log(`> Số tiền nhận được sau ${months} tháng: ${Math.round(currentBalance).toLocaleString()} VNĐ`);
    console.log(`> Tổng số tiền lãi thực nhận: ${Math.round(totalInterest).toLocaleString()} VNĐ`);
}
// Chạy thử: Gốc 10 triệu, vay 12 tháng, lãi 1%/tháng
// calculateCompoundInterest(10000000, 12, 1);