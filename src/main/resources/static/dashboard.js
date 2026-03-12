/* ═════════════════════════════════════════
   DATA — seed default products
═════════════════════════════════════════ */
const STORAGE_KEY = 'lb_products_v1';

const SEED_PRODUCTS = [
  { id: 1, name: 'Spanish Latté',         category: 'coffee',         price: '₱140 (M) / ₱160 (L)', description: 'Smooth espresso with steamed milk and sweetened condensed milk.', image: 'images/coffeeee.jpg', status: 'available' },
  { id: 2, name: 'Caramel Macchiato',     category: 'coffee',         price: '₱140 (M) / ₱160 (L)', description: 'Bold espresso layered with vanilla, steamed milk, and caramel drizzle.', image: 'images/coffeeee.jpg', status: 'available' },
  { id: 3, name: 'French Vanilla',        category: 'coffee',         price: '₱140 (M) / ₱160 (L)', description: 'Silky-smooth vanilla-infused coffee with comforting aroma.', image: 'images/coffeeee.jpg', status: 'available' },
  { id: 4, name: 'Espresso',              category: 'coffee',         price: '₱80',                  description: 'Strong, concentrated coffee served as a classic shot.', image: 'images/coffeeee.jpg', status: 'available' },
  { id: 5, name: 'Americano',             category: 'coffee',         price: '₱100 (M) / ₱120 (L)', description: 'Espresso and water — clean and bold.', image: 'images/coffeeee.jpg', status: 'available' },
  { id: 6, name: 'White Mocha',           category: 'coffee',         price: '₱120 (M) / ₱140 (L)', description: 'Espresso and white chocolate sauce blended with milk.', image: 'images/coffeeee.jpg', status: 'available' },
  { id: 7, name: 'Salted Caramel',        category: 'coffee',         price: '₱120 (M) / ₱140 (L)', description: 'Sweet caramel with a savory salt finish.', image: 'images/coffeeee.jpg', status: 'available' },
  { id: 8, name: 'Mocha',                 category: 'coffee',         price: '₱120 (M) / ₱140 (L)', description: 'Rich espresso-chocolate fusion.', image: 'images/coffeeee.jpg', status: 'available' },
  { id: 9, name: 'Hazelnut Latte',        category: 'coffee',         price: '₱120 (M) / ₱140 (L)', description: 'Espresso and milk with rich nutty hazelnut flavor.', image: 'images/coffeeee.jpg', status: 'available' },
  { id:10, name: 'Dirty Matcha',          category: 'coffee',         price: '₱140 (M) / ₱160 (L)', description: 'Earthy matcha with a shot of espresso and warm milk.', image: 'images/motcha.jpg', status: 'available' },
  { id:11, name: 'Cappuccino',            category: 'coffee',         price: '₱140 (M) / ₱160 (L)', description: 'Classic espresso with frothed milk and foam.', image: 'images/coffeeee.jpg', status: 'available' },
  { id:12, name: 'Java Chip',             category: 'frappe',         price: '₱150',                 description: 'Chocolate chips blended into a rich icy coffee frappe.', image: 'images/milk tea 4.jpg', status: 'available' },
  { id:13, name: 'Biscoff Frappe',        category: 'frappe',         price: '₱170',                 description: 'Caramelized Biscoff blended into a creamy spiced frappe.', image: 'images/biscoff.png', status: 'available' },
  { id:14, name: 'Matcha Frappe',         category: 'frappe',         price: '₱170',                 description: 'Premium matcha blended with ice and whipped cream.', image: 'images/milk tea 2.png', status: 'available' },
  { id:15, name: 'Cookies and Cream',     category: 'frappe',         price: '₱160',                 description: 'Crushed cookies blended into a rich milky frappe.', image: 'images/milk tea 4.jpg', status: 'available' },
  { id:16, name: 'Strawberry and Cream',  category: 'frappe',         price: '₱100',                 description: 'Fruity strawberry frappe with dreamy creamy topping.', image: 'images/milk tea 1.jpg', status: 'available' },
  { id:17, name: 'Biscoff',               category: 'pastries',       price: '₱160',                 description: 'Buttery caramelized cookie goodness.', image: 'images/biscof.jpg', status: 'available' },
  { id:18, name: 'Nutella Alcapone',      category: 'pastries',       price: '₱160',                 description: 'Pastry topped with Nutella and crushed almonds.', image: 'images/nutella alcapone.jpg', status: 'available' },
  { id:19, name: 'Oreo Locco',            category: 'pastries',       price: '₱135',                 description: 'Crushed Oreo baked into a rich chocolatey treat.', image: 'images/oreo.jpg', status: 'available' },
  { id:20, name: 'Bread Croffle',         category: 'pastries',       price: '₱110',                 description: 'Croissant meets waffle — crispy outside, soft inside.', image: 'images/break croffle.jpg', status: 'available' },
  { id:21, name: 'Mango Cheesecake',      category: 'pastries',       price: '₱100',                 description: 'Buttery shortbread cheesecake with tropical mango.', image: 'images/mango.jpg', status: 'available' },
  { id:22, name: 'Strawberry Cheesecake', category: 'pastries',       price: '₱100',                 description: 'Shortbread cheesecake with sweet strawberry.', image: 'images/strawberry.jpg', status: 'available' },
  { id:23, name: 'Blueberry Cheesecake',  category: 'pastries',       price: '₱100',                 description: 'Shortbread cheesecake with juicy blueberries.', image: 'images/blueberry.jpg', status: 'available' },
  { id:24, name: 'Coleslaw Salad',        category: 'pasta',          price: '₱130',                 description: 'Crisp cabbage and carrots in creamy tangy dressing.', image: 'images/coleslaw salad.jpg', status: 'available' },
  { id:25, name: 'Chicken Macaroni Salad',category: 'pasta',          price: '₱130',                 description: 'Tender chicken, macaroni, crisp veggies in creamy dressing.', image: 'images/chicken macaroni salad.jpg', status: 'available' },
  { id:26, name: 'Clubhouse with Cheesy Fries', category: 'sandwich', price: '₱180',                 description: 'Classic layered clubhouse with cheesy fries.', image: 'images/clubhouse with cheesy fries.jpg', status: 'available' },
  { id:27, name: 'Creamy Carbonara',      category: 'sandwich',       price: '₱160',                 description: 'Al dente pasta in velvety carbonara with garlic bread.', image: 'images/creamy carbonara with garlic bread.jpg', status: 'available' },
  { id:28, name: 'Strawberry Pop',        category: 'sparkling-soda', price: '₱90 (M) / ₱100 (L)',  description: 'Sparkling soda with sweet strawberry burst.', image: 'images/strawberry soda pop.jpg', status: 'available' },
  { id:29, name: 'Green Apple Fiz',       category: 'sparkling-soda', price: '₱90 (M) / ₱100 (L)',  description: 'Tangy green apple soda with fizzy sparkle.', image: 'images/green apple fiz.jpg', status: 'available' },
  { id:30, name: 'Lychee Spiritz',        category: 'sparkling-soda', price: '₱90 (M) / ₱100 (L)',  description: 'Exotic lychee in a light sparkling drink.', image: 'images/lychee spritz.jpg', status: 'available' },
  { id:31, name: 'Blueberry Duzz',        category: 'sparkling-soda', price: '₱90 (M) / ₱100 (L)',  description: 'Cool sweet blueberry soda with a dazzling twist.', image: 'images/blueberry soda piz.jpg', status: 'available' },
  { id:32, name: 'Bacsilog',              category: 'rice-meals',     price: '₱150',                 description: 'Crispy bacon, garlic fried rice, and fried egg.', image: 'images/bacsilog.jpg', status: 'available' },
  { id:33, name: 'Beef Tapsilog',         category: 'rice-meals',     price: '₱170',                 description: 'Marinated beef, garlic rice, fried egg, and atsara.', image: 'images/beef tapsilog with special atsara.jpg', status: 'available' },
  { id:34, name: 'Beef Overload Fries',   category: 'rice-meals',     price: '₱160',                 description: 'Crispy fries loaded with ground beef and melted cheese.', image: 'images/beef overload french fries.jpg', status: 'available' },
  { id:35, name: 'Overload Beef Nachos',  category: 'rice-meals',     price: '₱180',                 description: 'Chips loaded with beef, cheese, salsa, and sour cream.', image: 'images/overload beef nachos.jpg', status: 'available' },
  { id:36, name: 'Cheese Sticks',         category: 'rice-meals',     price: '₱90',                  description: 'Crispy rolls filled with gooey melted cheese.', image: 'images/cheese sticks.jpg', status: 'available' },
  { id:37, name: 'Longganisa with Egg',   category: 'rice-meals',     price: '₱150',                 description: 'Pan-fried Filipino longganisa with fried egg.', image: 'images/longganisa with egg.jpg', status: 'available' },
];

