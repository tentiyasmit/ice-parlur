/* ============================================================
   VELOUR CREAMERY — JavaScript
   ============================================================ */

// ---- DATA ----
const menuData = {
  scoops: [
    { name: "Strawberry Bliss",       emoji: "🍓", desc: "Fresh strawberries churned into velvety cream with a hint of vanilla.",     price: "₹180", badge: "Popular", popular: true },
    { name: "Dark Velvet Chocolate",  emoji: "🍫", desc: "Belgian 72% dark chocolate gelato with a silky, intense finish.",           price: "₹220", badge: "Bestseller", popular: true },
    { name: "Pistachio Royale",       emoji: "🌿", desc: "Sicilian pistachio paste blended with organic cream. Nutty perfection.",    price: "₹260", badge: "Premium", popular: false },
    { name: "Salted Caramel Swirl",   emoji: "🧂", desc: "Buttery caramel with a pinch of Himalayan salt for the perfect balance.",   price: "₹200", badge: "Fan Fave", popular: false },
    { name: "Cookies & Cream",        emoji: "🍪", desc: "Crumbled Oreo cookies folded into our signature vanilla base.",             price: "₹195", badge: "Classic", popular: false },
    { name: "Lavender Honey",         emoji: "💜", desc: "Delicate French lavender infused with raw wildflower honey.",               price: "₹290", badge: "Artisan", popular: false },
    { name: "Matcha Zen",             emoji: "🍵", desc: "Ceremonial grade matcha from Japan blended into a dreamy green gelato.",     price: "₹270", badge: "New", popular: false },
    { name: "Birthday Cake Bash",     emoji: "🎂", desc: "Rainbow sprinkles, vanilla cake crumbles, and a festive frosting swirl.",   price: "₹210", badge: "Festive", popular: false },
  ],
  sundaes: [
    { name: "Royal Sundae",           emoji: "👑", desc: "Three premium scoops, hot fudge, caramel, whipped cream and a cherry.",     price: "₹380", badge: "Signature", popular: true },
    { name: "Berry Bliss Bowl",       emoji: "🫐", desc: "Mixed berry compote, vanilla gelato, granola and fresh seasonal fruits.",   price: "₹340", badge: "Healthy", popular: false },
    { name: "Choco Lava Delight",     emoji: "🌋", desc: "Warm brownie base topped with dark chocolate gelato and molten sauce.",     price: "₹420", badge: "Indulgent", popular: true },
    { name: "Lotus Biscoff Dream",    emoji: "🌸", desc: "Creamy Biscoff spread, caramel ice cream and crushed cookie layers.",       price: "₹360", badge: "Trending", popular: false },
    { name: "Tropical Paradise",      emoji: "🏝️", desc: "Mango sorbet, coconut gelato, pineapple salsa and toasted coconut flakes.", price: "₹350", badge: "Summer", popular: false },
    { name: "Velour Grand Sundae",    emoji: "✨", desc: "Our showstopper — 5 scoops, 3 sauces, gold leaf, and popping candy.",      price: "₹680", badge: "Luxury", popular: false },
  ],
  sorbets: [
    { name: "Alphonso Mango",         emoji: "🥭", desc: "Pure Alphonso mango pulp transformed into a sunshine-yellow sorbet.",       price: "₹190", badge: "Seasonal", popular: true },
    { name: "Watermelon Mint",        emoji: "🍉", desc: "Fresh watermelon juice with a refreshing burst of garden mint.",             price: "₹170", badge: "Refreshing", popular: false },
    { name: "Lemon Zest",             emoji: "🍋", desc: "Tangy Sicilian lemon sorbet with zesty peel and a sweet undertone.",         price: "₹180", badge: "Classic", popular: false },
    { name: "Passion Fruit Bliss",    emoji: "💛", desc: "Exotic passion fruit sorbet — tart, tropical, and utterly refreshing.",     price: "₹210", badge: "Exotic", popular: false },
    { name: "Rose Petal",             emoji: "🌹", desc: "Fragrant Damask rose water sorbet with a delicate floral sweetness.",        price: "₹220", badge: "Artisan", popular: false },
    { name: "Guava Chilli",           emoji: "🌶️", desc: "Sweet guava sorbet with a kick of chilli — a bold flavour adventure.",     price: "₹195", badge: "Daring", popular: false },
  ],
  shakes: [
    { name: "Triple Chocolate Shake", emoji: "🍫", desc: "Dark, milk, and white chocolate blended with premium gelato. Decadent.",    price: "₹320", badge: "Bestseller", popular: true },
    { name: "Strawberry Dream",       emoji: "🍓", desc: "Fresh strawberries, strawberry gelato, and vanilla milkshake base.",         price: "₹280", badge: "Refreshing", popular: false },
    { name: "Peanut Butter Fudge",    emoji: "🥜", desc: "Creamy peanut butter, banana, and chocolate fudge swirl shake.",            price: "₹350", badge: "Indulgent", popular: false },
    { name: "Matcha Latte Shake",     emoji: "🍵", desc: "Ceremonial matcha blended with vanilla gelato and oat milk.",               price: "₹340", badge: "Premium", popular: false },
    { name: "Mango Lassi Shake",      emoji: "🥭", desc: "Alphonso mango, Greek yoghurt, saffron and cardamom fusion.",               price: "₹295", badge: "Signature", popular: true },
    { name: "Cookies Crumble Shake",  emoji: "🍪", desc: "Oreo blended with vanilla gelato, topped with whipped cream mountain.",     price: "₹310", badge: "Fan Fave", popular: false },
  ]
};

