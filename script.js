const heroImages = [
  'images/headphone.jpg',
  'images/op-lung-silicon.jpg',
  'images/sacduphong.jpg',
  'images/daysac.webp',
  'images/kinhcuongluc.webp'
];
let heroIndex = 0;
const heroImg = document.querySelector('.hero-image img');
const changeHeroImage = () => {
  heroImg.classList.add('fade');
  setTimeout(() => {
    heroIndex = (heroIndex + 1) % heroImages.length;
    heroImg.src = heroImages[heroIndex];
    heroImg.classList.remove('fade');
  }, 600);
};
setInterval(changeHeroImage, 2000);

const cartCountEl = document.querySelector('#cart-count');
const cartTotalEl = document.querySelector('#cart-total');
const undoBtn = document.querySelector('#cart-undo');
const clearBtn = document.querySelector('#cart-clear');
const checkoutBtn = document.querySelector('#checkout-btn');
let cartCount = 0;
let cartTotal = 0;
const cartHistory = [];

const formatPrice = value => new Intl.NumberFormat('vi-VN').format(value) + '₫';

const updateCart = () => {
  cartCountEl.textContent = cartCount;
  cartTotalEl.textContent = formatPrice(cartTotal);
  undoBtn.disabled = cartHistory.length === 0;
  clearBtn.disabled = cartCount === 0;
  checkoutBtn.disabled = cartCount === 0;
};

document.querySelectorAll('.add-cart').forEach(button => {
  button.addEventListener('click', event => {
    event.preventDefault();
    const price = Number(button.dataset.price) || 0;
    cartHistory.push(price);
    cartCount += 1;
    cartTotal += price;
    updateCart();
  });
});

undoBtn.addEventListener('click', () => {
  if (cartHistory.length === 0) return;
  const lastPrice = cartHistory.pop();
  cartCount = Math.max(0, cartCount - 1);
  cartTotal = Math.max(0, cartTotal - lastPrice);
  updateCart();
});

clearBtn.addEventListener('click', () => {
  cartHistory.length = 0;
  cartCount = 0;
  cartTotal = 0;
  updateCart();
});

// Checkout button handler
checkoutBtn.addEventListener('click', async () => {
  if (cartCount === 0) {
    alert('🛒 Vui lòng thêm sản phẩm vào giỏ hàng');
    return;
  }

  const customerName = prompt('Nhập tên của bạn:');
  if (!customerName) return;

  const customerEmail = prompt('Nhập email:');
  if (!customerEmail) return;

  const customerPhone = prompt('Nhập số điện thoại:');
  if (!customerPhone) return;

  const customerAddress = prompt('Nhập địa chỉ giao hàng:');
  if (!customerAddress) return;

  // Prepare order data
  const orderData = {
    customer_name: customerName,
    customer_email: customerEmail,
    customer_phone: customerPhone,
    customer_address: customerAddress,
    items: cartHistory.map((price, index) => ({
      product_id: index + 1,
      quantity: 1,
      price: price
    })),
    total_price: cartTotal
  };

  // Send order to server
  try {
    const apiBase = typeof API_URL !== 'undefined' ? API_URL : '/api';
    const response = await fetch(`${apiBase}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    });

    const result = await response.json();
    
    if (result.success) {
      alert(`✅ ${result.message}\n📦 Mã đơn hàng: ${result.order_id}\n\nCảm ơn bạn đã mua hàng!`);
      cartHistory.length = 0;
      cartCount = 0;
      cartTotal = 0;
      updateCart();
    } else {
      alert(`❌ ${result.error || 'Lỗi khi đặt hàng'}`);
    }
  } catch (err) {
    console.error('Lỗi:', err);
    alert('❌ Không thể kết nối đến server. Vui lòng kiểm tra lại.');
  }
});