/* ═════════════════════════════════════════
   STATE
═════════════════════════════════════════ */
let products  = [];
let editingId = null;
let deletingId = null;
let nextId = 1;

/* ═════════════════════════════════════════
   PERSISTENCE (in-memory — no localStorage)
═════════════════════════════════════════ */
function loadProducts() {
  products = SEED_PRODUCTS.map(p => ({ ...p }));
  nextId = Math.max(...products.map(p => p.id)) + 1;
}

/* ═════════════════════════════════════════
   CATEGORY META
═════════════════════════════════════════ */
const CAT_META = {
  'coffee':         { label: 'Coffee',     emoji: '☕', css: 'badge-coffee'         },
  'frappe':         { label: 'Frappe',     emoji: '🧋', css: 'badge-frappe'         },
  'pastries':       { label: 'Pastries',   emoji: '🥐', css: 'badge-pastries'       },
  'pasta':          { label: 'Salads',     emoji: '🥗', css: 'badge-pasta'          },
  'sandwich':       { label: 'Sandwiches', emoji: '🥪', css: 'badge-sandwich'       },
  'rice-meals':     { label: 'Rice Meals', emoji: '🍽️', css: 'badge-rice-meals'    },
  'sparkling-soda': { label: 'Soda',       emoji: '🫧', css: 'badge-sparkling-soda' },
};