// ---- NAVBAR SCROLL ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// ---- MENU TABS ----
let currentTab = 'scoops';
const menuGrid = document.getElementById('menuGrid');

function renderMenu(tab) {
  const items = menuData[tab];
  menuGrid.innerHTML = '';
  items.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'menu-card' + (item.popular ? ' popular' : '');
    card.id = `menuCard_${tab}_${i}`;
    card.innerHTML = `
      <div class="menu-card-emoji">${item.emoji}</div>
      <h3 class="menu-card-name">${item.name}</h3>
      <p class="menu-card-desc">${item.desc}</p>
      <div class="menu-card-footer">
        <div>
          <span class="menu-card-price">${item.price}</span>
          <span class="menu-card-badge">${item.badge}</span>
        </div>
        <button class="menu-card-add" aria-label="Add to cart">+</button>
      </div>
    `;
    card.style.animationDelay = `${i * 0.07}s`;
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    menuGrid.appendChild(card);

    // Click card to add item
    card.addEventListener('click', () => {
      addToCart(item);
    });

    // Prevent propagation if user clicked the add button explicitly
    const addBtn = card.querySelector('.menu-card-add');
    addBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      addToCart(item);
    });

    // Animate in
    setTimeout(() => {
      card.style.transition = 'all 0.45s cubic-bezier(0.4,0,0.2,1)';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 50 + i * 70);
  });
}

document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentTab = btn.dataset.tab;
    renderMenu(currentTab);
  });
});

renderMenu('scoops');

// ---- REVEAL ON SCROLL ----
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- TESTIMONIALS CAROUSEL ----
let currentSlide = 0;
const testiTrack = document.getElementById('testiTrack');
const dots = document.querySelectorAll('.dot');

function goToSlide(idx) {
  const isMobile = window.innerWidth <= 768;
  const offset = isMobile ? idx * 100 : idx * 50;
  testiTrack.style.transform = `translateX(-${offset}%)`;
  dots.forEach(d => d.classList.remove('active'));
  dots[idx]?.classList.add('active');
  currentSlide = idx;
}

dots.forEach(dot => {
  dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.idx)));
});

// Auto advance
let autoSlide = setInterval(() => {
  const maxSlide = window.innerWidth <= 768 ? 3 : 2;
  goToSlide((currentSlide + 1) % (maxSlide + 1));
}, 4500);

