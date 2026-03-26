/* ============================================================
   SALON WEBSITE v3  —  App Logic
   Config-driven: every non-empty field auto-renders
   ============================================================ */

const TODAY = new Date().toISOString().split('T')[0];
const state = { activeCat: 'male', cart: [] };

/* ── SVG icons ───────────────────────────────────────────── */
const ICONS = {
  whatsapp:  `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.523 5.845L.057 23.428l5.756-1.508A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.018-1.38l-.36-.214-3.717.975.993-3.63-.235-.374A9.817 9.817 0 012.182 12C2.182 6.584 6.584 2.182 12 2.182S21.818 6.584 21.818 12 17.416 21.818 12 21.818z"/></svg>`,
  instagram: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
  facebook:  `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>`,
  youtube:   `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/></svg>`,
};

/* ── Boot ────────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  applyTheme();
  buildAnnouncement();
  buildHero();
  buildTabs();
  buildServices();
  buildBookingForm();
  buildGallery();
  buildQR();
  buildLocation();
  buildFooter();
  bindScrollTop();
  setTimeout(() => document.getElementById('loader')?.classList.add('hidden'), 650);
});

/* ── Theme ───────────────────────────────────────────────── */
function applyTheme() {
  const valid = ['luxury-burgundy','emerald-spa','midnight-gold','blush-rose'];
  const t = valid.includes(SHOP.theme) ? SHOP.theme : 'luxury-burgundy';
  document.documentElement.setAttribute('data-theme', t);
  document.body.setAttribute('data-theme', t);
}

/* ── Announcement ────────────────────────────────────────── */
function buildAnnouncement() {
  if (!SHOP.announcement) return;
  const bar  = document.getElementById('announcement-bar');
  const text = document.getElementById('announcement-text');
  if (!bar || !text) return;
  text.textContent = SHOP.announcement;
  bar.style.display = 'flex';
}

/* ── Hero ────────────────────────────────────────────────── */
function buildHero() {
  const el = document.getElementById('hero-inner');
  if (!el) return;
  const logo = SHOP.logo ? `<img src="${SHOP.logo}" alt="${esc(SHOP.name)}" class="hero-logo" onerror="this.style.display='none'">` : '';
  const socials = Object.entries(SHOP.social || {})
    .filter(([,v]) => v)
    .map(([k]) => ICONS[k]
      ? `<a href="${SHOP.social[k]}" target="_blank" rel="noopener" class="social-btn" aria-label="${k}">${ICONS[k]}</a>`
      : ''
    ).join('');
  const hours = (SHOP.hours || []).map(h => `<p><strong>${h.days}:</strong> ${h.time}</p>`).join('');
  el.innerHTML = `
    <div class="hero-left">
      ${logo}
      <div>
        ${SHOP.tagline ? `<div class="hero-tagline">${esc(SHOP.tagline)}</div>` : ''}
        <div class="hero-name">${esc(SHOP.name)}</div>
      </div>
    </div>
    <div class="hero-right">
      ${SHOP.phone  ? `<a href="tel:${SHOP.phone}" class="hero-phone">📞 ${esc(SHOP.phone)}</a>` : ''}
      ${SHOP.email  ? `<div class="hero-email">✉️ ${esc(SHOP.email)}</div>` : ''}
      <div class="hero-hours">${hours}</div>
      ${socials ? `<div class="hero-social">${socials}</div>` : ''}
    </div>`;
}

/* ── Category Tabs ───────────────────────────────────────── */
const CAT_META = {
  male:      { icon:'👨', label:'Men',             cls:'male',      hdr:'Men\'s Services',        sub:'Premium grooming for the modern man' },
  female:    { icon:'👩', label:'Women',           cls:'female',    hdr:'Women\'s Services',      sub:'Beauty & wellness treatments for women' },
  kids:      { icon:'🧒', label:'Kids',            cls:'kids',      hdr:'Kids\' Services',        sub:'Gentle & fun treatments for little ones' },
  occasions: { icon:'💍', label:'Special Occasions', cls:'occasions', hdr:'Special Occasion Packages', sub:'Bridal · Groom · Party · Function looks' },
};

