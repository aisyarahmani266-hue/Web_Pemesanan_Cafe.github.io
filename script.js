const STORAGE_KEYS = {
  items: 'cafe-items',
  transactions: 'cafe-transactions',
};

// DAFTAR MENU LENGKAP YANG SUDAH DISINKRONKAN DENGAN KATEGORI WEB
const defaultItems = [
  // === 1. KOPI ===
  { id: 'm1', code: 'CF001', name: 'Espresso', category: 'Kopi', price: 15000, stock: 50 },
  { id: 'm2', code: 'CF002', name: 'Americano', category: 'Kopi', price: 18000, stock: 50 },
  { id: 'm3', code: 'CF003', name: 'Kopi Susu Gula Aren', category: 'Kopi', price: 23000, stock: 50 },
  { id: 'm4', code: 'CF004', name: 'Latte', category: 'Kopi', price: 24000, stock: 40 },
  { id: 'm5', code: 'CF005', name: 'Cappuccino', category: 'Kopi', price: 24000, stock: 40 },
  { id: 'm6', code: 'CF006', name: 'Manual Brew (V60/Japanese)', category: 'Kopi', price: 26000, stock: 30 },
  { id: 'm7', code: 'CF007', name: 'Coffee Mocktail', category: 'Kopi', price: 28000, stock: 30 },

  // === 2. MINUMAN NON-KOPI ===
  { id: 'm8', code: 'NC001', name: 'Matcha Latte', category: 'Non Coffee', price: 25000, stock: 40 },
  { id: 'm9', code: 'NC002', name: 'Red Velvet Latte', category: 'Non Coffee', price: 25000, stock: 40 },
  { id: 'm10', code: 'NC003', name: 'Chocolate Premium', category: 'Non Coffee', price: 22000, stock: 45 },
  { id: 'm11', code: 'NC004', name: 'Lemon Tea', category: 'Non Coffee', price: 15000, stock: 50 },
  { id: 'm12', code: 'NC005', name: 'Lychee Tea', category: 'Non Coffee', price: 18000, stock: 50 },
  { id: 'm13', code: 'NC006', name: 'Milkshake (Cokelat/Stroberi/Vanila)', category: 'Non Coffee', price: 27000, stock: 35 },
  { id: 'm14', code: 'NC007', name: 'Smoothies Fruit Yogurt', category: 'Non Coffee', price: 29000, stock: 30 },

  // === 3. PASTRY & BAKERY ===
  { id: 'm15', code: 'PS001', name: 'Croissant Butter', category: 'Pastry', price: 20000, stock: 25 },
  { id: 'm16', code: 'PS002', name: 'Croffle Original', category: 'Pastry', price: 22000, stock: 25 },
  { id: 'm17', code: 'PS003', name: 'Cinnamon Roll', category: 'Pastry', price: 24000, stock: 20 },
  { id: 'm18', code: 'PS004', name: 'Muffin Klasik', category: 'Pastry', price: 18000, stock: 25 },
  { id: 'm19', code: 'PS005', name: 'Bagel Toast', category: 'Pastry', price: 19000, stock: 20 },
  { id: 'm20', code: 'PS006', name: 'Cheesecake Slice', category: 'Pastry', price: 32000, stock: 15 },
  { id: 'm21', code: 'PS007', name: 'Fudgy Brownies', category: 'Pastry', price: 20000, stock: 25 },

  // === 4. MAKANAN RINGAN ===
  { id: 'm22', code: 'SN001', name: 'French Fries', category: 'Snack', price: 18000, stock: 40 },
  { id: 'm23', code: 'SN002', name: 'Roti Bakar Topping', category: 'Snack', price: 20000, stock: 30 },
  { id: 'm24', code: 'SN003', name: 'Chicken Wings BBQ', category: 'Snack', price: 28000, stock: 25 },
  { id: 'm25', code: 'SN004', name: 'Snack Platter Sharing', category: 'Snack', price: 35000, stock: 20 },
  { id: 'm26', code: 'SN005', name: 'Crispy Onion Ring', category: 'Snack', price: 17000, stock: 35 },

  // === 5. MAKANAN BERAT ===
  { id: 'm27', code: 'MC001', name: 'Club Sandwich', category: 'Main Course', price: 30000, stock: 20 },
  { id: 'm28', code: 'MC002', name: 'Pasta Spaghetti (Carbonara/Aglio)', category: 'Main Course', price: 35000, stock: 25 },
  { id: 'm29', code: 'MC003', name: 'Rice Bowl (Teriyaki/Sambal Matah)', category: 'Main Course', price: 33000, stock: 30 },
  { id: 'm30', code: 'MC004', name: 'Beef Burger Cheese', category: 'Main Course', price: 38000, stock: 20 },
  { id: 'm31', code: 'MC005', name: 'Healthy Fresh Salad', category: 'Main Course', price: 27000, stock: 15 },
];