testiTrack.addEventListener('mouseenter', () => clearInterval(autoSlide));
testiTrack.addEventListener('mouseleave', () => {
  autoSlide = setInterval(() => {
    const maxSlide = window.innerWidth <= 768 ? 3 : 2;
    goToSlide((currentSlide + 1) % (maxSlide + 1));
  }, 4500);
});

// ---- CONTACT FORM ----
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  // Simulate form submit
  const submitBtn = document.getElementById('submitReserveBtn');
  submitBtn.textContent = 'Processing...';
  submitBtn.disabled = true;

  setTimeout(() => {
    toast.classList.add('show');
    contactForm.reset();
    submitBtn.textContent = 'Confirm Reservation';
    submitBtn.disabled = false;

    setTimeout(() => toast.classList.remove('show'), 4500);
  }, 1500);
});

// ---- ORDER BUTTONS ----
const specialsData = {
  orderBtn1: { name: "Rose Petal & Pistachio", price: "₹320", emoji: "🌹" },
  orderBtn2: { name: "Black Truffle Chocolate", price: "₹580", emoji: "🍫" },
  orderBtn3: { name: "Saffron Alphonso Royale", price: "₹420", emoji: "🥭" }
};
['orderBtn1','orderBtn2','orderBtn3'].forEach(id => {
  const btn = document.getElementById(id);
  if (!btn) return;
  btn.addEventListener('click', () => {
    btn.textContent = '✓ Added!';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    addToCart(specialsData[id]);
    openCart();
    setTimeout(() => {
      btn.textContent = 'Order Now';
      btn.style.background = '';
    }, 2000);
  });
});

// ---- SMOOTH NAV HIGHLIGHT ----
const sections = document.querySelectorAll('section[id]');
const navLinkEls = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinkEls.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.style.color = 'var(--text-light)';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

// ---- PARALLAX ON HERO IMAGE ----
const heroImg = document.getElementById('heroImg');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  if (heroImg && scrollY < window.innerHeight) {
    heroImg.style.transform = `translateY(${scrollY * 0.08}px)`;
  }
});

// ---- CURSOR GLOW EFFECT ----
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed; width: 300px; height: 300px; border-radius: 50%;
  background: radial-gradient(circle, rgba(236,72,153,0.06) 0%, transparent 70%);
  pointer-events: none; z-index: 0; transform: translate(-50%,-50%);
  transition: left 0.15s ease, top 0.15s ease;