function buildTabs() {
  const el = document.getElementById('cat-nav-inner');
  if (!el) return;
  el.innerHTML = `<span class="cat-nav-label">Browse:</span>` +
    Object.keys(CAT_META).filter(k => (SERVICES[k]||[]).length > 0).map(k => {
      const m = CAT_META[k];
      return `<button class="cat-tab ${k===state.activeCat?'active':''}" data-cat="${k}" onclick="switchCat('${k}')">
        <span class="tab-icon">${m.icon}</span>${m.label}
        <span class="tab-count ${cartCount(k)>0?'show':''}" id="tc-${k}">${cartCount(k)}</span>
      </button>`;
    }).join('');
}

function switchCat(cat) {
  state.activeCat = cat;
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.toggle('active', t.dataset.cat === cat));
  document.querySelectorAll('.cat-panel').forEach(p => p.classList.toggle('active', p.dataset.cat === cat));
  document.getElementById('section-services')?.scrollIntoView({ behavior:'smooth', block:'start' });
}

function cartCount(cat) { return state.cart.filter(s => s.category === cat).length; }

function refreshTabCounts() {
  Object.keys(CAT_META).forEach(k => {
    const el = document.getElementById(`tc-${k}`);
    if (!el) return;
    const n = cartCount(k);
    el.textContent = n;
    el.classList.toggle('show', n > 0);
  });
}

/* ── Services Panels ─────────────────────────────────────── */
function buildServices() {
  const container = document.getElementById('services-container');
  if (!container) return;
  container.innerHTML = Object.keys(CAT_META)
    .filter(k => (SERVICES[k]||[]).length > 0)
    .map(k => {
      const m = CAT_META[k];
      const cards = (SERVICES[k] || []).map((svc, i) => serviceCardHTML(svc, k, i)).join('');
      return `
        <div class="cat-panel ${k===state.activeCat?'active':''}" data-cat="${k}">
          <div class="cat-header ${m.cls}">
            <span class="cat-header-icon">${m.icon}</span>
            <div class="cat-header-text"><h3>${m.hdr}</h3><p>${m.sub}</p></div>
          </div>
          <div class="services-grid">${cards}</div>
        </div>`;
    }).join('');
}

function serviceCardHTML(svc, cat, idx) {
  const imgHTML  = svc.image ? `<img src="${svc.image}" alt="${esc(svc.name)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">` : '';
  const iconStyle = svc.image ? 'style="display:none"' : '';
  const dur  = svc.duration ? `<span class="card-dur">⏱ ${svc.duration}min</span>` : '';
  const tag  = svc.tag === 'Most Popular' ? `<span class="card-tag card-tag-popular">⭐ Most Popular</span>`
             : svc.tag === 'Best Value'   ? `<span class="card-tag card-tag-value">💰 Best Value</span>` : '';
  return `
    <div class="service-card" id="sc-${svc.id}" data-id="${svc.id}" data-cat="${cat}"
         onclick="toggleService('${svc.id}','${cat}')" style="animation-delay:${idx*.055}s">
      <div class="card-img">
        ${imgHTML}
        <div class="card-img-icon" ${iconStyle}>${svc.icon||'💇'}</div>
        <div class="card-check">✓</div>
        ${dur}${tag}
      </div>
      <div class="card-body">
        <div class="card-name">${esc(svc.name)}</div>
        ${svc.desc ? `<div class="card-desc">${esc(svc.desc)}</div>` : ''}
        <div class="card-price">${SHOP.currency}${svc.price}<span> / session</span></div>
        <button class="card-btn" id="cb-${svc.id}">Add to Booking</button>
      </div>
    </div>`;
}

/* ── Toggle Service ──────────────────────────────────────── */
function toggleService(id, cat) {
  const svc = (SERVICES[cat]||[]).find(s => s.id === id);
  if (!svc) return;
  const idx = state.cart.findIndex(s => s.id === id);
  if (idx > -1) { state.cart.splice(idx, 1); toast(`Removed: ${svc.name}`); }
  else          { state.cart.push({...svc, category:cat, date:'', slot:'', home:false}); toast(`Added: ${svc.name}`); }
  syncCard(id);
  refreshTabCounts();
  renderCart();
}