const state = {
  items: [],
  transactions: [],
  cart: [],
  activeCategory: 'all',
  editingId: null,
  searchTerm: '',
  userRole: null,
  reportTab: 'unpaid',
  toastTimeout: null,
  activeView: 'kasir'
};

const els = {
  categoryRow: document.getElementById('categoryRow'),
  itemGrid: document.getElementById('itemGrid'),
  orderSummary: document.getElementById('orderSummary'),
  subtotalValue: document.getElementById('subtotalValue'),
  totalValue: document.getElementById('totalValue'),
  codeForm: document.getElementById('codeForm'),
  itemCode: document.getElementById('itemCode'),
  customerName: document.getElementById('customerName'),
  paymentMethod: document.getElementById('paymentMethod'),
  orderNote: document.getElementById('orderNote'),
  searchInput: document.getElementById('searchInput'),
  stockForm: document.getElementById('stockForm'),
  stockTableBody: document.getElementById('stockTableBody'),
  saveOrderBtn: document.getElementById('saveOrderBtn'),
  resetCartBtn: document.getElementById('resetCartBtn'),
  exportReportBtn: document.getElementById('exportReportBtn'),
  clearReportBtn: document.getElementById('clearReportBtn'),
  staffUsername: document.getElementById('staffUsername'),
  staffPassword: document.getElementById('staffPassword'),
  staffLoginBtn: document.getElementById('staffLoginBtn'),
  showStaffLoginBtn: document.getElementById('showStaffLoginBtn'),
  enterCustomerBtn: document.getElementById('enterCustomerBtn'),
  landingView: document.getElementById('landing'),
  mainContent: document.querySelector('.main-content'),
  receiptModal: document.getElementById('receiptModal'),
  receiptContent: document.getElementById('receiptContent'),
  receiptDownloadBtn: document.getElementById('receiptDownloadBtn'),
  closeReceiptBtn: document.getElementById('closeReceiptBtn'),
  logoutBtn: document.getElementById('logoutBtn'),
  reportSummary: document.getElementById('reportSummary'),
  staffLoginOverlay: document.getElementById('staffLoginOverlay'),
  staffNotif: document.getElementById('staffNotif'),
  staffNotifCount: document.getElementById('staffNotifCount'),
  toast: document.getElementById('toast'),
  reportTableBody: document.getElementById('reportTableBody'),
  showUnpaidReportBtn: document.getElementById('showUnpaidReportBtn'),
  showPaidReportBtn: document.getElementById('showPaidReportBtn'),
  unpaidSearch: document.getElementById('unpaidSearch'),
  orderDetailModal: document.getElementById('orderDetailModal'),
  closeOrderDetailBtn: document.getElementById('closeOrderDetailBtn'),
  orderDetailPayBtn: document.getElementById('orderDetailPayBtn'),
  orderDetailContent: document.getElementById('orderDetailContent'),
  itemId: document.getElementById('itemId'),
  stockCode: document.getElementById('stockCode'),
  stockName: document.getElementById('stockName'),
  stockCategory: document.getElementById('stockCategory'),
  stockPrice: document.getElementById('stockPrice'),
  stockQty: document.getElementById('stockQty'),
  resetStockBtn: document.getElementById('resetStockBtn'),
};

function loadData() {
  const storedItems = JSON.parse(localStorage.getItem(STORAGE_KEYS.items) || 'null');
  const storedTransactions = JSON.parse(localStorage.getItem(STORAGE_KEYS.transactions) || 'null');

  state.items = storedItems && storedItems.length ? storedItems : [...defaultItems];
  state.transactions = storedTransactions || [];
  saveItems();
  saveTransactions();
}