`;
document.body.appendChild(glow);
document.addEventListener('mousemove', (e) => {
  glow.style.left = `${e.clientX}px`;
  glow.style.top = `${e.clientY}px`;
});

console.log('🍦 Velour Creamery — Premium Experience Loaded ✨');

// ============================================================
// VELOUR CREAMERY — CART & ORDERING SYSTEM STATE & LOGIC
// ============================================================
let cart = [];
let orderType = 'delivery'; // 'delivery' or 'pickup'
let paymentMethod = 'card'; // 'card', 'upi', 'cod'
let upiTimerInterval;
let trackerInterval;

// DOM Elements
const openCartBtn = document.getElementById('openCartBtn');
const floatingCartBtn = document.getElementById('floatingCartBtn');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartBadgeCount = document.getElementById('cartBadgeCount');
const floatingCartBadgeCount = document.getElementById('floatingCartBadgeCount');
const cartCountHeader = document.getElementById('cartCountHeader');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDeliveryFee = document.getElementById('cartDeliveryFee');
const cartGrandTotal = document.getElementById('cartGrandTotal');
const checkoutBtn = document.getElementById('checkoutBtn');

// Checkout DOM Elements
const checkoutModalOverlay = document.getElementById('checkoutModalOverlay');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const detailsForm = document.getElementById('detailsForm');
const cardForm = document.getElementById('cardForm');
const checkoutModal = document.getElementById('checkoutModal');

// Steps Content
const stepContentDetails = document.getElementById('stepContentDetails');
const stepContentPayment = document.getElementById('stepContentPayment');
const stepContentProcessing = document.getElementById('stepContentProcessing');
const stepContentTracking = document.getElementById('stepContentTracking');

// Progress indicators
const pStep1 = document.getElementById('pStep1');
const pStep2 = document.getElementById('pStep2');
const pStep3 = document.getElementById('pStep3');
const pLine1 = document.getElementById('pLine1');
const pLine2 = document.getElementById('pLine2');

// Toggle order type
const typeDelivery = document.getElementById('typeDelivery');
const typePickup = document.getElementById('typePickup');
const deliveryAddressGroup = document.getElementById('deliveryAddressGroup');
const orderAddress = document.getElementById('orderAddress');

// Payment method selector
const payTabCard = document.getElementById('payTabCard');
const payTabUpi = document.getElementById('payTabUpi');
const payTabCod = document.getElementById('payTabCod');
const viewCard = document.getElementById('viewCard');
const viewUpi = document.getElementById('viewUpi');
const viewCod = document.getElementById('viewCod');

// credit card live update inputs
const inputCardName = document.getElementById('inputCardName');
const inputCardNumber = document.getElementById('inputCardNumber');
const inputCardExpiry = document.getElementById('inputCardExpiry');
const inputCardCvv = document.getElementById('inputCardCvv');
const creditCard = document.getElementById('creditCard');

// credit card display fields
const cardNameDisp = document.getElementById('cardNameDisp');
const cardNumDisp = document.getElementById('cardNumDisp');
const cardExpiryDisp = document.getElementById('cardExpiryDisp');
const cardCvvDisp = document.getElementById('cardCvvDisp');

// QR timer & simulate
const upiTimer = document.getElementById('upiTimer');
const simulateUpiSuccessBtn = document.getElementById('simulateUpiSuccessBtn');
const placeCodOrderBtn = document.getElementById('placeCodOrderBtn');
const cardPayAmount = document.getElementById('cardPayAmount');

// Tracking details
const dispOrderId = document.getElementById('dispOrderId');
const trackerFill = document.getElementById('trackerFill');
const trackerStatusText = document.getElementById('trackerStatusText');
const receiptItemsList = document.getElementById('receiptItemsList');
const receiptPaymentMethod = document.getElementById('receiptPaymentMethod');
const receiptGrandTotal = document.getElementById('receiptGrandTotal');
const closeTrackerBtn = document.getElementById('closeTrackerBtn');

// Open/Close Cart
function openCart() {
  cartDrawer.classList.add('active');
  cartOverlay.classList.add('active');
}
function closeCart() {
  cartDrawer.classList.remove('active');
  cartOverlay.classList.remove('active');
}

openCartBtn.addEventListener('click', openCart);
floatingCartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// Show/Hide Floating Cart on scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    floatingCartBtn.classList.add('visible');
  } else {
    floatingCartBtn.classList.remove('visible');
  }
});

// Add Item to Cart
function addToCart(menuItem) {
  const priceVal = parseInt(menuItem.price.replace("₹", ""));
  const existingItem = cart.find(item => item.name === menuItem.name);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({
      name: menuItem.name,
      emoji: menuItem.emoji,
      price: priceVal,
      quantity: 1
    });
  }
  updateCartUI();
  
  // Quick bounce animation on cart badges
  [cartBadgeCount, floatingCartBadgeCount].forEach(badge => {
    badge.style.transform = 'scale(1.4)';
    setTimeout(() => badge.style.transform = '', 300);
  });
}

// Update Cart Quantity
function updateQty(name, amount) {
  const item = cart.find(item => item.name === name);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) {
    cart = cart.filter(i => i.name !== name);
  }
  updateCartUI();
}

// Remove from Cart
function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  updateCartUI();
}

// Calculate and Update UI
function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  cartBadgeCount.textContent = totalCount;
  floatingCartBadgeCount.textContent = totalCount;
  cartCountHeader.textContent = totalCount;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
      <div class="empty-cart-view">
        <div class="empty-cart-icon">🍦</div>
        <div class="empty-cart-title">Your bag is empty!</div>
        <p>Add some delicious artisan treats to get started.</p>
      </div>
    `;
    cartSubtotal.textContent = "₹0";
    cartDeliveryFee.textContent = "₹0";
    cartGrandTotal.textContent = "₹0";
    checkoutBtn.disabled = true;
    return;
  }

  // Populate cart items
  cartItemsContainer.innerHTML = '';
  cart.forEach(item => {
    const itemEl = document.createElement('div');
    itemEl.className = 'cart-item';
    itemEl.innerHTML = `
      <div class="cart-item-emoji">${item.emoji}</div>
      <div class="cart-item-details">
        <h4 class="cart-item-name">${item.name}</h4>
        <p class="cart-item-price">₹${item.price} × ${item.quantity}</p>
      </div>
      <div class="cart-item-actions">
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty('${item.name}', -1)">-</button>
          <span class="qty-val">${item.quantity}</span>
          <button class="qty-btn" onclick="updateQty('${item.name}', 1)">+</button>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart('${item.name}')">✕</button>
      </div>
    `;
    cartItemsContainer.appendChild(itemEl);
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  cartSubtotal.textContent = `₹${subtotal}`;

  let deliveryFee = 0;
  if (orderType === 'delivery') {
    deliveryFee = subtotal > 500 ? 0 : 50; // free delivery above 500
  }
  cartDeliveryFee.textContent = deliveryFee === 0 ? "Free" : `₹${deliveryFee}`;

  const grandTotal = subtotal + deliveryFee;
  cartGrandTotal.textContent = `₹${grandTotal}`;
  cardPayAmount.textContent = `₹${grandTotal}`;
  checkoutBtn.disabled = false;
}

// Toggles for Delivery / Pickup
typeDelivery.addEventListener('click', () => {
  typeDelivery.classList.add('active');
  typePickup.classList.remove('active');
  deliveryAddressGroup.style.display = 'block';
  orderAddress.required = true;
  orderType = 'delivery';
  updateCartUI();
});
typePickup.addEventListener('click', () => {
  typePickup.classList.add('active');
  typeDelivery.classList.remove('active');
  deliveryAddressGroup.style.display = 'none';
  orderAddress.required = false;
  orderType = 'pickup';
  updateCartUI();
});

// Checkout trigger
checkoutBtn.addEventListener('click', () => {
  closeCart();
  checkoutModalOverlay.classList.add('active');
  showStep(1);
});

closeCheckoutBtn.addEventListener('click', () => {
  checkoutModalOverlay.classList.remove('active');
  clearInterval(upiTimerInterval);
  clearInterval(trackerInterval);
});

// Checkout Steps Controller
function showStep(stepNum) {
  // Hide all steps
  stepContentDetails.classList.remove('active');
  stepContentPayment.classList.remove('active');
  stepContentProcessing.classList.remove('active');
  stepContentTracking.classList.remove('active');

  pStep1.classList.remove('active');
  pStep2.classList.remove('active');
  pStep3.classList.remove('active');
  pLine1.classList.remove('completed');
  pLine2.classList.remove('completed');

  if (stepNum === 1) {
    stepContentDetails.classList.add('active');
    pStep1.classList.add('active');
  } else if (stepNum === 2) {
    stepContentPayment.classList.add('active');
    pStep1.classList.add('active');
    pLine1.classList.add('completed');
    pStep2.classList.add('active');
    startUPITimer();
  } else if (stepNum === 2.5) {
    stepContentProcessing.classList.add('active');
    pStep1.classList.add('active');
    pLine1.classList.add('completed');
    pStep2.classList.add('active');
  } else if (stepNum === 3) {
    stepContentTracking.classList.add('active');
    pStep1.classList.add('active');
    pLine1.classList.add('completed');
    pStep2.classList.add('active');
    pLine2.classList.add('completed');
    pStep3.classList.add('active');
  }
}

// Step 1 Form Submit
detailsForm.addEventListener('submit', (e) => {
  e.preventDefault();
  showStep(2);
});

// Payment tabs navigation
document.querySelectorAll('.pay-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.pay-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    viewCard.classList.remove('active');
    viewUpi.classList.remove('active');
    viewCod.classList.remove('active');

    paymentMethod = tab.dataset.method;
    if (paymentMethod === 'card') {
      viewCard.classList.add('active');
    } else if (paymentMethod === 'upi') {
      viewUpi.classList.add('active');
      startUPITimer();
    } else if (paymentMethod === 'cod') {
      viewCod.classList.add('active');
      // Update COD texts based on Delivery vs Pickup selection
      const codTitle = document.getElementById('codTitleText');
      const codDesc = document.getElementById('codDescText');
      if (orderType === 'pickup') {
        codTitle.textContent = "Pay at Counter";
        codDesc.textContent = "Pay with cash, card or UPI directly at the creamery store counter when collecting your order.";
      } else {
        codTitle.textContent = "Cash on Delivery";
        codDesc.textContent = "Pay with cash when your delicious ice cream is delivered directly to your doorstep.";
      }
    }
  });
});

