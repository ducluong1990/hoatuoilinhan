(function () {
  // ===== DỮ LIỆU SẢN PHẨM =====
  const PRODUCTS = {
    'hoa-bo': [
      { name:'Bó hồng Pastel Linh An', desc:'Hồng pastel 15 bông, giấy Hàn', price:'450.000đ', img:'https://picsum.photos/seed/hoabo1/400/500' },
      { name:'Bó tulip Hà Lan', desc:'Tulip hồng 10 cành, giấy kraft', price:'650.000đ', img:'https://picsum.photos/seed/hoabo2/400/500' },
      { name:'Bó baby trắng tinh khôi', desc:'Baby trắng, giấy lụa', price:'280.000đ', img:'https://picsum.photos/seed/hoabo3/400/500' },
      { name:'Bó cẩm chướng mix', desc:'Cẩm chướng 12 cành nhiều màu', price:'350.000đ', img:'https://picsum.photos/seed/hoabo4/400/500' },
      { name:'Bó hướng dương rạng rỡ', desc:'Hướng dương 7 bông', price:'380.000đ', img:'https://picsum.photos/seed/hoabo5/400/500' },
      { name:'Bó cúc mẫu đơn', desc:'Cúc mẫu đơn 10 cành', price:'420.000đ', img:'https://picsum.photos/seed/hoabo6/400/500' },
      { name:'Bó lan hồ điệp mini', desc:'Lan hồ điệp 3 cành', price:'550.000đ', img:'https://picsum.photos/seed/hoabo7/400/500' },
      { name:'Bó hoa mix pastel', desc:'Hồng, cẩm chướng, baby', price:'480.000đ', img:'https://picsum.photos/seed/hoabo8/400/500' },
      { name:'Bó cúc trắng tinh khôi', desc:'Cúc trắng 15 cành', price:'320.000đ', img:'https://picsum.photos/seed/hoabo9/400/500' },
      { name:'Bó hồng đỏ tình yêu', desc:'Hồng đỏ 20 bông', price:'650.000đ', img:'https://picsum.photos/seed/hoabo10/400/500' },
      { name:'Bó ly trắng thanh khiết', desc:'Ly trắng 8 cành', price:'380.000đ', img:'https://picsum.photos/seed/hoabo11/400/500' },
      { name:'Bó baby hồng lãng mạn', desc:'Baby hồng, giấy lụa hồng', price:'320.000đ', img:'https://picsum.photos/seed/hoabo12/400/500' },
    ],
    'hoa-su-kien': [
      { name:'Hoa cầm tay cô dâu hồng', desc:'Hồng pastel, baby', price:'850.000đ', img:'https://picsum.photos/seed/hoacuoi1/400/500' },
      { name:'Hoa cầm tay cô dâu trắng', desc:'Lan hồ điệp, hồng trắng', price:'1.200.000đ', img:'https://picsum.photos/seed/hoacuoi2/400/500' },
      { name:'Hoa cài áo chú rể', desc:'Hồng đỏ, lá bạc', price:'120.000đ', img:'https://picsum.photos/seed/hoacuoi3/400/500' },
      { name:'Hoa để bàn tiệc', desc:'Hồng, cẩm chướng, nến', price:'450.000đ', img:'https://picsum.photos/seed/hoacuoi4/400/500' },
      { name:'Hoa trang trí cổng cưới', desc:'Cúc, hồng, lan', price:'3.500.000đ', img:'https://picsum.photos/seed/hoacuoi5/400/500' },
      { name:'Hoa cưới tone pastel', desc:'Hồng phấn, cẩm tú cầu', price:'1.500.000đ', img:'https://picsum.photos/seed/hoacuoi6/400/500' },
      { name:'Hoa cầm tay lan hồ điệp', desc:'Lan hồ điệp trắng', price:'1.800.000đ', img:'https://picsum.photos/seed/hoacuoi7/400/500' },
      { name:'Hoa cưới tone đỏ', desc:'Hồng đỏ, baby đỏ', price:'1.200.000đ', img:'https://picsum.photos/seed/hoacuoi8/400/500' },
      { name:'Hoa để bàn tròn', desc:'Hồng, ly, lá xanh', price:'380.000đ', img:'https://picsum.photos/seed/hoacuoi9/400/500' },
      { name:'Hoa trang trí lễ cưới', desc:'Mix hoa cưới full', price:'5.000.000đ', img:'https://picsum.photos/seed/hoacuoi10/400/500' },
      { name:'Hoa cầm tay hướng dương', desc:'Hướng dương, baby', price:'750.000đ', img:'https://picsum.photos/seed/hoacuoi11/400/500' },
      { name:'Hoa cài tóc cô dâu', desc:'Baby trắng, lan mini', price:'180.000đ', img:'https://picsum.photos/seed/hoacuoi12/400/500' },
    ],
    'hoa-khai-truong': [
      { name:'Kệ hoa khai trương 2 tầng', desc:'Hồng, lan, cúc', price:'1.500.000đ', img:'https://picsum.photos/seed/hokat1/400/500' },
      { name:'Kệ hoa chúc mừng 3 tầng', desc:'Mix hoa rực rỡ', price:'2.500.000đ', img:'https://picsum.photos/seed/hokat2/400/500' },
      { name:'Lan hồ điệp chúc mừng', desc:'Lan hồ điệp 10 cành', price:'3.000.000đ', img:'https://picsum.photos/seed/hokat3/400/500' },
      { name:'Hoa hồng chúc mừng', desc:'Hồng đỏ 30 bông', price:'800.000đ', img:'https://picsum.photos/seed/hokat4/400/500' },
      { name:'Hoa hướng dương khai trương', desc:'Hướng dương 20 bông', price:'750.000đ', img:'https://picsum.photos/seed/hokat5/400/500' },
      { name:'Hoa cẩm chướng chúc mừng', desc:'Cẩm chướng 30 cành', price:'650.000đ', img:'https://picsum.photos/seed/hokat6/400/500' },
      { name:'Kệ hoa khai trương 1 tầng', desc:'Hồng, cúc, lá xanh', price:'850.000đ', img:'https://picsum.photos/seed/hokat7/400/500' },
      { name:'Hoa ly chúc mừng', desc:'Ly trắng 20 cành', price:'750.000đ', img:'https://picsum.photos/seed/hokat8/400/500' },
      { name:'Hoa cúc chúc mừng', desc:'Cúc vàng 25 cành', price:'580.000đ', img:'https://picsum.photos/seed/hokat9/400/500' },
      { name:'Hoa mix chúc mừng', desc:'Hồng, ly, cẩm chướng', price:'900.000đ', img:'https://picsum.photos/seed/hokat10/400/500' },
      { name:'Hoa để bàn khai trương', desc:'Hồng mini, nến', price:'450.000đ', img:'https://picsum.photos/seed/hokat11/400/500' },
      { name:'Hoa treo chúc mừng', desc:'Hoa treo mix cao cấp', price:'550.000đ', img:'https://picsum.photos/seed/hokat12/400/500' },
    ],
    'hoa-vieng': [
      { name:'Vòng hoa viếng cơ bản', desc:'Cúc trắng, lá xanh thanh khiết', price:'300.000đ', img:'https://picsum.photos/seed/hoavieng1/400/500' },
      { name:'Vòng hoa viếng baby trắng', desc:'Baby trắng, cúc trắng', price:'450.000đ', img:'https://picsum.photos/seed/hoavieng2/400/500' },
      { name:'Vòng hoa viếng cúc trắng', desc:'Cúc trắng, huệ trắng', price:'500.000đ', img:'https://picsum.photos/seed/hoavieng3/400/500' },
      { name:'Vòng hoa viếng cúc vàng trắng', desc:'Cúc vàng, cúc trắng', price:'600.000đ', img:'https://picsum.photos/seed/hoavieng4/400/500' },
      { name:'Hoa tang lễ gia đình', desc:'Hồng trắng, cúc trắng', price:'700.000đ', img:'https://picsum.photos/seed/hoavieng5/400/500' },
      { name:'Vòng hoa viếng Phật giáo', desc:'Cúc trắng, huệ, sen', price:'800.000đ', img:'https://picsum.photos/seed/hoavieng6/400/500' },
      { name:'Vòng hoa viếng Công giáo', desc:'Hồng trắng, cúc trắng', price:'900.000đ', img:'https://picsum.photos/seed/hoavieng7/400/500' },
      { name:'Vòng hoa viếng mix trắng xanh', desc:'Trắng, xanh lá trang nhã', price:'1.000.000đ', img:'https://picsum.photos/seed/hoavieng8/400/500' },
      { name:'Vòng hoa viếng huệ trắng', desc:'Huệ trắng 30 cành', price:'1.100.000đ', img:'https://picsum.photos/seed/hoavieng9/400/500' },
      { name:'Vòng hoa viếng hồng trắng', desc:'Hồng trắng 40 bông', price:'1.200.000đ', img:'https://picsum.photos/seed/hoavieng10/400/500' },
      { name:'Vòng hoa viếng cúc đại đóa', desc:'Cúc đại đóa trắng', price:'1.400.000đ', img:'https://picsum.photos/seed/hoavieng11/400/500' },
      { name:'Vòng hoa viếng 2 tầng', desc:'Cúc trắng, huệ, lan', price:'1.500.000đ', img:'https://picsum.photos/seed/hoavieng12/400/500' },
      { name:'Vòng hoa viếng tôn giáo', desc:'Theo yêu cầu tôn giáo', price:'1.600.000đ', img:'https://picsum.photos/seed/hoavieng13/400/500' },
      { name:'Vòng hoa viếng lan trắng', desc:'Lan hồ điệp trắng', price:'1.800.000đ', img:'https://picsum.photos/seed/hoavieng14/400/500' },
      { name:'Vòng hoa viếng cao cấp', desc:'Lan, hồng trắng, huệ', price:'2.000.000đ', img:'https://picsum.photos/seed/hoavieng15/400/500' },
      { name:'Vòng hoa viếng 3 tầng', desc:'Full trắng trang trọng', price:'2.200.000đ', img:'https://picsum.photos/seed/hoavieng16/400/500' },
    ],
  };

  const path = window.location.pathname.split('/').pop() || 'index.html';

  const navItems = [
    { href:'index.html', label:'Trang chủ' },
    { href:'hoa-bo.html', label:'Hoa bó' },
    { href:'hoa-su-kien.html', label:'Hoa sự kiện' },
    { href:'hoa-khai-truong.html', label:'Hoa khai trương' },
    { href:'hoa-vieng.html', label:'Hoa viếng' },
    { href:'hoa-theo-yeu-cau.html', label:'Thiết kế riêng' },
    { href:'tin-tuc.html', label:'Tin tức' },
    { href:'lien-he.html', label:'Liên hệ' },
  ];

  function buildNav() {
    return navItems.map(item => {
      const active = item.href === path ? 'active' : '';
      return `<li><a href="${item.href}" class="${active}">${item.label}</a></li>`;
    }).join('');
  }

  // SVG CHUẨN CHO FACEBOOK ĐỂ KHÔNG BAO GIỜ BỊ LỖI FONT
  const fbSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" fill="currentColor" style="width: 14px; height: 14px; display: block;"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/></svg>`;
  const fbSvgLarge = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512" fill="currentColor" style="width: 20px; height: 20px; display: block;"><path d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z"/></svg>`;

  const headerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <a href="index.html" class="logo">Hoa Tươi <span>Linh An</span></a>
        <nav class="main-nav"><ul>${buildNav()}</ul></nav>
        <div class="header-actions">
          <a href="tel:0967438802" class="header-hotline"><i class="fas fa-phone"></i><span>0967 438 802</span></a>
          <div class="header-social">
            <a href="https://zalo.me/0967438802" target="_blank" class="zalo" title="Zalo"><i class="fas fa-comment-dots"></i></a>
            <a href="https://www.facebook.com/hoatuoilinhanhanoi" target="_blank" class="fb" title="Facebook">${fbSvg}</a>
          </div>
          <a href="dat-hoa.html" class="header-cta">Đặt hoa ngay</a>
          <button class="hamburger" id="hamburgerBtn" aria-label="Menu"><i class="fas fa-bars"></i></button>
        </div>
      </div>
    </header>
    <div class="overlay" id="overlay"></div>
    <aside class="mobile-menu" id="mobileMenu">
      <button class="close-menu" id="closeMenuBtn" aria-label="Đóng"><i class="fas fa-times"></i></button>
      <ul>
        ${navItems.map(item => `<li><a href="${item.href}">${item.label}</a></li>`).join('')}
      </ul>
      <div class="menu-contact">
        <a href="tel:0967438802" class="btn btn-green btn-block"><i class="fas fa-phone"></i> Gọi 0967 438 802</a>
        <a href="https://zalo.me/0967438802" target="_blank" class="btn btn-zalo btn-block"><i class="fas fa-comment-dots"></i> Chat Zalo</a>
        <a href="https://www.facebook.com/hoatuoilinhanhanoi" target="_blank" class="btn btn-fb btn-block">${fbSvg} Fanpage</a>
      </div>
    </aside>`;

  const footerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <div class="logo">Hoa Tươi <span style="color:var(--pink)">Linh An</span></div>
            <p>Trao gửi yêu thương – Trọn vẹn từng khoảnh khắc.</p>
            <p>Chuyên hoa tươi cho mọi dịp: sinh nhật, khai trương, cưới hỏi, chia buồn. Giao hàng toàn Hà Nội, phục vụ 24/7.</p>
            <div class="footer-social">
              <a href="https://zalo.me/0967438802" target="_blank" class="zalo"><i class="fas fa-comment-dots"></i></a>
              <a href="tel:0967438802" class="phone"><i class="fas fa-phone"></i></a>
              <a href="https://www.facebook.com/hoatuoilinhanhanoi" target="_blank" class="fb">${fbSvg}</a>
            </div>
          </div>
          <div class="footer-col">
            <h4>Dòng hoa</h4>
            <a href="hoa-bo.html">Hoa bó</a>
            <a href="hoa-su-kien.html">Hoa sự kiện / Hoa cưới</a>
            <a href="hoa-khai-truong.html">Hoa khai trương</a>
            <a href="hoa-vieng.html">Hoa viếng – Chia buồn</a>
            <a href="hoa-theo-yeu-cau.html">Hoa thiết kế riêng</a>
          </div>
          <div class="footer-col">
            <h4>Về chúng tôi</h4>
            <a href="gioi-thieu.html">Giới thiệu</a>
            <a href="tin-tuc.html">Tin tức & cẩm nang</a>
            <a href="lien-he.html">Liên hệ</a>
            <a href="dat-hoa.html">Đặt hoa online</a>
          </div>
          <div class="footer-col">
            <h4>Liên hệ</h4>
            <p><i class="fas fa-clock"></i> Mở cửa: 24/7</p>
            <p><i class="fas fa-truck"></i> Giao hàng toàn Hà Nội</p>
            <div class="footer-contact">
              <a href="tel:0967438802"><i class="fas fa-phone"></i> 0967 438 802</a>
              <a href="https://zalo.me/0967438802" target="_blank"><i class="fas fa-comment-dots"></i> Zalo: 0967 438 802</a>
              <a href="https://www.facebook.com/hoatuoilinhanhanoi" target="_blank">${fbSvg} facebook.com/hoatuoilinhanhanoi</a>
            </div>
          </div>
        </div>
        <div class="footer-bottom">© 2025 Hoa Tươi Linh An – Hotline 0967 438 802 – Phục vụ 24/7. Giao hoa toàn Hà Nội.</div>
      </div>
    </footer>`;

  const fabHTML = `
    <div class="fab-stack">
      <a href="https://zalo.me/0967438802" target="_blank" class="fab zalo" aria-label="Zalo">
  <i class="fas fa-comment-dots"></i>
  <span class="tooltip" style="font-family: 'Montserrat', sans-serif; font-size: 14px; font-weight: 600; background-color: #0068ff; color: #ffffff;">Nhắn Zalo</span>
</a>

<a href="tel:0967438802" class="fab phone" aria-label="Gọi điện">
  <i class="fas fa-phone"></i>
  <span class="tooltip" style="font-family: 'Montserrat', sans-serif; font-size: 14px; font-weight: 600; background-color: #28a745; color: #ffffff;">Gọi 0967 438 802</span>
</a>

<a href="https://www.facebook.com/hoatuoilinhanhanoi" target="_blank" class="fab fb" aria-label="Facebook">
  ${fbSvgLarge}
  <span class="tooltip" style="font-family: 'Montserrat', sans-serif; font-size: 14px; font-weight: 600; background-color: #1877f2; color: #ffffff;">Fanpage Facebook</span>
</a>
    </div>
    <button class="back-to-top" id="backToTop" aria-label="Lên đầu trang"><i class="fas fa-arrow-up"></i></button>
    <div class="mobile-sticky-bar">
      <a href="tel:0967438802" class="call"><i class="fas fa-phone"></i> Gọi ngay</a>
      <a href="https://zalo.me/0967438802" target="_blank" class="zalo"><i class="fas fa-comment-dots"></i> Zalo</a>
      <a href="dat-hoa.html" class="order"><i class="fas fa-shopping-bag"></i> Đặt hoa</a>
    </div>`;

  function renderProducts() {
    const grid = document.getElementById('product-grid');
    if (!grid) return;
    const cat = grid.dataset.category;
    const items = PRODUCTS[cat] || [];
    
    grid.innerHTML = items.map(p => `
      <div class="product-card">
        <div class="product-card-img" style="background-image:url('${p.img}')"></div>
        <div class="product-card-body">
          <h4>${p.name}</h4>
          <div class="desc">${p.desc}</div>
          <div class="price">${p.price} <span style="font-size:0.8rem; font-weight:400; color:var(--gray);">(liên hệ nhận thêm ưu đãi)</span></div>
          <div class="product-card-actions">
            <a href="dat-hoa.html?sp=${encodeURIComponent(p.name)}" class="btn btn-primary">Đặt hoa</a>
            <a href="dat-hoa.html?sp=${encodeURIComponent(p.name)}" class="btn btn-outline">Chi tiết</a>
          </div>
        </div>
      </div>`).join('');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const hs = document.getElementById('site-header');
    if (hs) hs.outerHTML = headerHTML;
    const fs = document.getElementById('site-footer');
    if (fs) fs.outerHTML = footerHTML;
    document.body.insertAdjacentHTML('beforeend', fabHTML);

    const mb = document.getElementById('hamburgerBtn');
    const mm = document.getElementById('mobileMenu');
    const ov = document.getElementById('overlay');
    const cb = document.getElementById('closeMenuBtn');
    
    const closeMenu = () => { 
        mm.classList.remove('open'); 
        ov.classList.remove('open'); 
        document.body.classList.remove('menu-open');
    };
    
    if (mb) mb.addEventListener('click', () => { 
        mm.classList.add('open'); 
        ov.classList.add('open'); 
        document.body.classList.add('menu-open'); 
    });
    if (cb) cb.addEventListener('click', closeMenu);
    if (ov) ov.addEventListener('click', closeMenu);

    const btt = document.getElementById('backToTop');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) btt.classList.add('show');
      else btt.classList.remove('show');
    });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    renderProducts();

    const sp = new URLSearchParams(window.location.search).get('sp');
    if (sp) {
      const inp = document.getElementById('productName');
      if (inp && inp.tagName === 'INPUT') inp.value = sp;
    }
  });

  // ===== HÀM GỬI FORM QUA FORMSUBMIT =====
  window.handleOrderSubmit = function (e) {
    e.preventDefault();
    const form = e.target;
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn.innerHTML;
    
    // Hiệu ứng đang gửi
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Đang gửi...';
    submitBtn.disabled = true;

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Gửi ngầm qua FormSubmit AJAX về email
    fetch("https://formsubmit.co/ajax/ducluong1990@gmail.com", {
      method: "POST",
      headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
      },
      body: JSON.stringify(data)
    })
    .then(response => response.json())
    .then(res => {
      // Hiển thị thông báo thành công
      const n = document.getElementById('formNotice');
      if (n) {
        n.classList.add('show');
        n.scrollIntoView({ behavior: 'smooth', block: 'center' });
        form.reset();
        setTimeout(() => n.classList.remove('show'), 7000);
      }
    })
    .catch(error => {
      alert("Có lỗi xảy ra khi gửi đơn. Vui lòng gọi trực tiếp hotline 0967 438 802!");
    })
    .finally(() => {
      // Khôi phục lại nút bấm
      submitBtn.innerHTML = originalBtnText;
      submitBtn.disabled = false;
    });

    return false;
  };
})();