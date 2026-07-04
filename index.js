// 1. Khởi tạo mảng chứa dữ liệu
let danhSachBanHang = [
    { ten: "Táo", gia: 20000, soLuong: 15 },
    { ten: "Chuối", gia: 15000, soLuong: 20 },
    { ten: "Cam", gia: 25000, soLuong: 10 }
];

function hienThiSanPham(mangDuLieu = danhSachBanHang) {
    let theBodyBang = document.getElementById("danhSach");
    theBodyBang.innerHTML = "";

    for (let i = 0; i < mangDuLieu.length; i++) {
        let sp = mangDuLieu[i];
        let viTriGoc = danhSachBanHang.indexOf(sp);

        theBodyBang.innerHTML += `
            <tr>
                <td>${sp.ten}</td>
                <td>${sp.gia}</td>
                <td>${sp.soLuong}</td>
                <td><button class="btn-delete" onclick="xoaSanPham(${viTriGoc})">Xóa</button></td>
            </tr>
        `;
    }
}

// 3. Tính năng Tìm kiếm
function timKiemSanPham() {
    let tuKhoa = document.getElementById("timKiem").value.toLowerCase(); // Chuyển chữ thường để dễ so sánh
    let mangKetQua = [];

    // Duyệt qua mảng gốc để tìm
    for (let i = 0; i < danhSachBanHang.length; i++) {
        let tenSP = danhSachBanHang[i].ten.toLowerCase();
        if (tenSP.includes(tuKhoa)) {
            mangKetQua.push(danhSachBanHang[i]);
        }
    }
    hienThiSanPham(mangKetQua);
}
function xoaSanPham(viTriGoc) {
    danhSachBanHang.splice(viTriGoc, 1);
    timKiemSanPham();
}

document.getElementById("formSanPham").addEventListener("submit", function(suKien) {
    suKien.preventDefault();

    let tenMoi = document.getElementById("tenSP").value;
    let giaMoi = Number(document.getElementById("giaSP").value);
    let slMoi = Number(document.getElementById("slSP").value);

    let sanPhamMoi = { ten: tenMoi, gia: giaMoi, soLuong: slMoi };
    danhSachBanHang.push(sanPhamMoi);
    document.getElementById("timKiem").value = "";
    hienThiSanPham();

    document.getElementById("formSanPham").reset();
});

// Chạy hàm hiển thị lần đầu tiên
hienThiSanPham();