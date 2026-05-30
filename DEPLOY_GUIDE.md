# 🛍️ Hướng Dẫn Deploy Phụ Kiện Shop Lên Render

## 📋 Yêu Cầu
- Tài khoản GitHub
- Tài khoản Render.com
- MySQL Database (sử dụng Render hoặc bên ngoài)

---

## 🚀 BƯỚC 1: Upload Code Lên GitHub

### 1. Khởi tạo Git (nếu chưa có)
```bash
cd c:\Users\Administrator\Desktop\WebPKDT
git init
git add .
git commit -m "Initial commit - phukienshop backend"
```

### 2. Tạo Repository trên GitHub
- Đi tới [github.com/new](https://github.com/new)
- Tạo repo tên `phukienshop`
- Không khởi tạo README

### 3. Push Code
```bash
git remote add origin https://github.com/YOUR_USERNAME/phukienshop.git
git branch -M main
git push -u origin main
```

---

## 🗄️ BƯỚC 2: Tạo MySQL Database Trên Render

### Tùy Chọn A: Sử dụng MySQL Trên Render
1. Đăng nhập [render.com](https://render.com)
2. Dashboard → **Databases** → **Create**
3. Chọn **MySQL**
4. Điền thông tin:
   - **Name:** `phukienshop-db`
   - **Region:** Singapore hoặc gần bạn nhất
5. Chọn plan (Free hoặc Paid)
6. **Create Database**
7. Sao chép connection string (sẽ dùng sau)

### Tùy Chọn B: Sử dụng Database Hiện Có
Nếu bạn đã có database khác (AWS RDS, Digital Ocean, etc.), sao chép connection string.

### 8. Import SQL Schema
Sau khi database được tạo:
1. Vào **Console** của database trên Render
2. Chạy toàn bộ file `phukienshop.sql`
3. Database sẽ có 3 bảng: `products`, `customers`, `orders`, `order_items`

---

## 🌐 BƯỚC 3: Deploy Backend Lên Render

### 1. Tạo Web Service Mới
- Dashboard → **New +** → **Web Service**
- Kết nối GitHub repository `phukienshop`

### 2. Cấu Hình Build & Deploy
| Setting | Value |
|---------|-------|
| **Name** | phukienshop-api |
| **Environment** | Node |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Region** | Singapore |
| **Plan** | Free (hoặc Paid) |

> Nếu Render báo lỗi không tìm thấy `package.json`, kiểm tra lại thư mục gốc của repo. Nếu dự án nằm trong một thư mục con, hãy dùng `render.yaml` để chỉ định `root: .` cho dịch vụ.

### 3. Thêm Environment Variables
Nhấn **Environment** → Thêm các biến:
```
DB_HOST=<lấy từ database connection string>
DB_USER=<user từ database>
DB_PASSWORD=<password từ database>
DB_NAME=phukienshop
NODE_ENV=production
```

**Cách lấy Database Credentials từ Render:**
- Vào Database → Connection String
- Định dạng: `mysql://user:password@host:port/database`
- Tách ra:
  - `DB_HOST` = host
  - `DB_USER` = user
  - `DB_PASSWORD` = password
  - `DB_NAME` = phukienshop

### 4. Deploy
- Nhấn **Create Web Service**
- Render sẽ tự động build & deploy (2-5 phút)
- Copy URL như: `https://phukienshop-api.onrender.com`

---

## 💻 BƯỚC 4: Deploy Frontend Lên Render

### 1. Tạo Static Site
- Dashboard → **New +** → **Static Site**
- Kết nối GitHub repository `phukienshop`

### 2. Cấu Hình
| Setting | Value |
|---------|-------|
| **Name** | phukienshop-web |
| **Branch** | main |
| **Build Command** | (để trống) |
| **Publish Directory** | `.` |

### 3. Deploy
- Nhấn **Create Static Site**
- Frontend sẽ live tại: `https://phukienshop-web.onrender.com`

---

## 🔗 BƯỚC 5: Kết Nối Frontend với Backend

Cập nhật `script.js` để gọi API từ server:

```javascript
const API_URL = 'https://phukienshop-api.onrender.com/api';

// Lấy sản phẩm từ API
fetch(`${API_URL}/products`)
  .then(res => res.json())
  .then(data => console.log(data));

// Tạo đơn hàng
fetch(`${API_URL}/orders`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    customer_name: 'Tên khách',
    customer_email: 'email@gmail.com',
    customer_phone: '0123456789',
    customer_address: 'Địa chỉ',
    items: [{ product_id: 1, quantity: 2, price: 50000 }],
    total_price: 100000
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

---

## ✅ Kiểm Tra Kết Nối

### Test API
```bash
curl https://phukienshop-api.onrender.com/api/health
# Kết quả: {"status":"OK"}
```

### Test Database
Vào dashboard Render → Web Service → **Logs**
- Nếu không có lỗi = Database kết nối thành công ✅

---

## 🐛 Troubleshooting

| Vấn Đề | Giải Pháp |
|--------|----------|
| **Database connection failed** | Kiểm tra Environment Variables, DB_HOST, credentials |
| **Port not found** | Xóa hardcoded port, dùng `process.env.PORT \|\| 3000` |
| **Module not found** | Chạy `npm install` locally, push `package-lock.json` |
| **CORS error** | Server đã có `cors()` middleware |

---

## 📱 Tệp Quan Trọng
```
phukienshop/
├── server.js          ← Backend chính
├── package.json       ← Dependencies
├── .env.example       ← Mẫu env
├── phukienshop.sql    ← Database schema
├── index.html         ← Frontend
├── script.js          ← Client-side logic
└── style.css          ← Styling
```

---

## 🔄 Cập Nhật Sau Deploy

Mỗi khi bạn `git push` lên GitHub → Render tự động rebuild & deploy! 🚀

---

**Có câu hỏi gì không?** 💬