function catLabel(c) { return CAT_META[c] ? `${CAT_META[c].emoji} ${CAT_META[c].label}` : c; }
function catBadge(c) { return CAT_META[c]?.css || 'badge-other'; }

/* ═════════════════════════════════════════
   VIEW ROUTING
═════════════════════════════════════════ */
function showView(name, linkEl) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${name}`).classList.add('active');

  document.querySelectorAll('.sidebar nav ul li a').forEach(a => a.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');

  const titles = { dashboard: 'Dashboard', products: 'Products' };
  document.getElementById('topbarTitle').textContent = titles[name] || name;

  if (name === 'dashboard') refreshDashboard();
  if (name === 'products')  renderProductTable();

  closeSidebar();
  return false;
}

/* ═════════════════════════════════════════
   DASHBOARD
═════════════════════════════════════════ */
function refreshDashboard() {
  const total   = products.length;
  const avail   = products.filter(p => p.status === 'available').length;
  const unavail = total - avail;

  // Stats
  document.getElementById('statsGrid').innerHTML = `
    <div class="stat-card">
      <div class="stat-icon coffee"><i class="fas fa-box-open"></i></div>
      <div class="stat-info">
        <div class="stat-label">Total Products</div>
        <div class="stat-value">${total}</div>
        <div class="stat-sub"><span class="up">${avail} available</span></div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon revenue"><i class="fas fa-check-circle"></i></div>
      <div class="stat-info">
        <div class="stat-label">Available</div>
        <div class="stat-value">${avail}</div>
        <div class="stat-sub">On the menu now</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon orders"><i class="fas fa-layer-group"></i></div>
      <div class="stat-info">
        <div class="stat-label">Categories</div>
        <div class="stat-value">${Object.keys(CAT_META).length}</div>
        <div class="stat-sub">Menu sections</div>
      </div>
    </div>
    <div class="stat-card">
      <div class="stat-icon items"><i class="fas fa-times-circle"></i></div>
      <div class="stat-info">
        <div class="stat-label">Unavailable</div>
        <div class="stat-value">${unavail}</div>
        <div class="stat-sub">${unavail === 0 ? 'All good!' : 'Hidden from menu'}</div>
      </div>
    </div>
  `;

  // Category breakdown
  const counts = {};
  products.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1; });
  const maxCount = Math.max(...Object.values(counts), 1);
  const sorted = Object.entries(counts).sort((a,b) => b[1]-a[1]);

  document.getElementById('categoryBreakdown').innerHTML = sorted.map(([cat, count]) => `
    <div class="category-bar-row">
      <span class="category-bar-label">${catLabel(cat)}</span>
      <div class="category-bar-track">
        <div class="category-bar-fill" style="width:${(count/maxCount*100).toFixed(0)}%"></div>
      </div>
      <span class="category-bar-count">${count}</span>
    </div>
  `).join('');

  // Recent items (last 5 by id desc)
  const recent = [...products].sort((a,b) => b.id - a.id).slice(0, 5);
  document.getElementById('recentItems').innerHTML = recent.map(p => `
    <div class="recent-item">
      ${p.image
        ? `<img src="${p.image}" class="recent-item-thumb" onerror="this.style.display='none'" alt="">`
        : `<div class="product-thumb-placeholder" style="width:36px;height:36px;">${CAT_META[p.category]?.emoji || '☕'}</div>`}
      <span class="recent-item-name">${p.name}</span>
      <span class="recent-item-price">${p.price}</span>
    </div>
  `).join('');
}

/* ═════════════════════════════════════════
   PRODUCT TABLE
═════════════════════════════════════════ */
function getFilteredProducts() {
  const query  = (document.getElementById('productSearch')?.value || '').toLowerCase();
  const cat    = document.getElementById('categoryFilter')?.value || '';
  const status = document.getElementById('statusFilter')?.value || '';

  return products.filter(p => {
    const matchQ = !query || p.name.toLowerCase().includes(query) || (p.description||'').toLowerCase().includes(query);
    const matchC = !cat    || p.category === cat;
    const matchS = !status || p.status === status;
    return matchQ && matchC && matchS;
  });
}

function renderProductTable() {
  const filtered = getFilteredProducts();
  const tbody = document.getElementById('productTableBody');
  document.getElementById('tableCount').textContent = `${filtered.length} of ${products.length} products`;

  if (!filtered.length) {
    tbody.innerHTML = `
      <tr><td colspan="6">
        <div class="empty-state">
          <div class="empty-state-icon">☕</div>
          <h3>No products found</h3>
          <p>Try adjusting your filters or add a new product.</p>
        </div>
      </td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(p => `
    <tr>
      <td>
        <div class="product-img-cell">
          ${p.image
            ? `<img src="${p.image}" class="product-thumb" onerror="this.style.display='none'" alt="">`
            : `<div class="product-thumb-placeholder">${CAT_META[p.category]?.emoji || '☕'}</div>`}
          <div>
            <div class="product-name">${escHtml(p.name)}</div>
            <div class="product-desc-preview">${escHtml(p.description || '')}</div>
          </div>
        </div>
      </td>
      <td><span class="category-badge ${catBadge(p.category)}">${catLabel(p.category)}</span></td>
      <td class="col-desc" style="max-width:180px; color:var(--text-light); font-size:0.88rem;">
        <span style="display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${escHtml(p.description || '—')}</span>
      </td>
      <td class="price-cell">${escHtml(p.price)}</td>
      <td class="col-status">
        <span class="status-badge status-${p.status}">${p.status}</span>
      </td>
      <td>
        <div class="actions-cell">
          <button class="btn btn-ghost btn-sm btn-icon" onclick="openEditModal(${p.id})" title="Edit">
            <i class="fas fa-pencil-alt"></i>
          </button>
          <button class="btn btn-ghost btn-sm btn-icon" onclick="toggleStatus(${p.id})" title="Toggle status">
            <i class="fas fa-toggle-${p.status === 'available' ? 'on' : 'off'}" style="color:${p.status === 'available' ? 'var(--sage)' : 'var(--text-faint)'}"></i>
          </button>
          <button class="btn btn-ghost btn-sm btn-icon" style="color:#c0392b;" onclick="openDeleteModal(${p.id})" title="Delete">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
      </td>
    </tr>
  `).join('');
}

