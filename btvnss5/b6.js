let readerCardIds = [];
let readerNames = [];
let borrowedBookCodes = [];
let overdueDays = [];

let soLuong = parseInt(prompt("Hôm nay có bao nhiêu bạn đọc bị ghi nhận quá hạn?"));

if (soLuong > 0) {
    for (let i = 0; i < soLuong; i++) {
        let isDuplicate = false;
        let id = "";

        while (true) {
            id = prompt(`Nhập mã thẻ bạn đọc thứ ${i + 1}:`);
            isDuplicate = false;

            for (let j = 0; j < readerCardIds.length; j++) {
                if (readerCardIds[j] === id) {
                    isDuplicate = true;
                    break;
                }
            }

            if (isDuplicate) {
                alert(`Mã thẻ "${id}" đã tồn tại! Vui lòng nhập mã khác.`);
            } else if (id === "") {
                alert("Mã thẻ không được để trống!");
            } else {
                break;
            }
        }

        let name = prompt(`Nhập tên bạn đọc (${id}):`);
        let codes = prompt(`Nhập các mã sách đang mượn (cách nhau bởi dấu phẩy):`);
        let days = parseInt(prompt(`Nhập số ngày quá hạn của ${name}:`));

        readerCardIds.push(id);
        readerNames.push(name);
        borrowedBookCodes.push(codes);
        overdueDays.push(days);
    }

    console.log("--- DANH SÁCH CHI TIẾT ---");
    for (let i = 0; i < readerCardIds.length; i++) {
        console.log(`${i + 1}. Mã thẻ: ${readerCardIds[i]} | Tên: ${readerNames[i]} | Sách: ${borrowedBookCodes[i]} | Quá hạn: ${overdueDays[i]} ngày`);
    }

    let countOver10 = 0;
    for (let i = 0; i < overdueDays.length; i++) {
        if (overdueDays[i] >= 10) {
            countOver10++;
        }
    }
    console.log(`\na. Tổng số bạn đọc quá hạn >= 10 ngày: ${countOver10} người`);

    console.log("\nb. Các bạn đọc mượn cả sách JS* và PYT*:");
    let foundReaderB = false;
    for (let i = 0; i < borrowedBookCodes.length; i++) {
        let codeStr = borrowedBookCodes[i].toUpperCase();
        if (codeStr.includes("JS") && codeStr.includes("PYT")) {
            console.log(`- Mã thẻ: ${readerCardIds[i]} (Tên: ${readerNames[i]})`);
            foundReaderB = true;
        }
    }
    if (!foundReaderB) console.log("- Không tìm thấy ai.");

    let maxDays = -1;
    let maxIndex = -1;
    for (let i = 0; i < overdueDays.length; i++) {
        if (overdueDays[i] > maxDays) {
            maxDays = overdueDays[i];
            maxIndex = i;
        }
    }
    console.log(`\nc. Bạn đọc có số ngày quá hạn cao nhất: ${readerNames[maxIndex]} (${maxDays} ngày)`);

    let countOver7 = 0;
    for (let i = 0; i < overdueDays.length; i++) {
        if (overdueDays[i] >= 7) {
            countOver7++;
        }
    }

    console.log("\nd. CẢNH BÁO HỆ THỐNG:");
    if (countOver7 === 0) {
        console.log("-> Tình hình trả sách hôm nay khá tốt!");
    } else if (countOver7 >= 1 && countOver7 <= 4) {
        console.log("-> Cần gửi nhắc nhở cho một số bạn đọc!");
    } else {
        console.log("-> Tình trạng quá hạn nghiêm trọng! Cần liên hệ ngay!");
    }

    alert("Xử lý xong! Xem kết quả tại Console (F12)");

} else {
    alert("Số lượng nhập vào không hợp lệ.");
}