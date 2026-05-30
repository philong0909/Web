# 🛍️ Phụ Kiện Shop - E-Commerce Application

Website bán phụ kiện điện thoại và công nghệ - kết nối Frontend + Backend + Database

---

## 📋 Cấu Trúc Dự Án

```
phukienshop/
├── index.html           ← Frontend chính
├── style.css            ← Stylesheet
├── script.js            ← Client-side logic (cart, UI)
├── api.js               ← API client functions
├── server.js            ← Node.js Express server
├── package.json         ← Dependencies
├── .env.example         ← Mẫu environment variables
├── phukienshop.sql      ← Database schema
├── DEPLOY_GUIDE.md      ← Hướng dẫn deploy lên Render
└── images/              ← Hình ảnh sản phẩm
```

---

## 🚀 Setup Local (Chạy trên máy tính)

### 1️⃣ Cài Đặt MySQL
- Tải [XAMPP](https://www.apachefriends.org/) hoặc [MySQL Community Server](https://dev.mysql.com/downloads/mysql/)
- Khởi động MySQL Server
- Tạo Database: `phukienshop`

### 2️⃣ Import Database
```bash
# Mở MySQL
mysql -u root -p

# Hoặc dùng MySQL Workbench/phpMyAdmin
# Paste toàn bộ nội dung file phukienshop.sql
```

### 3️⃣ Cài Đặt Dependencies
```bash
cd phukienshop/
npm install
```

### 4️⃣ Cấu Hình Environment
```bash
# Copy .env.example sang .env
cp .env.example .env

# Chỉnh sửa .env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=phukienshop
PORT=3000
```

### 5️⃣ Chạy Server
```bash
npm start
# Hoặc: npm run dev (sử dụng nodemon)
```

**Kết quả:**
```
🚀 Server chạy tại http://localhost:3000
```

### 6️⃣ Mở Website
- Mở browser: `http://localhost:3000`
- Thêm sản phẩm vào giỏ
- Nhấn "Đặt hàng" để tạo đơn hàng

---

## 📌 API Endpoints

| Method | Endpoint | Mô Tả |
|--------|----------|-------|
| `GET` | `/api/products` | Lấy tất cả sản phẩm |
| `GET` | `/api/products/:id` | Lấy chi tiết sản phẩm |
| `GET` | `/api/products/category/:cat` | Lấy sản phẩm theo danh mục |
| `POST` | `/api/orders` | Tạo đơn hàng mới |
| `GET` | `/api/orders` | Lấy danh sách đơn hàng |
| `GET` | `/api/health` | Kiểm tra server status |

### Ví dụ Request

**Lấy sản phẩm:**
```bash
curl http://localhost:3000/api/products
```

**Tạo đơn hàng:**
```bash
curl -X POST http://localhost:3000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "Nguyễn Văn A",
    "customer_email": "a@gmail.com",
    "customer_phone": "0123456789",
    "customer_address": "123 Nguyễn Huệ, TP.HCM",
    "items": [{"product_id": 1, "quantity": 2, "price": 399000}],
    "total_price": 798000
  }'
```

---

## 🔧 Troubleshooting

### ❌ Lỗi: "Cannot find module mysql2"
```bash
npm install mysql2
```

### ❌ Lỗi: "Connection refused 127.0.0.1:3306"
- Kiểm tra MySQL Server có chạy không
- Kiểm tra DB_HOST, DB_USER, DB_PASSWORD trong .env

### ❌ Lỗi: "Unknown database 'phukienshop'"
```bash
# Import lại SQL
mysql -u root < phukienshop.sql
```

### ❌ CORS Error
- Server đã có CORS middleware
- Kiểm tra API_URL trong `api.js`

---

## 📱 Tính Năng

✅ Hiển thị sản phẩm từ Database  
✅ Giỏ hàng với tính tổng tiền  
✅ Tạo đơn hàng với thông tin khách hàng  
✅ Lưu đơn hàng vào Database  
✅ Responsive Design  
✅ Hỗ trợ Tiếng Việt  

---

## 🌐 Deploy Lên Render

Xem file [DEPLOY_GUIDE.md](./DEPLOY_GUIDE.md) để hướng dẫn chi tiết

**Tóm tắt:**
1. Push code lên GitHub
2. Tạo MySQL Database trên Render
3. Deploy Backend (Web Service) lên Render
4. Deploy Frontend (Static Site) lên Render
5. Kết nối Frontend với Backend API

---

## 💡 Tips

- **Phát triển local:** Dùng `npm run dev` để auto-reload khi thay đổi code
- **Test API:** Dùng Postman hoặc curl để test endpoints
- **Database Management:** Dùng MySQL Workbench để quản lý dễ hơn
- **Logs:** Kiểm tra console.log() trong server.js để debug

---

## 📞 Liên Hệ

- **Email:** support@phukienshop.vn
- **Phone:** 0123 456 789

---

**Happy Coding! 🚀**