/* ═════════════════════════════════════════
   CRUD OPERATIONS
═════════════════════════════════════════ */
function openAddModal() {
  editingId = null;
  document.getElementById('modalTitle').textContent    = 'Add Product';
  document.getElementById('modalSubtitle').textContent = 'Fill in the details below';
  document.getElementById('modalSaveBtn').innerHTML    = '<i class="fas fa-check"></i> Save Product';
  document.getElementById('productForm').reset();
  resetUploadZone();
  document.getElementById('productModal').classList.add('open');
  setTimeout(() => document.getElementById('f_name').focus(), 100);
}

function openEditModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;

  editingId = id;
  document.getElementById('modalTitle').textContent    = 'Edit Product';
  document.getElementById('modalSubtitle').textContent = `Editing: ${p.name}`;
  document.getElementById('modalSaveBtn').innerHTML    = '<i class="fas fa-check"></i> Update Product';

  document.getElementById('f_name').value     = p.name;
  document.getElementById('f_category').value = p.category;
  document.getElementById('f_status').value   = p.status;
  document.getElementById('f_price').value    = p.price;
  document.getElementById('f_desc').value     = p.description || '';

  // Restore image — could be dataURL or a path
  const img = p.image || '';
  document.getElementById('f_image').value = img;
  if (img) {
    document.getElementById('f_image_url').value = img.startsWith('data:') ? '' : img;
    setUploadZoneImage(img);
  } else {
    resetUploadZone();
  }

  document.getElementById('productModal').classList.add('open');
}

