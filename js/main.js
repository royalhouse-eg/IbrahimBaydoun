// ================= CONFIG =================
const WHATSAPP_NUMBER = "201017714171"; // بدون +

// عدّل الأعداد دي حسب صورك داخل كل فولدر
const GALLERY_COUNTS = {
  apartments: 50,
  villas: 50,
  commercial: 30,
  beforeafter: 30,
  details: 30
};

const CATEGORY_ORDER = ["apartments","villas","commercial","beforeafter","details"];

function qs(sel){ return document.querySelector(sel); }
function qsa(sel){ return document.querySelectorAll(sel); }

function catToArabic(cat){
  return ({
    apartments:"شقق",
    villas:"فيلات",
    commercial:"محلات / مكاتب",
    beforeafter:"قبل / بعد",
    details:"تفاصيل",

    finish:"تشطيب كامل",
    land:"استلام أرض",
    full:"تسليم مشروع كامل"
  })[cat] || cat;
}

// ================= HEADER MENU =================
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = qs(".menu-toggle");
  const nav = qs(".nav");

  if(menuToggle && nav){
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    qsa(".nav a").forEach(a => {
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

    // Close dropdown if click outside header
    document.addEventListener("click", (e) => {
      const insideHeader = e.target.closest(".header");
      if(!insideHeader){
        nav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // CTA WhatsApp
  const cta = qs("#ctaWhats");
  if(cta){
    cta.addEventListener("click", (e) => {
      e.preventDefault();
      const msg = `طلب معاينة - Engineer Ibrahim Baidoun
الاسم:
الموبايل:
المحافظة:
الخدمة:
ملاحظات:`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
    });
  }
});

// ================= BUILD GALLERY =================
function buildGallery(){
  const grid = qs("#galleryGrid");
  if(!grid) return;

  grid.innerHTML = "";
  const frag = document.createDocumentFragment();

  for(const cat of CATEGORY_ORDER){
    const count = GALLERY_COUNTS[cat] || 0;

    for(let i=1; i<=count; i++){
      const fig = document.createElement("figure");
      fig.className = "g-item hidden";
      fig.dataset.cat = cat;

      const img = document.createElement("img");
      img.src = `images/${cat}/${i}.jpg`;
      img.alt = catToArabic(cat);
      img.loading = "lazy";
      img.decoding = "async";
      img.onerror = () => fig.remove();

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "order-btn";
      btn.innerHTML = `<i class="fa-solid fa-bag-shopping"></i> اطلب معاينة`;

      fig.appendChild(img);
      fig.appendChild(btn);
      frag.appendChild(fig);
    }
  }

  grid.appendChild(frag);
}

// ================= FILTERS =================
function initFilters(){
  const buttons = qsa(".filter-btn");
  const items = qsa(".g-item");
  let active = null;

  buttons.forEach(b => b.classList.remove("active"));
  items.forEach(i => i.classList.add("hidden"));

  buttons.forEach(btn=>{
    btn.addEventListener("click",()=>{
      const cat = btn.dataset.filter;

      if(active === cat){
        active = null;
        buttons.forEach(b=>b.classList.remove("active"));
        items.forEach(i=>i.classList.add("hidden"));
        btn.blur();
        return;
      }

      active = cat;
      buttons.forEach(b=>b.classList.remove("active"));
      btn.classList.add("active");

      items.forEach(item=>{
        item.classList.toggle("hidden", item.dataset.cat !== cat);
      });

      btn.blur();
    });
  });
}

// ================= LIGHTBOX =================
function initLightbox(){
  const lightbox = qs("#lightbox");
  const lbImg = qs("#lbImg");
  const lbClose = qs("#lbClose");
  const lbPrev = qs("#lbPrev");
  const lbNext = qs("#lbNext");
  if(!lightbox || !lbImg) return;

  let images = [];
  let index = 0;

  function refresh(){
    images = [...qsa(".g-item:not(.hidden) img")];
  }

  function open(i){
    refresh();
    if(!images.length) return;
    index = Math.max(0, Math.min(i, images.length-1));
    lbImg.src = images[index].src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function close(){
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lbImg.src = "";
  }

  document.addEventListener("click",(e)=>{
    const img = e.target.closest(".g-item img");
    if(!img) return;

    refresh();
    const i = images.findIndex(im=>im.src===img.src);
    open(i >= 0 ? i : 0);
  });

  lbClose?.addEventListener("click", close);
  lightbox.addEventListener("click",(e)=>{
    if(e.target === lightbox) close();
  });

  lbNext?.addEventListener("click",()=>{
    refresh();
    if(!images.length) return;
    index = (index+1) % images.length;
    lbImg.src = images[index].src;
  });

  lbPrev?.addEventListener("click",()=>{
    refresh();
    if(!images.length) return;
    index = (index-1+images.length)%images.length;
    lbImg.src = images[index].src;
  });

  document.addEventListener("keydown",(e)=>{
    if(!lightbox.classList.contains("open")) return;
    if(e.key==="Escape") close();
    if(e.key==="ArrowLeft") lbPrev?.click();
    if(e.key==="ArrowRight") lbNext?.click();
  });
}

// ================= WHATSAPP MESSAGES =================
function sendWhatsApp(msg){
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
}

// ================= GENERAL ORDER FORM =================
function initGeneralOrder(){
  const form = qs("#orderForm");
  if(!form) return;

  form.addEventListener("submit",(e)=>{
    e.preventDefault();

    const name   = qs("#custName")?.value.trim() || "";
    const phone  = qs("#custPhone")?.value.trim() || "";
    const type   = qs("#type")?.value.trim() || "";
    const area   = qs("#area")?.value.trim() || "";
    const gov    = qs("#gov")?.value.trim() || "";
    const notes  = qs("#notes")?.value.trim() || "";

    const msg =
`طلب جديد - Engineer Ibrahim Baidoun
الخدمة: ${catToArabic(type)}

الاسم: ${name}
الموبايل: ${phone}
المساحة: ${area || "—"}
المحافظة: ${gov || "—"}
ملاحظات: ${notes || "—"}`;

    sendWhatsApp(msg);
  });
}

// ================= IMAGE ORDER MODAL =================
let selectedCat = "";
let selectedImg = "";

function openOrderModal(cat, imgSrc){
  selectedCat = cat;
  selectedImg = imgSrc;

  const modal = qs("#orderModal");
  const orderImg = qs("#orderImg");
  const orderImgLabel = qs("#orderImgLabel");
  const mType = qs("#mType");

  if(orderImg) orderImg.src = imgSrc;
  if(orderImgLabel) orderImgLabel.textContent = `التصنيف: ${catToArabic(cat)}`;
  if(mType) mType.value = "finish"; // default

  modal?.classList.add("open");
  modal?.setAttribute("aria-hidden", "false");
}

function closeOrderModal(){
  const modal = qs("#orderModal");
  modal?.classList.remove("open");
  modal?.setAttribute("aria-hidden", "true");
}

function initOrderModal(){
  const modal = qs("#orderModal");
  const closeBtn = qs("#orderClose");
  const form = qs("#orderModalForm");

  closeBtn?.addEventListener("click", closeOrderModal);
  modal?.addEventListener("click",(e)=>{
    if(e.target === modal) closeOrderModal();
  });

  document.addEventListener("keydown",(e)=>{
    if(e.key === "Escape" && modal?.classList.contains("open")) closeOrderModal();
  });

  // Delegation for order buttons (prevent lightbox)
  document.addEventListener("click",(e)=>{
    const btn = e.target.closest(".order-btn");
    if(!btn) return;

    e.stopPropagation();
    e.preventDefault();

    const fig = btn.closest(".g-item");
    const cat = fig?.dataset.cat;
    const img = fig?.querySelector("img")?.src;
    if(!cat || !img) return;

    openOrderModal(cat, img);
  });

  form?.addEventListener("submit",(e)=>{
    e.preventDefault();

    const name   = qs("#mName")?.value.trim() || "";
    const phone  = qs("#mPhone")?.value.trim() || "";
    const type   = qs("#mType")?.value.trim() || "";
    const area   = qs("#mArea")?.value.trim() || "";
    const gov    = qs("#mGov")?.value.trim() || "";
    const notes  = qs("#mNotes")?.value.trim() || "";

    const msg =
`طلب من المعرض - Engineer Ibrahim Baidoun
التصنيف: ${catToArabic(selectedCat)}
الصورة: ${selectedImg}

الخدمة: ${catToArabic(type)}
الاسم: ${name}
الموبايل: ${phone}
المساحة: ${area || "—"}
المحافظة: ${gov || "—"}
ملاحظات: ${notes || "—"}`;

    sendWhatsApp(msg);
  });
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded",()=>{
  buildGallery();
  initFilters();
  initLightbox();
  initGeneralOrder();
  initOrderModal();
});