function saveItems() {
  localStorage.setItem(STORAGE_KEYS.items, JSON.stringify(state.items));
}

function saveTransactions() {
  localStorage.setItem(STORAGE_KEYS.transactions, JSON.stringify(state.transactions));
}

function formatRupiah(value) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);
}

function getPrefixForCategory(category) {
  const prefixMap = { 'Kopi': 'CF', 'Non Coffee': 'NC', 'Pastry': 'PS', 'Snack': 'SN', 'Main Course': 'MC' };
  return prefixMap[category] || 'OT';
}

function generateMenuCode(category) {
  const prefix = getPrefixForCategory(category);
  const existingCodes = state.items
    .map((item) => item.code)
    .filter((code) => code.startsWith(prefix))
    .map((code) => Number(code.replace(prefix, '')))
    .filter((num) => Number.isInteger(num) && num > 0);

  const nextNumber = existingCodes.length ? Math.max(...existingCodes) + 1 : 1;
  return `${prefix}${String(nextNumber).padStart(3, '0')}`;
}

function getCategories() { return ['all', ...new Set(state.items.map((item) => item.category))]; }

function renderCategories() {
  const cats = getCategories();
  els.categoryRow.innerHTML = cats
    .map((cat) => {
      const label = cat === 'all' ? 'Semua' : cat;
      const active = state.activeCategory === cat ? 'active' : '';
      return `<button class="category-chip ${active}" data-category="${cat}">${label}</button>`;
    })
    .join('');
}

function getFilteredItems() {
  const term = state.searchTerm.trim().toLowerCase();
  return state.items.filter((item) => {
    const categoryMatch = state.activeCategory === 'all' || item.category === state.activeCategory;
    const searchableText = `${item.name} ${item.category} ${item.code}`.toLowerCase();
    const textMatch = !term || searchableText.includes(term);
    return categoryMatch && textMatch;
  });
}

function renderItems() {
  const filtered = getFilteredItems();
  if (!filtered.length) {
    els.itemGrid.innerHTML = '<div class="empty-state">Tidak ada menu yang cocok.</div>';
    return;
  }
  els.itemGrid.innerHTML = filtered.map((item) => `
    <article class="item-card">
      <span class="item-badge">${item.category}</span>
      <h4>${item.name}</h4>
      <p>Kode: ${item.code}</p>
      <p class="price">${formatRupiah(item.price)}</p>
      <p class="muted">Stok: ${item.stock}</p>
      <button class="primary-btn" data-add="${item.id}">Tambah</button>
    </article>
  `).join('');
}

function renderCart() {
  if (!state.cart.length) {
    els.orderSummary.innerHTML = '<div class="empty-state">Belum ada menu yang dipilih.</div>';
    els.subtotalValue.textContent = formatRupiah(0);
    els.totalValue.textContent = formatRupiah(0);
    return;
  }
  const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  els.orderSummary.innerHTML = state.cart.map((item) => `
    <div class="cart-item">
      <div class="cart-item-left">
        <strong>${item.name}</strong>
        <span>${formatRupiah(item.price)} x ${item.qty}</span>
      </div>
      <div class="cart-actions">
        <button data-dec="${item.id}">−</button>
        <span>${item.qty}</span>
        <button data-inc="${item.id}">+</button>
      </div>
    </div>
  `).join('');
  els.subtotalValue.textContent = formatRupiah(subtotal);
  els.totalValue.textContent = formatRupiah(subtotal);
}

function renderStockTable() {
  if (!state.items.length) {
    els.stockTableBody.innerHTML = '<tr><td colspan="5" class="empty-state">Belum ada menu.</td></tr>';
    return;
  }
  els.stockTableBody.innerHTML = state.items.map((item) => `
    <tr>
      <td>${item.code}</td>
      <td>${item.name}</td>
      <td>${formatRupiah(item.price)}</td>
      <td>${item.stock}</td>
      <td>
        <button class="secondary-btn" style="padding: 4px 8px; font-size:12px;" data-edit="${item.id}">Edit</button>
        <button class="primary-btn" style="padding: 4px 8px; font-size:12px; background: #c0392b;" data-delete="${item.id}">Hapus</button>
      </td>
    </tr>
  `).join('');
}