function closeProductModal() {
  document.getElementById('productModal').classList.remove('open');
  editingId = null;
}

function saveProduct(e) {
  e.preventDefault();
  const name     = document.getElementById('f_name').value.trim();
  const category = document.getElementById('f_category').value;
  const status   = document.getElementById('f_status').value;
  const price    = document.getElementById('f_price').value.trim();
  const image    = document.getElementById('f_image').value.trim();
  const desc     = document.getElementById('f_desc').value.trim();

  if (!name || !category || !price) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  if (editingId !== null) {
    const idx = products.findIndex(p => p.id === editingId);
    if (idx !== -1) {
      products[idx] = { ...products[idx], name, category, status, price, image, description: desc };
      showToast(`"${name}" updated successfully.`, 'success');
    }
  } else {
    products.push({ id: nextId++, name, category, status, price, image, description: desc });
    showToast(`"${name}" added to the menu.`, 'success');
  }

  closeProductModal();
  renderProductTable();
  refreshDashboard();
}

function toggleStatus(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  p.status = p.status === 'available' ? 'unavailable' : 'available';
  showToast(`"${p.name}" marked as ${p.status}.`, 'success');
  renderProductTable();
  refreshDashboard();
}

function openDeleteModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  deletingId = id;
  document.getElementById('deleteModalMsg').textContent = `Are you sure you want to delete "${p.name}"? This action cannot be undone.`;
  document.getElementById('deleteModal').classList.add('open');
}

function closeDeleteModal() {
  document.getElementById('deleteModal').classList.remove('open');
  deletingId = null;
}

function confirmDelete() {
  const p = products.find(x => x.id === deletingId);
  if (!p) return;
  products = products.filter(x => x.id !== deletingId);
  showToast(`"${p.name}" deleted.`, 'warning');
  closeDeleteModal();
  renderProductTable();
  refreshDashboard();
}