function syncCard(id) {
  const card = document.getElementById(`sc-${id}`);
  const btn  = document.getElementById(`cb-${id}`);
  const inCart = state.cart.some(s => s.id === id);
  card?.classList.toggle('selected', inCart);
  if (btn) btn.textContent = inCart ? '✓ Selected' : 'Add to Booking';
}

function removeItem(id) {
  const item = state.cart.find(s => s.id === id);
  if (!item) return;
  toast(`Removed: ${item.name}`);
  state.cart = state.cart.filter(s => s.id !== id);
  syncCard(id);
  refreshTabCounts();
  renderCart();
}

/* ── Render Cart ─────────────────────────────────────────── */
function renderCart() {
  const empty  = document.getElementById('cart-empty');
  const filled = document.getElementById('cart-filled');
  const listEl = document.getElementById('cart-list');
  const countEl= document.getElementById('cart-count');
  if (!empty || !filled || !listEl) return;

  if (state.cart.length === 0) {
    empty.style.display  = 'block';
    filled.style.display = 'none';
    return;
  }
  empty.style.display  = 'none';
  filled.style.display = 'block';
  if (countEl) countEl.textContent = state.cart.length;

  listEl.innerHTML = state.cart.map(item => cartItemHTML(item)).join('');
  recalcTotal();
  updateBookBtn();
}

function cartItemHTML(item) {
  const cat    = item.category;
  const slots  = (SERVICES.timeSlots || {})[cat] || [];
  const hs     = SHOP.homeService;
  const badgeC = {male:'bm', female:'bf', kids:'bk', occasions:'bo'}[cat] || 'bm';
  const catLbl = {male:'Men', female:'Women', kids:'Kids', occasions:'Occasion'}[cat] || cat;

  const slotChips = slots.map(s => `
    <label class="slot-lbl">
      <input type="radio" name="sl-${item.id}" value="${s}" ${item.slot===s?'checked':''}
        onchange="updateItem('${item.id}','slot','${s}')">
      <span class="slot-chip">${s}</span>
    </label>`).join('');

  const homeRow = hs?.enabled ? `
    <div class="cart-item-home">
      <label class="hs-toggle">
        <input type="checkbox" ${item.home?'checked':''} onchange="updateItem('${item.id}','home',this.checked)">
        <span class="hs-track"></span>
      </label>
      <span class="hs-label">🏠 ${hs.label}</span>
      ${item.home ? `<span class="hs-charge" id="hc-${item.id}">+${SHOP.currency}${hs.extraCharge} ${hs.chargeLabel}</span>` : `<span id="hc-${item.id}"></span>`}
    </div>` : '';

  return `
    <div class="cart-item" id="ci-${item.id}">
      <div class="cart-item-top">
        <span class="ci-icon">${item.icon||'💇'}</span>
        <div class="ci-info">
          <div class="ci-name">${esc(item.name)}</div>
          <span class="ci-badge ${badgeC}">${catLbl}</span>
        </div>
        <span class="ci-price">${SHOP.currency}${item.price}</span>
        <button class="ci-remove" onclick="removeItem('${item.id}')" title="Remove">✕</button>
      </div>
      <div class="cart-item-details">
        <div class="cd-group">
          <label>📅 Preferred Date</label>
          <input type="date" value="${item.date||''}" min="${TODAY}"
            onchange="updateItem('${item.id}','date',this.value)">
        </div>
        <div class="cd-group">
          <label>🕐 Time Slot</label>
          <div class="slot-grid">${slotChips}</div>
        </div>
      </div>
      ${homeRow}
    </div>`;
}

function updateItem(id, field, value) {
  const item = state.cart.find(s => s.id === id);
  if (!item) return;
  item[field] = value;
  if (field === 'home') {
    const hc = document.getElementById(`hc-${id}`);
    if (hc) hc.innerHTML = value
      ? `+${SHOP.currency}${SHOP.homeService.extraCharge} ${SHOP.homeService.chargeLabel}`
      : '';
  }
  recalcTotal();
}

