# 📌 Hướng Dẫn GitHub - Upload Code Lên GitHub

## 🔐 Bước 1: Tạo Tài Khoản GitHub (nếu chưa có)
1. Truy cập [github.com](https://github.com)
2. Nhấn **Sign up**
3. Điền email, password, username
4. Xác nhận tài khoản

---

## 🔧 Bước 2: Cài Đặt Git

### Windows:
1. Tải [Git for Windows](https://git-scm.com/download/win)
2. Chạy installer, chọn **Next** liên tục
3. Mở PowerShell/Command Prompt, kiểm tra:
```bash
git --version
```

---

## 📤 Bước 3: Upload Code Lên GitHub

### 3.1 Tạo Repository Trên GitHub
1. Đăng nhập GitHub
2. Nhấn **+** → **New repository**
3. Repository name: `phukienshop`
4. Description: `E-commerce website for phone accessories`
5. Public (để mọi người thấy)
6. **Create repository**

### 3.2 Cấu Hình Git Lần Đầu
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@gmail.com"
```

### 3.3 Khởi Tạo Git trong Project
```bash
cd c:\Users\Administrator\Desktop\WebPKDT
git init
git add .
git commit -m "Initial commit - phukienshop backend"
```

### 3.4 Kết Nối & Push
```bash
# Thay YOUR_USERNAME bằng username GitHub của bạn
git remote add origin https://github.com/YOUR_USERNAME/phukienshop.git
git branch -M main
git push -u origin main
```

**Nhập GitHub credentials khi được yêu cầu:**
- Username: `YOUR_USERNAME`
- Password: Dùng **Personal Access Token** (xem phía dưới)

---

## 🔑 Tạo Personal Access Token (Token Thay Cho Password)

**Tại sao:** GitHub không cho phép dùng password trực tiếp từ terminal

### Bước:
1. GitHub → **Settings** → **Developer settings** → **Personal access tokens**
2. **Generate new token (classic)**
3. Token name: `deploy-token`
4. Scope: Chọn `repo` (full control of private repositories)
5. **Generate token**
6. **Copy token** (sẽ không hiển thị lại)
7. Dùng token này thay cho password khi push

```bash
git push -u origin main
# Username: YOUR_USERNAME
# Password: PASTE_YOUR_TOKEN_HERE
```

---

## ✅ Kiểm Tra Kết Nối

Mở: `https://github.com/YOUR_USERNAME/phukienshop`

Bạn sẽ thấy tất cả files đã được upload ✅

---

## 🔄 Cập Nhật Code Sau Này

Mỗi khi bạn thay đổi code:
```bash
git add .
git commit -m "Fix: update API URL"
git push origin main
```

---

## 🆘 Troubleshooting

### ❌ Lỗi: "Permission denied (publickey)"
→ Dùng HTTPS token thay vì SSH:
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/phukienshop.git
```

### ❌ Lỗi: "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/phukienshop.git
```

### ❌ Lỗi: "Authentication failed"
→ Kiểm tra token có hết hạn không
→ Tạo token mới theo hướng dẫn trên

---

## 📋 Checklist Trước Deploy

- [ ] Code push lên GitHub thành công
- [ ] Repository là **Public** hoặc Render có access
- [ ] Có file `package.json`, `server.js`, `.env.example`
- [ ] Có file `phukienshop.sql` để import Database
- [ ] Test local thành công: `npm start`

---

**Next Step:** Đọc [DEPLOY_GUIDE.md](./DEPLOY_GUIDE.md) để deploy lên Render

