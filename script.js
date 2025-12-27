// ===== BẢNG GIÁ =====
const bangGia = {
    "Ba chỉ nướng": 50000,
    "Bò nướng sa tế": 90000,
    "Xúc xích nướng": 30000,
    "Tôm nướng muối": 75000,
    "Cánh gà nướng": 60000,
    "Bạch tuộc nướng": 85000,
    "Hàu nướng mỡ hành": 70000,
    "Khoai nướng": 25000,
    "Ốc hương nướng mỡ hành": 80000,
    "Ốc len xào dừa": 70000,
    "Nước suối": 10000,
    "Sting": 15000,
    "Coca Cola": 15000,
    "Bia Tiger": 30000,
    "Bia Sài Gòn": 24000,
    "Rượu nếp": 40000
};

// ===== GIỎ HÀNG =====
let gioHang = JSON.parse(localStorage.getItem("gioHang")) || [];

// ===== THÊM MÓN =====
function datMon(tenMon) {
    const gia = bangGia[tenMon];
    const mon = gioHang.find(m => m.ten === tenMon);

    if (mon) {
        mon.sl++;
    } else {
        gioHang.push({ ten: tenMon, gia: gia, sl: 1 });
    }

    capNhat();
}

// ===== TĂNG =====
function tang(i) {
    gioHang[i].sl++;
    capNhat();
}

// ===== GIẢM =====
function giam(i) {
    if (gioHang[i].sl > 1) {
        gioHang[i].sl--;
    } else {
        gioHang.splice(i, 1);
    }
    capNhat();
}

// ===== XÓA 1 =====
function xoa(i) {
    gioHang.splice(i, 1);
    capNhat();
}

// ===== XÓA TẤT CẢ =====
function xoaTatCa() {
    if (confirm("Xóa toàn bộ giỏ hàng?")) {
        gioHang = [];
        capNhat();
    }
}

// ===== CẬP NHẬT GIAO DIỆN =====
function capNhat() {
    localStorage.setItem("gioHang", JSON.stringify(gioHang));
    hienThi();
}

// ===== HIỂN THỊ =====
function hienThi() {
    const body = document.getElementById("gioHangBody");
    const tongTienEl = document.getElementById("tongTien");

    body.innerHTML = "";
    let tong = 0;

    gioHang.forEach((m, i) => {
        const thanhTien = m.gia * m.sl;
        tong += thanhTien;

        body.innerHTML += `
        <tr>
            <td>${m.ten}</td>
            <td>
                <button onclick="giam(${i})">-</button>
                ${m.sl}
                <button onclick="tang(${i})">+</button>
            </td>
            <td>${thanhTien.toLocaleString()}đ</td>
            <td>
                <button onclick="xoa(${i})">❌</button>
            </td>
        </tr>
        `;
    });

    tongTienEl.innerText = tong.toLocaleString();
}

function thanhToan() {
    if (gioHang.length === 0) {
        alert("🛒 Giỏ hàng đang trống!");
        return;
    }

    let hoaDon = "🧾 HÓA ĐƠN THANH TOÁN\n\n";
    let tong = 0;

    gioHang.forEach(m => {
        const tien = m.gia * m.sl;
        tong += tien;
        hoaDon += `${m.ten} x ${m.sl} = ${tien.toLocaleString()}đ\n`;
    });

    hoaDon += `\n----------------------\n`;
    hoaDon += `TỔNG TIỀN: ${tong.toLocaleString()}đ\n\n`;
    hoaDon += `Cảm ơn quý khách ❤️`;

    if (confirm(hoaDon + "\n\nXác nhận thanh toán?")) {
        gioHang = [];
        capNhat();
        alert("✅ Thanh toán thành công!");
    }
}

// ===== LOAD LẠI =====
hienThi();
// ===== AUTH MODAL =====
function moAuth() {
    document.getElementById("authModal").style.display = "block";
    showLogin();
}

function dongAuth() {
    document.getElementById("authModal").style.display = "none";
}

function showLogin() {
    document.getElementById("loginForm").classList.remove("hidden");
    document.getElementById("registerForm").classList.add("hidden");
    document.getElementById("tabLogin").classList.add("active");
    document.getElementById("tabRegister").classList.remove("active");
}

function showRegister() {
    document.getElementById("registerForm").classList.remove("hidden");
    document.getElementById("loginForm").classList.add("hidden");
    document.getElementById("tabRegister").classList.add("active");
    document.getElementById("tabLogin").classList.remove("active");
}

// ===== REGISTER =====
function dangKy() {
    let user = regUser.value;
    let pass = regPass.value;
    let repass = regRePass.value;
    let msg = registerMsg;

    if (!user || !pass || !repass) {
        msg.innerText = "Vui lòng nhập đầy đủ!";
        return;
    }
    if (pass.length < 6) {
        msg.innerText = "Mật khẩu ít nhất 6 ký tự!";
        return;
    }
    if (pass !== repass) {
        msg.innerText = "Mật khẩu không khớp!";
        return;
    }
    if (localStorage.getItem("user_" + user)) {
        msg.innerText = "Tài khoản đã tồn tại!";
        return;
    }

    localStorage.setItem("user_" + user, pass);
    msg.style.color = "green";
    msg.innerText = "Đăng ký thành công!";
    setTimeout(showLogin, 800);
}

// ===== LOGIN =====
function dangNhap() {
    let user = loginUser.value;
    let pass = loginPass.value;
    let msg = loginMsg;
    msg.style.color = "red";

    let saved = localStorage.getItem("user_" + user);
    if (saved && saved === pass) {
        localStorage.setItem("dangnhap", user);
        msg.style.color = "green";
        msg.innerText = "Đăng nhập thành công!";
        setTimeout(() => {
            dongAuth();
            alert("Xin chào " + user);
        }, 800);
    } else {
        msg.innerText = "Sai tài khoản hoặc mật khẩu!";
    }
}
// ===== HIỂN THỊ USER ĐÃ ĐĂNG NHẬP =====
function hienThiUser() {
    const user = localStorage.getItem("dangnhap");
    const authArea = document.getElementById("authArea");

    if (user && authArea) {
        authArea.innerHTML = `
            <span style="color:#fff;">👋 ${user}</span>
            <a href="#" onclick="dangXuat()" style="color:#ff6600;">Đăng xuất</a>
        `;
    }
}

function dangXuat() {
    localStorage.removeItem("dangnhap");
    location.reload();
}

// load khi mở trang
hienThiUser();