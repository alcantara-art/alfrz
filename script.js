/**
 * ALFRZ – Interactive Scripts
 * Handles header transitions, mobile drawer, search modal, login modal, and shopping cart
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==================== STICKY HEADER ON SCROLL ====================
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // ==================== MOBILE DRAWER ====================
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const drawerCloseBtn = document.getElementById('drawer-close-btn');
  const drawerBackdrop = document.getElementById('drawer-backdrop');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const openDrawer = () => {
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (mobileToggle) mobileToggle.addEventListener('click', openDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  // ==================== SEARCH MODAL & LIVE SEARCH ====================
  const searchBtn = document.getElementById('search-btn');
  const searchModal = document.getElementById('search-modal');
  const searchCloseBtn = document.getElementById('search-close-btn');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  // Search dataset (synchronized with data.js if loaded, or fallback)
  const getSearchableItems = () => {
    if (typeof PRODUCTS_DATA !== 'undefined') {
      const items = PRODUCTS_DATA.map(p => ({
        title: p.name,
        type: p.brand,
        link: `product-detail.html?id=${p.id}`
      }));
      if (typeof ARTICLES_DATA !== 'undefined') {
        ARTICLES_DATA.forEach(a => {
          items.push({
            title: a.title,
            type: 'Artikel',
            link: `index.html#news`
          });
        });
      }
      return items;
    }
    return [
      { title: 'Adidas Superstar White', type: 'Product', link: 'product-detail.html?id=adidas-superstar-white' },
      { title: 'New Balance 470 Black Silver', type: 'Product', link: 'product-detail.html?id=new-balance-470-black-silver' },
      { title: 'Salomon XT-6 Goretex', type: 'Product', link: 'product-detail.html?id=salomon-xt-6-goretex' },
      { title: 'New Balance 1906R', type: 'Product', link: 'product-detail.html?id=new-balance-1906r' },
      { title: 'Salomon XT-4 OG GORE-TEX', type: 'Product', link: 'product-detail.html?id=salomon-xt-4-og-gore-tex' },
      { title: 'Adidas Samba OG Black', type: 'Product', link: 'product-detail.html?id=adidas-samba-og-black' },
      { title: 'New Balance Made in USA 992', type: 'Product', link: 'product-detail.html?id=new-balance-made-in-usa-992' }
    ];
  };

  const openSearch = () => {
    searchModal.classList.add('active');
    searchInput.focus();
    document.body.style.overflow = 'hidden';
  };

  const closeSearch = () => {
    searchModal.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
    document.body.style.overflow = '';
  };

  if (searchBtn) searchBtn.addEventListener('click', openSearch);
  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearch);

  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearch();
  });

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    searchResults.innerHTML = '';

    if (query.length < 2) return;

    const items = getSearchableItems();
    const matches = items.filter(item => 
      item.title.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = `<p style="color: rgba(255,255,255,0.6); padding: 10px;">Tidak ada hasil ditemukan untuk "${query}"</p>`;
      return;
    }

    matches.forEach(item => {
      const a = document.createElement('a');
      a.className = 'search-result-item';
      a.href = item.link;
      a.innerHTML = `<strong>[${item.type}]</strong> ${item.title}`;
      a.addEventListener('click', () => closeSearch());
      searchResults.appendChild(a);
    });
  });

  // ==================== LOGIN / ACCOUNT MODAL ====================
  const accountBtn = document.getElementById('account-btn');
  const drawerLoginBtn = document.getElementById('drawer-login-btn');
  const loginModal = document.getElementById('login-modal');
  const loginCloseBtn = document.getElementById('login-close-btn');
  const togglePwBtn = document.getElementById('toggle-pw-btn');
  const passwordInput = document.getElementById('password');
  const loginForm = document.getElementById('login-form');

  const openLogin = () => {
    closeDrawer();
    loginModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLogin = () => {
    loginModal.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (accountBtn) accountBtn.addEventListener('click', openLogin);
  if (drawerLoginBtn) drawerLoginBtn.addEventListener('click', openLogin);
  if (loginCloseBtn) loginCloseBtn.addEventListener('click', closeLogin);

  loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) closeLogin();
  });

  // Toggle Password Visibility
  if (togglePwBtn) {
    togglePwBtn.addEventListener('click', () => {
      const isPassword = passwordInput.type === 'password';
      passwordInput.type = isPassword ? 'text' : 'password';
      togglePwBtn.textContent = isPassword ? '🙈' : '👁';
    });
  }

  // Handle Login Submit
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Login berhasil!');
      closeLogin();
    });
  }

  // ==================== SHOPPING CART SIMULATION ====================
  let cartItemCount = 0;
  const cartBadge = document.getElementById('cart-count');
  const addCartButtons = document.querySelectorAll('.btn-add-cart, .btn-buy-now');

  addCartButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const productName = e.target.getAttribute('data-product') || 'Produk';
      cartItemCount++;
      if (cartBadge) {
        cartBadge.textContent = cartItemCount;
        cartBadge.style.transform = 'scale(1.3)';
        setTimeout(() => {
          cartBadge.style.transform = 'scale(1)';
        }, 200);
      }
      showToast(`${productName} ditambahkan ke keranjang!`);
    });
  });

  // ==================== TOAST NOTIFICATION ====================
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // ==================== KEYBOARD NAVIGATION (ESC KEY) ====================
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSearch();
      closeLogin();
      closeDrawer();
    }
  });
});