function recalcTotal() {
  const hs = SHOP.homeService;
  let total = state.cart.reduce((a, s) => a + s.price, 0);
  const homeOn = hs?.enabled && state.cart.some(s => s.home);
  if (homeOn) total += hs.extraCharge;
  const el   = document.getElementById('cart-total-amount');
  const note = document.getElementById('cart-total-note');
  if (el)   el.textContent   = `${SHOP.currency}${total}`;
  if (note) note.textContent = homeOn
    ? `Incl. ${SHOP.currency}${hs.extraCharge} ${hs.chargeLabel}`
    : 'Estimate before confirmation';
}

/* ── Booking Form ─────────────────────────────────────────── */
function buildBookingForm() {
  const el = document.getElementById('booking-form-inner');
  if (!el) return;
  const hs = SHOP.homeService;
  el.innerHTML = `
    <div class="form-row">
      <div class="form-group">
        <label>👤 Your Name *</label>
        <input type="text" id="f-name" placeholder="Your full name" autocomplete="name">
      </div>
      <div class="form-group">
        <label>📱 Mobile Number *</label>
        <input type="tel" id="f-phone" placeholder="${SHOP.phone||'+91 98765 43210'}" autocomplete="tel">
      </div>
    </div>
    <p class="form-note">
      ℹ️ Dates &amp; time slots are set <strong>per service</strong> in Step 2 above.${hs?.enabled ? ` Toggle 🏠 home service per item if you'd like us to visit you.` : ''}
    </p>
    <button class="book-btn" id="book-btn" onclick="openModal()">
      ${ICONS.whatsapp} Book via WhatsApp
    </button>`;
}

function updateBookBtn() {
  const btn = document.getElementById('book-btn');
  if (!btn) return;
  const n = state.cart.length;
  btn.innerHTML = `${ICONS.whatsapp} Book via WhatsApp${n > 0 ? ` (${n} service${n>1?'s':''})` : ''}`;
}

/* ── Confirmation Modal ──────────────────────────────────── */
function openModal() {
  const name  = document.getElementById('f-name')?.value.trim();
  const phone = document.getElementById('f-phone')?.value.trim();
  if (!name)            return toast('⚠️ Please enter your name');
  if (!phone)           return toast('⚠️ Please enter your phone number');
  if (!state.cart.length) return toast('⚠️ No services selected — please go to Step 1');

  const hs      = SHOP.homeService;
  const homeOn  = hs?.enabled && state.cart.some(s => s.home);
  let   total   = state.cart.reduce((a, s) => a + s.price, 0);
  if   (homeOn) total += hs.extraCharge;
  const catLbl  = {male:'Men', female:'Women', kids:'Kids', occasions:'Occasion'};

  const rows = state.cart.map(s => `
    <div class="conf-row">
      <div class="conf-row-inner">
        <div>
          <div class="conf-name">${s.icon||''} ${esc(s.name)}${s.home?`<span class="home-tag">🏠 Home</span>`:''}</div>
          <div class="conf-meta">
            📅 ${s.date ? fmtDate(s.date) : '<em>Date not set</em>'}
            &nbsp;·&nbsp; 🕐 ${s.slot || '<em>Slot not set</em>'}
            &nbsp;·&nbsp; <span class="ci-badge b${s.category[0]}" style="font-size:.62rem">${catLbl[s.category]||s.category}</span>
          </div>
        </div>
        <div class="conf-price">${SHOP.currency}${s.price}</div>
      </div>
    </div>`).join('');

  const homeRow = homeOn ? `
    <div class="conf-row">
      <div class="conf-row-inner">
        <div class="conf-name">🚗 ${hs.chargeLabel}</div>
        <div class="conf-price">${SHOP.currency}${hs.extraCharge}</div>
      </div>
    </div>` : '';

  document.getElementById('modal-body').innerHTML = `
    <div class="conf-field"><label>Full Name</label>
      <input type="text" id="m-name" value="${esc(name)}"></div>
    <div class="conf-field"><label>Mobile Number</label>
      <input type="tel" id="m-phone" value="${esc(phone)}"></div>
    <div class="conf-svcs">
      <h4>📋 Your Booking</h4>${rows}${homeRow}
      <div class="conf-total"><span>Total Estimate</span><span>${SHOP.currency}${total}</span></div>
    </div>
    <div class="modal-actions">
      <button class="btn-back" onclick="closeModal()">← Edit</button>
      <button class="btn-send" onclick="sendWA()">${ICONS.whatsapp} Confirm &amp; Send</button>
    </div>`;

  document.getElementById('modal-overlay').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('open');
}

function sendWA() {
  const name  = document.getElementById('m-name')?.value.trim();
  const phone = document.getElementById('m-phone')?.value.trim();
  if (!name || !phone) return toast('Please fill all fields');

  const hs     = SHOP.homeService;
  const homeOn = hs?.enabled && state.cart.some(s => s.home);
  let total    = state.cart.reduce((a, s) => a + s.price, 0);
  if (homeOn)  total += hs.extraCharge;
  const catLbl = {male:'Men', female:'Women', kids:'Kids', occasions:'Occasion'};

  const lines = state.cart.map(s =>
    `  • [${catLbl[s.category]||s.category}] ${s.name} — ${SHOP.currency}${s.price}\n` +
    `    📅 ${s.date ? fmtDate(s.date) : 'Date TBD'}  🕐 ${s.slot || 'Slot TBD'}` +
    (s.home ? `  🏠 Home Service` : '')
  ).join('\n');

  const msg =
`Hello ${SHOP.name}! 👋
I would like to book the following services.

👤 *Name:* ${name}
📱 *Phone:* ${phone}

📋 *Services Requested:*
${lines}
${homeOn ? `\n🚗 ${hs.chargeLabel}: ${SHOP.currency}${hs.extraCharge}` : ''}

💰 *Total Estimate:* ${SHOP.currency}${total}
${SHOP.website ? `\n🌐 Booked via: ${SHOP.website}` : ''}

Please confirm my appointment. Thank you! 🙏`;

  window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  closeModal();
  toast('✅ Opening WhatsApp…');
}

/* ── Gallery ─────────────────────────────────────────────── */
function buildGallery() {
  const section = document.getElementById('section-gallery');
  const grid    = document.getElementById('gallery-grid');
  if (!section || !grid) return;

  const items = (SHOP.gallery || []).filter(g => g && g.image);
  if (!items.length) { section.style.display = 'none'; return; }

  section.style.display = '';
  window._gallery = items;
  grid.innerHTML = items.map((g, i) => `
    <div class="gallery-item" onclick="openLightbox(${i})">
      <img src="${g.image}" alt="${esc(g.caption||'')}" loading="lazy"
           onerror="this.closest('.gallery-item').style.display='none'">
      ${g.caption ? `<div class="gallery-caption">${esc(g.caption)}</div>` : ''}
    </div>`).join('');
}

function openLightbox(i) {
  const items = window._gallery || [];
  const img   = document.getElementById('lightbox-img');
  const lb    = document.getElementById('lightbox');
  if (!img || !lb || !items[i]) return;
  img.src = items[i].image;
  lb.classList.add('open');
}
function closeLightbox() {
  document.getElementById('lightbox')?.classList.remove('open');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });

/* ── QR Code ─────────────────────────────────────────────── */
function buildQR() {
  const wrap  = document.getElementById('qr-wrap');
  const urlEl = document.getElementById('qr-url');
  if (!wrap) return;
  const url = SHOP.website || window.location.href;
  if (urlEl) urlEl.textContent = url;

  const themeQR = {
    'luxury-burgundy': {dark:'#6b1e3b', light:'#fdf6ee'},
    'emerald-spa':     {dark:'#1a5c3a', light:'#f4f9f6'},
    'midnight-gold':   {dark:'#e2b04a', light:'#0f0f1a'},
    'blush-rose':      {dark:'#9d3d6b', light:'#fef5f8'},
  };
  const c = themeQR[SHOP.theme] || themeQR['luxury-burgundy'];

  if (typeof QRCode !== 'undefined') {
    new QRCode(wrap, { text:url, width:180, height:180, colorDark:c.dark, colorLight:c.light, correctLevel:QRCode.CorrectLevel.M });
  } else {
    const img = document.createElement('img');
    img.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(url)}`;
    img.style.borderRadius = '8px'; wrap.appendChild(img);
  }
}