// Interactive 3D Card logic
inputCardName.addEventListener('input', (e) => {
  cardNameDisp.textContent = e.target.value.substring(0, 20).toUpperCase() || 'YOUR NAME';
});

inputCardNumber.addEventListener('input', (e) => {
  // Add spaces to number groups
  let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  let formatted = '';
  for (let i = 0; i < value.length; i++) {
    if (i > 0 && i % 4 === 0) formatted += ' ';
    formatted += value[i];
  }
  e.target.value = formatted;
  cardNumDisp.textContent = formatted || '•••• •••• •••• ••••';
});

inputCardExpiry.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
  if (value.length > 2) {
    e.target.value = value.substring(0,2) + '/' + value.substring(2,4);
  } else {
    e.target.value = value;
  }
  cardExpiryDisp.textContent = e.target.value || 'MM/YY';
});

// CVV Focus Flip Card
inputCardCvv.addEventListener('focus', () => {
  creditCard.classList.add('flipped');
});
inputCardCvv.addEventListener('blur', () => {
  creditCard.classList.remove('flipped');
});
inputCardCvv.addEventListener('input', (e) => {
  let value = e.target.value.replace(/\D/g, '');
  e.target.value = value;
  cardCvvDisp.textContent = value || '•••';
});

// UPI QR Timer
function startUPITimer() {
  clearInterval(upiTimerInterval);
  let time = 120; // 2 minutes
  upiTimerInterval = setInterval(() => {
    let minutes = Math.floor(time / 60);
    let seconds = time % 60;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    upiTimer.textContent = `0${minutes}:${seconds}`;
    time--;
    if (time < 0) {
      clearInterval(upiTimerInterval);
      upiTimer.textContent = "Expired";
    }
  }, 1000);
}

