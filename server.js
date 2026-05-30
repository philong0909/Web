const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('./'));

// ==================== IN-MEMORY DATABASE (MOCK) ====================
const products = [
  {
    id: 1,
    name: 'Tai nghe Bluetooth',
    description: 'Âm thanh sống động, đeo êm và kết nối nhanh với điện thoại hoặc máy tính bảng.',
    price: 399000,
    image_url: 'images/headphone.jpg',
    category: 'Tai nghe',
    stock: 50
  },
  {
    id: 2,
    name: 'Ốp lưng chống sốc',
    description: 'Bảo vệ toàn diện, kiểu dáng thời trang và nhiều màu sắc phù hợp mọi máy.',
    price: 159000,
    image_url: 'images/op-lung-silicon.jpg',
    category: 'Ốp lưng',
    stock: 75
  },
  {
    id: 3,
    name: 'Sạc dự phòng 10000mAh',
    description: 'Thiết kế mỏng nhẹ, hỗ trợ sạc nhanh cho điện thoại và tai nghe không dây.',
    price: 249000,
    image_url: 'images/sacduphong.jpg',
    category: 'Sạc dự phòng',
    stock: 60
  },
  {
    id: 4,
    name: 'Dây sạc nhanh',
    description: 'Dây sạc bền, hỗ trợ sạc nhanh và bền bỉ cho mọi thiết bị.',
    price: 89000,
    image_url: 'images/daysac.webp',
    category: 'Dây cáp',
    stock: 100
  },
  {
    id: 5,
    name: 'Kính cường lực',
    description: 'Bảo vệ màn hình tối ưu, trong suốt và chống trầy xước hiệu quả.',
    price: 129000,
    image_url: 'images/kinhcuongluc.webp',
    category: 'Bảo vệ màn hình',
    stock: 80
  }
];

const customers = [];
const orders = [];
const order_items = [];
let nextCustomerId = 1;
let nextOrderId = 1;
let nextOrderItemId = 1;

// ==================== API ROUTES ====================

// 1. Lấy tất cả sản phẩm
app.get('/api/products', (req, res) => {
  res.json(products);
});

// 2. Lấy sản phẩm theo danh mục
app.get('/api/products/category/:category', (req, res) => {
  const category = req.params.category;
  const filtered = products.filter(p => p.category === category);
  res.json(filtered);
});

// 3. Lấy sản phẩm theo ID
app.get('/api/products/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  if (!product) {
    res.status(404).json({ error: 'Không tìm thấy sản phẩm' });
  } else {
    res.json(product);
  }
});

// 4. Tạo đơn hàng mới
app.post('/api/orders', (req, res) => {
  const { customer_name, customer_email, customer_phone, customer_address, items, total_price } = req.body;

  try {
    // Thêm khách hàng vào bộ nhớ tạm
    const newCustomer = {
      id: nextCustomerId++,
      name: customer_name,
      email: customer_email,
      phone: customer_phone,
      address: customer_address,
      created_at: new Date()
    };
    customers.push(newCustomer);

    // Thêm đơn hàng vào bộ nhớ tạm
    const newOrder = {
      id: nextOrderId++,
      customer_id: newCustomer.id,
      total_price: total_price,
      status: 'pending',
      created_at: new Date()
    };
    orders.push(newOrder);

    // Thêm chi tiết đơn hàng vào bộ nhớ tạm
    if (Array.isArray(items)) {
      for (const item of items) {
        order_items.push({
          id: nextOrderItemId++,
          order_id: newOrder.id,
          product_id: item.product_id,
          quantity: item.quantity || 1,
          price: item.price
        });
      }
    }

    res.json({ 
      success: true, 
      order_id: newOrder.id,
      message: 'Đặt hàng thành công' 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Lỗi khi đặt hàng' });
  }
});

// 5. Lấy danh sách đơn hàng
app.get('/api/orders', (req, res) => {
  // Trả về danh sách đơn hàng mới nhất lên đầu
  const sortedOrders = [...orders].reverse();
  res.json(sortedOrders);
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

// Chạy server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server chạy tại http://localhost:${PORT}`);
});