function setReportTab(tab) {
  state.reportTab = tab;
  els.showUnpaidReportBtn.classList.toggle('active', tab === 'unpaid');
  els.showPaidReportBtn.classList.toggle('active', tab === 'paid');
  els.unpaidSearch.parentElement.classList.toggle('hidden', tab !== 'unpaid');
  renderReport();
}

function renderReport() {
  const unpaidTransactions = state.transactions.filter((trx) => trx.status === 'unpaid');
  const paidTransactions = state.transactions.filter((trx) => trx.status === 'paid');
  const filteredUnpaid = unpaidTransactions.filter((trx) => {
    const term = els.unpaidSearch.value.trim().toLowerCase();
    return !term || trx.customerName.toLowerCase().includes(term);
  });

  const totalRevenue = state.transactions.reduce((sum, trx) => sum + trx.total, 0);
  const totalOrders = state.transactions.length;
  const totalUnpaid = unpaidTransactions.length;

  els.reportSummary.innerHTML = `
    <div class="stat-card"> <p class="eyebrow">Total penjualan</p> <h3>${formatRupiah(totalRevenue)}</h3> </div>
    <div class="stat-card"> <p class="eyebrow">Total transaksi</p> <h3>${totalOrders}</h3> </div>
    <div class="stat-card"> <p class="eyebrow">Belum bayar</p> <h3>${totalUnpaid}</h3> </div>
  `;

  const items = state.reportTab === 'unpaid' ? filteredUnpaid : paidTransactions;
  if (!items.length) {
    els.reportTableBody.innerHTML = `<tr><td colspan="5" class="empty-state">Tidak ada transaksi.</td></tr>`;
    return;
  }
  els.reportTableBody.innerHTML = items.map((trx) => `
    <tr class="report-row" data-transaction-id="${trx.id}" style="cursor:pointer;">
      <td>${trx.id.slice(0, 8)}</td>
      <td>${trx.customerName}</td>
      <td>${new Date(trx.createdAt).toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' })}</td>
      <td>${formatRupiah(trx.total)}</td>
      <td>${trx.status === 'unpaid' ? 'Belum Bayar' : 'Sudah Bayar'}</td>
    </tr>
  `).join('');
}