// Card Payment Submission
cardForm.addEventListener('submit', (e) => {
  e.preventDefault();
  triggerPaymentAnimation("Visa Card");
});

// UPI Simulation click
simulateUpiSuccessBtn.addEventListener('click', () => {
  triggerPaymentAnimation("UPI Scanner");
});

// COD Order Place
placeCodOrderBtn.addEventListener('click', () => {
  const methodLabel = orderType === 'pickup' ? "Counter Pay" : "Cash on Delivery";
  triggerPaymentAnimation(methodLabel);
});

// Payment animation triggers Step 3 Success
function triggerPaymentAnimation(methodUsed) {
  showStep(2.5);
  const loadingTexts = [
    "Contacting secure servers...",
    "Verifying payment credentials...",
    "Securing credit approvals...",
    "Finalizing order details..."
  ];
  let textIndex = 0;
  const textEl = document.getElementById('processingText');

  const textTimer = setInterval(() => {
    if (textIndex < loadingTexts.length) {
      textEl.textContent = loadingTexts[textIndex];
      textIndex++;
    }
  }, 750);

  setTimeout(() => {
    clearInterval(textTimer);
    receiptPaymentMethod.textContent = methodUsed;
    completeCheckoutFlow();
  }, 3200);
}

// Generate Receipt Summary
function generateReceipt() {
  receiptItemsList.innerHTML = '';
  cart.forEach(item => {
    const row = document.createElement('div');
    row.className = 'receipt-item-row';
    row.innerHTML = `
      <span>${item.name} (x${item.quantity})</span>
      <span>₹${item.price * item.quantity}</span>
    `;
    receiptItemsList.appendChild(row);
  });

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  let deliveryFee = 0;
  if (orderType === 'delivery') {
    deliveryFee = subtotal > 500 ? 0 : 50;
  }

  // Delivery Fee Row
  const delRow = document.createElement('div');
  delRow.className = 'receipt-item-row';
  delRow.innerHTML = `
    <span>Delivery & Packaging</span>
    <span>${deliveryFee === 0 ? "Free" : `₹${deliveryFee}`}</span>
  `;
  receiptItemsList.appendChild(delRow);

  const grandTotal = subtotal + deliveryFee;
  receiptGrandTotal.textContent = `₹${grandTotal}`;
}

