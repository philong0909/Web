// ==================== API Configuration ====================

// Tự động nhận diện URL: dùng localhost ở local, hoặc dùng địa chỉ tương đối khi chạy trên Render
const API_URL = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? (window.location.port === '3000' ? '/api' : 'http://localhost:3000/api')
  : (window.location.protocol === 'file:' ? 'http://localhost:3000/api' : '/api');

console.log('🔗 API URL:', API_URL);

// ==================== API Functions ====================

// 1. Lấy tất cả sản phẩm
async function getProducts() {
  try {
    const response = await fetch(`${API_URL}/products`);
    if (!response.ok) throw new Error('Lỗi lấy sản phẩm');
    return await response.json();
  } catch (err) {
    console.error('❌ Lỗi getProducts:', err);
    return [];
  }
}

// 2. Lấy sản phẩm theo danh mục
async function getProductsByCategory(category) {
  try {
    const response = await fetch(`${API_URL}/products/category/${category}`);
    if (!response.ok) throw new Error('Lỗi lấy sản phẩm theo danh mục');
    return await response.json();
  } catch (err) {
    console.error('❌ Lỗi getProductsByCategory:', err);
    return [];
  }
}

// 3. Lấy chi tiết sản phẩm
async function getProductById(id) {
  try {
    const response = await fetch(`${API_URL}/products/${id}`);
    if (!response.ok) throw new Error('Lỗi lấy chi tiết sản phẩm');
    return await response.json();
  } catch (err) {
    console.error('❌ Lỗi getProductById:', err);
    return null;
  }
}

// 4. Tạo đơn hàng
async function createOrder(orderData) {
  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    });
    if (!response.ok) throw new Error('Lỗi tạo đơn hàng');
    return await response.json();
  } catch (err) {
    console.error('❌ Lỗi createOrder:', err);
    return { success: false, error: err.message };
  }
}

// 5. Lấy danh sách đơn hàng
async function getOrders() {
  try {
    const response = await fetch(`${API_URL}/orders`);
    if (!response.ok) throw new Error('Lỗi lấy danh sách đơn hàng');
    return await response.json();
  } catch (err) {
    console.error('❌ Lỗi getOrders:', err);
    return [];
  }
}

// 6. Kiểm tra kết nối server
async function checkServerHealth() {
  try {
    const response = await fetch(`${API_URL.replace('/api', '')}/api/health`);
    if (!response.ok) throw new Error('Server không phản hồi');
    const data = await response.json();
    console.log('✅ Server status:', data.status);
    return true;
  } catch (err) {
    console.error('❌ Lỗi kết nối server:', err);
    return false;
  }
}

// ==================== Ví Dụ Sử Dụng ====================

// Gọi API khi trang load
document.addEventListener('DOMContentLoaded', async () => {
  // Kiểm tra server
  const isServerUp = await checkServerHealth();
  
  if (isServerUp) {
    // Lấy sản phẩm và hiển thị
    const products = await getProducts();
    console.log('📦 Sản phẩm:', products);
  } else {
    console.warn('⚠️ Server không khả dụng, sử dụng dữ liệu local');
  }
});

// (Đã loại bỏ mã lắng nghe sự kiện checkout trùng lặp để tránh xung đột với script.js)