function exportReportToCSV() {
  if (!state.transactions.length) return showToast('Belum ada data transaksi!');
  const rows = [['ID Transaksi', 'Nama Pelanggan', 'Waktu', 'Total Pembayaran', 'Status', 'Menu', 'Jumlah', 'Harga Satuan']];
  state.transactions.forEach((trx) => {
    trx.items.forEach((item, index) => {
      rows.push([
        index === 0 ? trx.id.slice(0, 8) : '', index === 0 ? trx.customerName : '',
        index === 0 ? new Date(trx.createdAt).toLocaleString('id-ID') : '', index === 0 ? trx.total : '',
        index === 0 ? (trx.status === 'unpaid' ? 'Belum Bayar' : 'Sudah Bayar') : '', item.name, item.qty, item.price
      ]);
    });
  });
  const csvContent = rows.map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `laporan-penjualan-${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link); link.click(); document.body.removeChild(link); URL.revokeObjectURL(url);
  showToast('Laporan berhasil didownload!');
}

function clearAllTransactions() {
  if (!state.transactions.length) return showToast('Tidak ada transaksi.');
  if (confirm('Apakah Anda yakin ingin menghapus SEMUA data laporan penjualan?')) {
    state.transactions = []; saveTransactions(); renderReport(); showToast('Semua data laporan berhasil dihapus!');
  }
}

function updateNavVisibility() {
  const isStaff = state.userRole === 'staff';
  document.querySelectorAll('.nav-item').forEach((item) => {
    const target = item.getAttribute('data-target');
    if (target === 'stok' || target === 'laporan') {
      if (isStaff) {
        item.classList.remove('hidden');
        item.style.setProperty('display', 'block', 'important');
      } else {
        item.classList.add('hidden');
        item.style.setProperty('display', 'none', 'important');
      }
    } else if (target === 'kasir') {
      item.classList.remove('hidden');
      item.style.setProperty('display', 'block', 'important');
    }
  });
}

function switchView(targetViewId) {
  state.activeView = targetViewId;
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-target') === targetViewId);
  });
  document.querySelectorAll('.view').forEach((view) => {
    view.classList.toggle('active-view', view.id === targetViewId);
  });
  if (targetViewId === 'stok') { els.stockCode.value = generateMenuCode(els.stockCategory.value); renderStockTable(); }
  if (targetViewId === 'laporan') renderReport();
}

function showToast(message) {
  clearTimeout(state.toastTimeout); els.toast.textContent = message; els.toast.classList.remove('hidden');
  state.toastTimeout = setTimeout(() => { els.toast.classList.add('hidden'); }, 3000);
}

function handleStaffLogin() {
  const username = els.staffUsername.value.trim();
  const password = els.staffPassword.value.trim();
  if (username === 'staff' && password === 'cafe123') {
    state.userRole = 'staff'; els.staffUsername.value = ''; els.staffPassword.value = '';
    els.staffLoginOverlay.classList.add('hidden'); els.landingView.classList.add('hidden');
    document.body.classList.remove('landing-active'); els.mainContent.classList.remove('hidden');
    els.logoutBtn.classList.remove('hidden'); document.getElementById('userRoleLabel').textContent = 'Staff';
    updateNavVisibility(); switchView('kasir'); showToast('Login berhasil sebagai Staff');
  } else { showToast('Username atau password salah!'); }
}

function handleCustomerEnter() {
  state.userRole = 'customer';
  els.staffLoginOverlay.classList.add('hidden'); els.landingView.classList.add('hidden');
  document.body.classList.remove('landing-active'); els.mainContent.classList.remove('hidden');
  els.logoutBtn.classList.remove('hidden'); document.getElementById('userRoleLabel').textContent = 'Pelanggan';
  updateNavVisibility(); switchView('kasir'); showToast('Masuk sebagai Pelanggan');
}

function setupEventListeners() {
  document.querySelectorAll('.nav-item').forEach((btn) => {
    btn.addEventListener('click', (e) => { switchView(e.currentTarget.getAttribute('data-target')); });
  });

  els.showStaffLoginBtn.addEventListener('click', () => els.staffLoginOverlay.classList.remove('hidden'));
  els.staffLoginBtn.addEventListener('click', handleStaffLogin);
  els.enterCustomerBtn.addEventListener('click', handleCustomerEnter);
  els.logoutBtn.addEventListener('click', () => {
    state.userRole = null; state.cart = []; document.body.classList.add('landing-active');
    els.landingView.classList.remove('hidden'); els.mainContent.add('hidden'); showToast('Berhasil keluar');
  });

  els.staffLoginOverlay.addEventListener('click', (e) => { if (e.target === els.staffLoginOverlay) els.staffLoginOverlay.classList.add('hidden'); });
  els.categoryRow.addEventListener('click', (e) => {
    if (e.target.classList.contains('category-chip')) {
      state.activeCategory = e.target.getAttribute('data-category'); renderCategories(); renderItems();
    }
  });

  els.searchInput.addEventListener('input', (e) => { state.searchTerm = e.target.value; renderItems(); });

  els.itemGrid.addEventListener('click', (e) => {
    const addId = e.target.getAttribute('data-add');
    if (addId) {
      const item = state.items.find((i) => i.id === addId);
      if (item && item.stock > 0) {
        const inCart = state.cart.find((c) => c.id === addId);
        if (inCart) {
          if (inCart.qty < item.stock) inCart.qty++; else showToast('Stok tidak mencukupi!');
        } else { state.cart.push({ ...item, qty: 1 }); }
        renderCart();
      }
    }
  });

  els.orderSummary.addEventListener('click', (e) => {
    const incId = e.target.getAttribute('data-inc'); const decId = e.target.getAttribute('data-dec');
    if (incId) {
      const cartItem = state.cart.find((c) => c.id === incId); const original = state.items.find((i) => i.id === incId);
      if (cartItem && original && cartItem.qty < original.stock) cartItem.qty++; else showToast('Stok habis!');
    }
    if (decId) {
      const cartItem = state.cart.find((c) => c.id === decId);
      if (cartItem) { cartItem.qty--; if (cartItem.qty <= 0) state.cart = state.cart.filter((c) => c.id !== decId); }
    }
    renderCart();
  });

  els.codeForm.addEventListener('submit', (e) => {
    e.preventDefault(); const code = els.itemCode.value.trim().toUpperCase(); const item = state.items.find((i) => i.code === code);
    if (item && item.stock > 0) {
      const inCart = state.cart.find((c) => c.id === item.id);
      if (inCart) { if (inCart.qty < item.stock) inCart.qty++; else showToast('Stok habis!'); }
      else { state.cart.push({ ...item, qty: 1 }); }
      els.itemCode.value = ''; renderCart();
    } else { showToast('Kode tidak ditemukan atau stok kosong!'); }
  });

  els.resetCartBtn.addEventListener('click', () => { state.cart = []; els.customerName.value = ''; els.orderNote.value = ''; renderCart(); });

  els.saveOrderBtn.addEventListener('click', () => {
    if (!state.cart.length) return showToast('Keranjang kosong!');
    const name = els.customerName.value.trim() || 'Pelanggan';
    const subtotal = state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    state.cart.forEach((c) => { const item = state.items.find((i) => i.id === c.id); if (item) item.stock -= c.qty; });

    const trx = {
      id: crypto.randomUUID(), customerName: name, items: [...state.cart], total: subtotal,
      paymentMethod: els.paymentMethod.value, status: state.userRole === 'staff' ? 'paid' : 'unpaid', createdAt: new Date().toISOString(),
    };

    state.transactions.unshift(trx); saveItems(); saveTransactions();
    state.cart = []; els.customerName.value = ''; els.orderNote.value = ''; renderItems(); renderCart();
    showToast('Pesanan berhasil dibuat!');
  });

  els.stockCategory.addEventListener('change', (e) => { if (!state.editingId) els.stockCode.value = generateMenuCode(e.target.value); });

  els.stockForm.addEventListener('submit', (e) => {
    e.preventDefault(); const price = Number(els.stockPrice.value); const qty = Number(els.stockQty.value);
    const name = els.stockName.value.trim(); const cat = els.stockCategory.value;

    if (state.editingId) {
      const item = state.items.find((i) => i.id === state.editingId);
      if (item) { item.name = name; item.category = cat; item.price = price; item.stock = qty; }
      state.editingId = null;
    } else {
      state.items.push({ id: crypto.randomUUID(), code: els.stockCode.value, name, category: cat, price, stock: qty });
    }
    saveItems(); renderItems(); renderStockTable(); els.stockForm.reset();
    els.stockCode.value = generateMenuCode(els.stockCategory.value); showToast('Menu berhasil disimpan!');
  });

  els.stockTableBody.addEventListener('click', (e) => {
    const editId = e.target.getAttribute('data-edit'); const deleteId = e.target.getAttribute('data-delete');
    if (editId) {
      const item = state.items.find((i) => i.id === editId);
      if (item) {
        state.editingId = item.id; els.stockCode.value = item.code; els.stockName.value = item.name;
        els.stockCategory.value = item.category; els.stockPrice.value = item.price; els.stockQty.value = item.stock;
      }
    }
    if (deleteId) {
      if (confirm('Hapus menu ini?')) {
        state.items = state.items.filter((i) => i.id !== deleteId); saveItems(); renderItems(); renderStockTable(); showToast('Menu berhasil dihapus!');
      }
    }
  });

  els.resetStockBtn.addEventListener('click', () => { state.editingId = null; els.stockForm.reset(); els.stockCode.value = generateMenuCode(els.stockCategory.value); });
  els.showUnpaidReportBtn.addEventListener('click', () => setReportTab('unpaid'));
  els.showPaidReportBtn.addEventListener('click', () => setReportTab('paid'));
  els.unpaidSearch.addEventListener('input', renderReport);
  els.exportReportBtn.addEventListener('click', exportReportToCSV);
  els.clearReportBtn.addEventListener('click', clearAllTransactions);
}

function init() {
  loadData(); document.body.classList.add('landing-active'); renderCategories(); renderItems(); renderCart(); setupEventListeners();
}
init();