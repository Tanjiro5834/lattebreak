/* ===== Latté Break — script.js ===== */

// ── Active nav link ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    const linkPage = link.getAttribute('href').split('?')[0];
    if (currentPage === linkPage) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
});

// ── Search ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.querySelector('.search-container input[type="text"]');
  if (!searchInput) return;

  const menuItems = document.querySelectorAll('.menu-item');

  searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    menuItems.forEach(item => {
      const title = item.querySelector('h3').textContent.toLowerCase();
      const desc  = item.querySelector('p').textContent.toLowerCase();
      item.style.display = (title.includes(query) || desc.includes(query)) ? '' : 'none';
    });
  });
});

// ── Filter by URL param ───────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  const urlParams = new URLSearchParams(window.location.search);
  const selectedCategory = urlParams.get('category');

  if (selectedCategory) {
    filterMenuByCategory(selectedCategory);

    // Also mark the matching tab as active
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.remove('active');
      // map btn text to category rough match
      if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(`'${selectedCategory}'`)) {
        btn.classList.add('active');
      }
    });
  }
});

function filterMenuByCategory(category) {
  document.querySelectorAll('.menu-item').forEach(item => {
    if (category === 'all' || item.dataset.category === category) {
      item.style.display = '';
    } else {
      item.style.display = 'none';
    }
  });
}

// ── Sidebar ───────────────────────────────────────────────────
function handleResize() {
  const hamburger = document.querySelector('.hamburger-menu');
  if (!hamburger) return;
  if (window.innerWidth <= 768) {
    hamburger.style.display = 'block';
  } else {
    hamburger.style.display = 'none';
    closeSidebar();
  }
}

window.addEventListener('resize', handleResize);
window.addEventListener('load', handleResize);

function toggleSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (!sidebar) return;
  const isOpen = sidebar.style.width === '260px';
  sidebar.style.width = isOpen ? '0' : '260px';
}

function closeSidebar() {
  const sidebar = document.getElementById('sidebar');
  if (sidebar) sidebar.style.width = '0';
}

// Close sidebar on outside click
document.addEventListener('click', function (e) {
  const sidebar = document.getElementById('sidebar');
  const hamburger = document.querySelector('.hamburger-menu');
  if (!sidebar) return;
  if (sidebar.style.width === '260px' && !sidebar.contains(e.target) && !hamburger.contains(e.target)) {
    closeSidebar();
  }
});

// ── Menu item Modal ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  const modal       = document.getElementById('menuModal');
  if (!modal) return;

  const modalImg    = document.getElementById('modal-img');
  const modalTitle  = document.getElementById('modal-title');
  const modalDesc   = document.getElementById('modal-description');
  const modalPrice  = document.getElementById('modal-price');
  const modalContent = document.querySelector('.modal-content');
  const closeBtn    = modal.querySelector('.close-btn');

  function showModal(item) {
    const imgSrc   = item.querySelector('img').src;
    const title    = item.querySelector('h3').textContent;
    const desc     = item.querySelector('p').textContent;
    const price    = item.querySelector('.price').textContent;
    const category = item.dataset.category;

    modalImg.src         = imgSrc;
    modalImg.alt         = title;
    modalTitle.textContent = title;
    modalDesc.textContent  = desc;
    modalPrice.textContent = price;

    // Remove old size options
    const old = document.querySelector('.size-options');
    if (old) old.remove();

    const drinkCategories = ['coffee', 'frappe', 'sparkling-soda'];
    if (drinkCategories.includes(category)) {
      const sizeOptions = document.createElement('div');
      sizeOptions.className = 'size-options';

      if (price.includes('(M)') || price.includes('(L)')) {
        const mMatch = price.match(/₱(\d+)\s*\(M\)/);
        const lMatch = price.match(/₱(\d+)\s*\(L\)/);
        if (mMatch && lMatch) {
          sizeOptions.innerHTML = `
            <p>Select Size</p>
            <div class="size-option" data-price="${mMatch[1]}">Medium — ₱${mMatch[1]}</div>
            <div class="size-option" data-price="${lMatch[1]}">Large — ₱${lMatch[1]}</div>
          `;
        }
      } else {
        const basePrice = parseInt(price.replace(/[^0-9]/g, '')) || 0;
        sizeOptions.innerHTML = `
          <p>Select Size</p>
          <div class="size-option active" data-price="${basePrice}">Medium — ₱${basePrice}</div>
          <div class="size-option" data-price="${basePrice + 20}">Large — ₱${basePrice + 20}</div>
        `;
      }

      sizeOptions.querySelectorAll('.size-option').forEach(opt => {
        opt.addEventListener('click', function () {
          sizeOptions.querySelectorAll('.size-option').forEach(o => o.classList.remove('active'));
          this.classList.add('active');
          modalPrice.textContent = `₱${this.dataset.price}`;
        });
      });

      modalContent.appendChild(sizeOptions);
    }

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }

  document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', () => showModal(item));
  });

  function closeModal() {
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }

  closeBtn.addEventListener('click', closeModal);
  window.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.style.display === 'block') closeModal(); });
});

// ── Menu items entrance animation ────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.menu-item');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, idx * 40);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(16px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease, border-color 0.3s ease';
    observer.observe(item);
  });
});