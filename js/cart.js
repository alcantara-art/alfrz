/**
 * ALFRZ – Shopping Cart Manager using localStorage
 */

const Cart = {
  KEY: 'ALFRZ_CART_ITEMS',

  getItems() {
    try {
      const data = localStorage.getItem(this.KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error reading cart from localStorage', e);
      return [];
    }
  },

  saveItems(items) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(items));
      this.updateBadges();
    } catch (e) {
      console.error('Error saving cart to localStorage', e);
    }
  },

  addItem(productId, size = null, quantity = 1) {
    const product = PRODUCTS_DATA.find(p => p.id === productId);
    if (!product) return false;

    const items = this.getItems();
    const chosenSize = size || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : 42);

    const existingIndex = items.findIndex(item => item.id === productId && item.size === chosenSize);
    if (existingIndex > -1) {
      items[existingIndex].quantity += quantity;
    } else {
      items.push({
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.image,
        size: chosenSize,
        quantity: quantity
      });
    }

    this.saveItems(items);
    this.showToast(`1× ${product.name} (Size ${chosenSize}) ditambahkan ke keranjang!`);
    return true;
  },

  removeItem(index) {
    const items = this.getItems();
    if (index >= 0 && index < items.length) {
      const removed = items.splice(index, 1);
      this.saveItems(items);
      this.showToast(`${removed[0].name} dihapus dari keranjang`);
    }
  },

  updateQuantity(index, quantity) {
    const items = this.getItems();
    if (index >= 0 && index < items.length) {
      if (quantity <= 0) {
        this.removeItem(index);
      } else {
        items[index].quantity = quantity;
        this.saveItems(items);
      }
    }
  },

  getTotalCount() {
    const items = this.getItems();
    return items.reduce((total, item) => total + (item.quantity || 1), 0);
  },

  getTotalAmount() {
    const items = this.getItems();
    return items.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);
  },

  updateBadges() {
    const count = this.getTotalCount();
    document.querySelectorAll('.cart-badge').forEach(badge => {
      badge.textContent = count;
      badge.style.transform = 'scale(1.25)';
      setTimeout(() => {
        badge.style.transform = 'scale(1)';
      }, 200);
    });
  },

  showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');

    if (window._toastTimer) clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }
};

// Initialize badges when script loads
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateBadges();
});