// Final Step: Complete purchase and track order
function completeCheckoutFlow() {
  // Generate random order ID
  const randomId = Math.floor(1000 + Math.random() * 9000);
  dispOrderId.textContent = `#VL-${randomId}`;

  // Populate receipt details before clearing cart
  generateReceipt();

  // Reset cart
  cart = [];
  updateCartUI();

  // Clear UPI timer
  clearInterval(upiTimerInterval);

  // Show tracking page
  showStep(3);

  // Start Order status tracking simulation
  let currentStage = 1;
  const stages = [
    { fill: '15%', text: "Order Placed! Our chefs are preparing your artisan scoops.", steps: [1] },
    { fill: '45%', text: "In the Kitchen! Your scoops are being hand-crafted and packed in insulated containers.", steps: [1, 2] },
    { fill: '75%', text: "Out for Delivery! Our delivery partner is heading your way with your fresh delights.", steps: [1, 2, 3] },
    { fill: '100%', text: "Arrived! Enjoy your delicious artisan ice cream. Thank you for choosing Velour Creamery!", steps: [1, 2, 3, 4] }
  ];

  // Adjust message for pickup orders
  if (orderType === 'pickup') {
    stages[2].text = "Ready for Pickup! Your premium scoops are packed and stored in our store freezer.";
    stages[2].steps = [1, 2, 3];
    stages[3].text = "Collected! Hope you enjoy your sweet escape. Thank you for visiting Velour Creamery!";
  }

  // Reset progress timeline visual states
  document.querySelectorAll('.tracker-step').forEach((el, index) => {
    if (index === 0) el.classList.add('completed');
    else el.classList.remove('completed');
  });
  trackerFill.style.width = stages[0].fill;
  trackerStatusText.textContent = stages[0].text;

  clearInterval(trackerInterval);
  trackerInterval = setInterval(() => {
    currentStage++;
    if (currentStage <= 4) {
      const stage = stages[currentStage - 1];
      trackerFill.style.width = stage.fill;
      trackerStatusText.textContent = stage.text;
      
      // Update steps visual
      stage.steps.forEach(stepNum => {
        document.getElementById(`trackStep${stepNum}`).classList.add('completed');
      });
    } else {
      clearInterval(trackerInterval);
    }
  }, 10000); // changes status every 10 seconds for demo
}

// Close tracker back to home
closeTrackerBtn.addEventListener('click', () => {
  checkoutModalOverlay.classList.remove('active');
  clearInterval(trackerInterval);
});
