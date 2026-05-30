-- Database: phukienshop
-- Tạo database cho shop phụ kiện
-- Sử dụng file này để import vào MySQL qua WAMP

-- Xóa database nếu tồn tại (tuỳ chọn)
DROP DATABASE IF EXISTS phukienshop;

-- Tạo database
CREATE DATABASE phukienshop
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- Sử dụng database
USE phukienshop;

-- =====================================================
-- Bảng PRODUCTS (Sản phẩm)
-- =====================================================
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL COMMENT 'Tên sản phẩm',
  description TEXT COMMENT 'Mô tả sản phẩm',
  price DECIMAL(10, 2) NOT NULL COMMENT 'Giá sản phẩm',
  image_url VARCHAR(255) COMMENT 'Đường dẫn ảnh',
  category VARCHAR(100) COMMENT 'Danh mục',
  stock INT DEFAULT 100 COMMENT 'Tồn kho',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_category (category),
  INDEX idx_price (price)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Bảng CUSTOMERS (Khách hàng)
-- =====================================================
CREATE TABLE customers (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL COMMENT 'Tên khách hàng',
  email VARCHAR(255) UNIQUE COMMENT 'Email',
  phone VARCHAR(20) COMMENT 'Số điện thoại',
  address TEXT COMMENT 'Địa chỉ',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Bảng ORDERS (Đơn hàng)
-- =====================================================
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT COMMENT 'Mã khách hàng',
  total_price DECIMAL(10, 2) NOT NULL COMMENT 'Tổng tiền',
  status VARCHAR(50) DEFAULT 'pending' COMMENT 'Trạng thái (pending, confirmed, shipped, delivered, cancelled)',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Bảng ORDER_ITEMS (Chi tiết đơn hàng)
-- =====================================================
CREATE TABLE order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL COMMENT 'Mã đơn hàng',
  product_id INT NOT NULL COMMENT 'Mã sản phẩm',
  quantity INT NOT NULL DEFAULT 1 COMMENT 'Số lượng',
  price DECIMAL(10, 2) NOT NULL COMMENT 'Giá tại thời điểm mua',
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE RESTRICT,
  INDEX idx_order_id (order_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- Bảng CART (Giỏ hàng tạm)
-- =====================================================
CREATE TABLE cart (
  id INT AUTO_INCREMENT PRIMARY KEY,
  session_id VARCHAR(255) NOT NULL COMMENT 'Session ID khách hàng',
  product_id INT NOT NULL COMMENT 'Mã sản phẩm',
  quantity INT NOT NULL DEFAULT 1 COMMENT 'Số lượng',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
  UNIQUE KEY unique_session_product (session_id, product_id),
  INDEX idx_session_id (session_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- DỮ LIỆU: Sản phẩm
-- =====================================================
INSERT INTO products (name, description, price, image_url, category, stock) VALUES
(
  'Tai nghe Bluetooth',
  'Âm thanh sống động, đeo êm và kết nối nhanh với điện thoại hoặc máy tính bảng.',
  399000,
  'images/headphone.jpg',
  'Tai nghe',
  50
),
(
  'Ốp lưng chống sốc',
  'Bảo vệ toàn diện, kiểu dáng thời trang và nhiều màu sắc phù hợp mọi máy.',
  159000,
  'images/op-lung-silicon.jpg',
  'Ốp lưng',
  75
),
(
  'Sạc dự phòng 10000mAh',
  'Thiết kế mỏng nhẹ, hỗ trợ sạc nhanh cho điện thoại và tai nghe không dây.',
  249000,
  'images/sacduphong.jpg',
  'Sạc dự phòng',
  60
),
(
  'Dây sạc nhanh',
  'Dây sạc bền, hỗ trợ sạc nhanh và bền bỉ cho mọi thiết bị.',
  89000,
  'images/daysac.webp',
  'Dây cáp',
  100
),
(
  'Kính cường lực',
  'Bảo vệ màn hình tối ưu, trong suốt và chống trầy xước hiệu quả.',
  129000,
  'images/kinhcuongluc.webp',
  'Bảo vệ màn hình',
  80
);

-- =====================================================
-- Lệnh kiểm tra dữ liệu
-- =====================================================
-- SELECT * FROM products;
-- SELECT COUNT(*) as total_products FROM products;
-- SELECT * FROM orders;
-- SELECT * FROM cart;

-- =====================================================
-- Ghi chú hữu ích
-- =====================================================
/*
Để sử dụng database này:

1. Mở WAMP và bật MySQL
2. Truy cập phpMyAdmin (http://localhost/phpmyadmin)
3. Chọn "Import" → Chọn file phukienshop.sql → Nhấp "Go"
4. Database sẽ được tạo tự động với dữ liệu sản phẩm

Hoặc qua Command Line MySQL:
  mysql -u root -p < phukienshop.sql

Kết nối trong PHP:
  $host = 'localhost';
  $db = 'phukienshop';
  $user = 'root';
  $pass = '';
  $mysqli = new mysqli($host, $user, $pass, $db);
*/