/* ═════════════════════════════════════════
   EXPORT CSV
═════════════════════════════════════════ */
function exportProducts() {
  const rows = [['ID', 'Name', 'Category', 'Price', 'Status', 'Description']];
  products.forEach(p => rows.push([p.id, p.name, catLabel(p.category), p.price, p.status, (p.description||'').replace(/,/g,' ')]));
  const csv = rows.map(r => r.map(c => `"${c}"`).join(',')).join('\n');
  const a = document.createElement('a');
  a.href = 'data:text/csv;charset=utf-8,' + encodeURIComponent(csv);
  a.download = 'latte_break_products.csv';
  a.click();
  showToast('Products exported as CSV.', 'success');
}

/* ═════════════════════════════════════════
   IMAGE — FILE PICKER + URL FALLBACK
═════════════════════════════════════════ */
function handleFileUpload(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    // Store in the hidden field
    document.getElementById('f_image').value = dataUrl;
    // Clear URL input since file takes priority
    document.getElementById('f_image_url').value = '';
    // Show preview in the zone
    setUploadZoneImage(dataUrl);
  };
  reader.readAsDataURL(file);
}

function handleUrlInput() {
  const url = document.getElementById('f_image_url').value.trim();
  document.getElementById('f_image').value = url;
  // Clear file input so they don't conflict
  document.getElementById('f_image_file').value = '';

  if (!url) {
    resetUploadZone();
    return;
  }
  setUploadZoneImage(url);
}

function setUploadZoneImage(src) {
  const zone = document.getElementById('imgUploadZone');
  zone.classList.add('has-image');
  zone.innerHTML = `
    <img src="${src}" class="img-upload-preview"
      onerror="resetUploadZone(); showToast('Could not load image — check the URL.', 'error')">
    <div class="img-change-hint"><i class="fas fa-camera"></i> Change image</div>
  `;
  // Re-attach click so user can change the image
  zone.onclick = () => document.getElementById('f_image_file').click();
}

function resetUploadZone() {
  const zone = document.getElementById('imgUploadZone');
  zone.classList.remove('has-image');
  zone.innerHTML = `
    <div class="img-upload-zone-inner" id="imgUploadInner">
      <i class="fas fa-cloud-upload-alt"></i>
      <span>Click to upload image</span>
      <small>JPG, PNG, WEBP — any size</small>
    </div>
  `;
  zone.onclick = () => document.getElementById('f_image_file').click();
  document.getElementById('f_image').value = '';
  document.getElementById('f_image_url').value = '';
  document.getElementById('f_image_file').value = '';
}

/* ═════════════════════════════════════════
   TOAST
═════════════════════════════════════════ */
function showToast(msg, type = 'success') {
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-exclamation-circle' };
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<i class="fas ${icons[type] || 'fa-info-circle'}"></i> ${msg}`;
  document.getElementById('toastContainer').appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity 0.4s'; setTimeout(() => t.remove(), 400); }, 3000);
}

/* ═════════════════════════════════════════
   SIDEBAR (mobile)
═════════════════════════════════════════ */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('open');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('open');
}

/* ═════════════════════════════════════════
   MODAL BACKDROP CLICK
═════════════════════════════════════════ */
document.getElementById('productModal').addEventListener('click', function(e) {
  if (e.target === this) closeProductModal();
});
document.getElementById('deleteModal').addEventListener('click', function(e) {
  if (e.target === this) closeDeleteModal();
});

/* ═════════════════════════════════════════
   DATE
═════════════════════════════════════════ */
function updateDate() {
  const now = new Date();
  document.getElementById('topbarDate').textContent = now.toLocaleDateString('en-PH', {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
  });
}

/* ═════════════════════════════════════════
   UTILS
═════════════════════════════════════════ */
function escHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

/* ═════════════════════════════════════════
   INIT
═════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  loadProducts();
  updateDate();
  refreshDashboard();
});