/* ── Location ────────────────────────────────────────────── */
function buildLocation() {
  const el   = document.getElementById('address-content');
  const map  = document.getElementById('map-wrap');
  if (!el) return;

  const a = SHOP.address || {};
  const addrParts = [a.line1, a.line2, [a.city, a.state].filter(Boolean).join(', ') + (a.pincode?` — ${a.pincode}`:'')].filter(Boolean);

  let html = '';
  if (addrParts.length) html += `<div class="addr-line">${addrParts.join('<br>')}</div>`;
  if (SHOP.phone) html += `<div class="addr-sub">📞 <a href="tel:${SHOP.phone}">${esc(SHOP.phone)}</a></div>`;
  if (SHOP.email) html += `<div class="addr-sub">✉️ <a href="mailto:${SHOP.email}">${esc(SHOP.email)}</a></div>`;

  if (SHOP.hours?.length) {
    html += `<div class="hours-block"><h4>Opening Hours</h4>` +
      SHOP.hours.map(h => `<div class="hours-row"><span>${esc(h.days)}</span><span>${esc(h.time)}</span></div>`).join('') +
      `</div>`;
  }
  if (SHOP.googleMapsLink) {
    html += `<a href="${SHOP.googleMapsLink}" target="_blank" class="dir-btn">📍 Get Directions</a>`;
  }
  el.innerHTML = html;

  if (!map) return;
  if (SHOP.googleMapsEmbed) {
    map.innerHTML = `<iframe src="${SHOP.googleMapsEmbed}" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>`;
  } else if (SHOP.googleMapsLink) {
    map.innerHTML = `<div class="map-placeholder"><span>🗺️</span><p>${esc(a.city||'')}</p><a href="${SHOP.googleMapsLink}" target="_blank" class="dir-btn" style="margin-top:.5rem">Open in Maps</a></div>`;
  }
}

