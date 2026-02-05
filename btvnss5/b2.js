let tongSoLuot = parseInt(prompt("Hôm nay có bao nhiêu lượt mượn sách?"));

if (tongSoLuot > 0) {
    for (let i = 1; i <= tongSoLuot; i++) {
        let tenNguoi = prompt("Lượt " + i + "\nNhập tên người mượn:");
        let tenSach = prompt("Nhập tên sách:");
        let soNgay = parseInt(prompt("Nhập số ngày mượn (1-30):"));

        if (soNgay > 14) {
            alert("Cảnh báo: Thời gian mượn vượt quy định (tối đa 14 ngày)");
        } else {
            alert("Mượn thành công");
        }
    }

    alert("Đã nhập xong tất cả lượt mượn.\nTổng số lượt mượn: " + tongSoLuot);
} else {
    alert("Số lượng lượt mượn không hợp lệ.");
}