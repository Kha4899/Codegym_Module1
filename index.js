// 1. Khởi tạo dữ liệu
let danhSachBanHang = [
    { ten: "Táo", gia: 20000, soLuong: 15, ghiChu: "Hàng loại 1" },
    { ten: "Chuối", gia: 15000, soLuong: 20, ghiChu: "Hàng nhập khẩu" }
];

// 2. Hàm hiển thị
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
                <td>${sp.ghiChu || ""}</td>
                <td>
                    <button class="btn-edit" onclick="suaSanPham(${viTriGoc})">Sửa</button>
                    <button class="btn-delete" onclick="xoaSanPham(${viTriGoc})">Xóa</button>
                </td>
            </tr>
        `;
    }
}

// 3. Hàm Xóa
function xoaSanPham(viTriGoc) {
    danhSachBanHang.splice(viTriGoc, 1);
    timKiemSanPham();
}

// 4. Hàm Sửa
function suaSanPham(index) {
    let sp = danhSachBanHang[index];
    let tenMoi = prompt("Nhập tên mới:", sp.ten);
    let giaMoi = prompt("Nhập giá mới:", sp.gia);
    let slMoi = prompt("Nhập số lượng mới:", sp.soLuong);
    let ghiChuMoi = prompt("Nhập ghi chú mới:", sp.ghiChu);

    if (tenMoi === null) return;

    let giaSo = Number(giaMoi);
    let slSo = Number(slMoi);

    if (isNaN(giaSo) || isNaN(slSo)) {
        alert("Giá và số lượng phải là số!");
        return;
    }

    danhSachBanHang[index] = { ten: tenMoi, gia: giaSo, soLuong: slSo, ghiChu: ghiChuMoi };
    timKiemSanPham();
}

// 5. Hàm Tìm kiếm
function timKiemSanPham() {
    let tuKhoa = document.getElementById("timKiem").value.toLowerCase();
    let mangKetQua = danhSachBanHang.filter(sp => sp.ten.toLowerCase().includes(tuKhoa));
    hienThiSanPham(mangKetQua);
}

// 6. Sự kiện Thêm mới
document.getElementById("formSanPham").addEventListener("submit", function(suKien) {
    suKien.preventDefault();

    let ten = document.getElementById("tenSP").value;
    let gia = Number(document.getElementById("giaSP").value);
    let sl = Number(document.getElementById("slSP").value);
    let ghiChu = document.getElementById("ghiChuSP").value;

    if (isNaN(gia) || isNaN(sl)) {
        alert("Giá tiền và Số lượng phải là số!");
        return;
    }

    danhSachBanHang.push({ ten, gia, soLuong: sl, ghiChu });

    document.getElementById("timKiem").value = "";
    hienThiSanPham();
    document.getElementById("formSanPham").reset();
});

// Chạy lần đầu
hienThiSanPham();