/* ── Footer (creator only) ───────────────────────────────── */
function buildFooter() {
  const el = document.getElementById('footer-inner');
  if (!el) return;
  const C = CREATOR;
  const parts = [
    C.builtBy   && `Built by <a href="${C.builtByLink||'#'}" target="_blank" rel="noopener"><strong>${esc(C.builtBy)}</strong></a>`,
    C.tagline   && esc(C.tagline),
    C.contact   && `<a href="mailto:${C.contact}">${esc(C.contact)}</a>`,
    C.phone     && esc(C.phone),
  ].filter(Boolean).join(' &nbsp;·&nbsp; ');

  el.innerHTML = `
    <div class="footer-inner">
      <div class="footer-creator">${parts}</div>
      <div class="footer-badge">
        ${C.version ? `<span>${esc(C.version)}</span><br>` : ''}
        <span>© ${C.year || new Date().getFullYear()}</span>
      </div>
      <div class="footer-copy">
        Designed &amp; developed by ${C.builtBy ? `<a href="${C.builtByLink||'#'}" target="_blank">${esc(C.builtBy)}</a>` : 'WebCraft Studio'} · All rights reserved.
      </div>
    </div>`;
}

/* ── Scroll top ──────────────────────────────────────────── */
function bindScrollTop() {
  const btn = document.getElementById('scroll-top');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('show', scrollY > 350), {passive:true});
  btn.addEventListener('click', () => scrollTo({top:0, behavior:'smooth'}));
}

/* ── Utilities ───────────────────────────────────────────── */
function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg; el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2700);
}

function esc(s) {
  return String(s||'').replace(/[&<>"']/g, m =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
}

function fmtDate(d) {
  if (!d) return '';
  return new Date(d + 'T00:00:00').toLocaleDateString('en-IN', {weekday:'short', day:'numeric', month:'short', year:'numeric'});
}

/* backdrop click */
document.addEventListener('click', e => {
  if (e.target.id === 'modal-overlay') closeModal();
  if (e.target.id === 'lightbox')      closeLightbox();
});
