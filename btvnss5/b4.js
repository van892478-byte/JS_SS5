let booksId = [];
let booksName = [];
let bookStatus = [];

let soLuong = parseInt(prompt("Có bao nhiêu cuốn sách cần kiểm tra tình trạng hôm nay?"));

if (soLuong > 0) {
    for (let i = 0; i < soLuong; i++) {
        let id = prompt(`Nhập mã sách thứ ${i + 1}:`);
        let name = prompt(`Nhập tên sách thứ ${i + 1}:`);
        let statusNum = parseInt(prompt(`Tình trạng sách '${name}' (1: Hỏng nhẹ, 2: Hỏng nặng, 3: Cần sửa gấp):`));
        
        booksId.push(id);
        booksName.push(name);

        if (statusNum === 1) {
            bookStatus.push("Hỏng nhẹ");
        } else if (statusNum === 2) {
            bookStatus.push("Hỏng nặng");
        } else {
            bookStatus.push("Cần sửa gấp");
        }
    }

    console.log("--- DANH SÁCH BAN ĐẦU ---");
    for (let i = 0; i < booksId.length; i++) {
        console.log(`${i + 1}. [${booksId[i]}] ${booksName[i]} - Tình trạng: ${bookStatus[i]}`);
    }
    alert("Đã nhập xong! Kiểm tra danh sách trong Console.");

    while (true) {
        let menu = "CHỌN CHỨC NĂNG:\n1: Sửa tình trạng\n2: Loại bỏ (xóa) sách\n0: Kết thúc và xuất báo cáo";
        let chon = parseInt(prompt(menu));

        if (chon === 0) {
            break;
        }

        if (chon === 1) {
            let editId = prompt("Nhập mã sách cần sửa:");
            let foundIndex = -1;

            for (let i = 0; i < booksId.length; i++) {
                if (booksId[i] === editId) {
                    foundIndex = i;
                    break;
                }
            }

            if (foundIndex !== -1) {
                let newStatusNum = parseInt(prompt("Chọn tình trạng mới:\n1: Hỏng nhẹ\n2: Hỏng nặng\n3: Cần sửa gấp\n4: Đã sửa xong\n5: Loại bỏ"));
                let newStatusStr = "";

                if (newStatusNum === 1) newStatusStr = "Hỏng nhẹ";
                else if (newStatusNum === 2) newStatusStr = "Hỏng nặng";
                else if (newStatusNum === 3) newStatusStr = "Cần sửa gấp";
                else if (newStatusNum === 4) newStatusStr = "Đã sửa xong";
                else if (newStatusNum === 5) newStatusStr = "Loại bỏ";
                else newStatusStr = "Không xác định";

                bookStatus[foundIndex] = newStatusStr;
                console.log(`Đã cập nhật sách [${editId}] thành: ${newStatusStr}`);
            } else {
                alert("Không tìm thấy mã sách này!");
            }
        } 
        else if (chon === 2) {
            let deleteId = prompt("Nhập mã sách cần xóa:");
            let foundIndex = -1;

            for (let i = 0; i < booksId.length; i++) {
                if (booksId[i] === deleteId) {
                    foundIndex = i;
                    break;
                }
            }

            if (foundIndex !== -1) {
                booksId.splice(foundIndex, 1);
                booksName.splice(foundIndex, 1);
                bookStatus.splice(foundIndex, 1);
                console.log(`Đã xóa sách có mã [${deleteId}] khỏi danh sách.`);
            } else {
                alert("Không tìm thấy mã sách để xóa!");
            }
        }

        console.log("--- DANH SÁCH HIỆN TẠI ---");
        for (let i = 0; i < booksId.length; i++) {
            console.log(`${i + 1}. [${booksId[i]}] ${booksName[i]} - ${bookStatus[i]}`);
        }
    }

    let countSuaXong = 0;
    let countLoaiBo = 0;

    console.log("=== BÁO CÁO CUỐI CÙNG ===");
    console.log(`Tổng số sách còn lại trong danh sách: ${booksId.length}`);

    for (let i = 0; i < booksId.length; i++) {
        if (bookStatus[i] === "Đã sửa xong") {
            countSuaXong++;
        } else if (bookStatus[i] === "Loại bỏ") {
            countLoaiBo++;
        }
        console.log(`- [${booksId[i]}] ${booksName[i]}: ${bookStatus[i]}`);
    }

    alert(`BÁO CÁO:\n- Tổng còn lại: ${booksId.length}\n- Đã sửa xong: ${countSuaXong}\n- Loại bỏ: ${countLoaiBo}\n(Xem chi tiết tại Console)`);

} else {
    alert("Số lượng sách không hợp lệ.");
}