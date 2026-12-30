const SHIPPING_FEE = 200000;
const products = [
  {id:1,code:1,name:"سرم آبرسان پوست",category:"مراقبت پوست",price:385000,description:"سرم سبک برای روتین مراقبت روزانه."},
  {id:2,code:2,name:"ضدآفتاب بی‌رنگ",category:"مراقبت پوست",price:465000,description:"محافظت روزانه از پوست در برابر نور خورشید."},
  {id:3,code:3,name:"رژ لب مات",category:"آرایشی",price:295000,description:"رنگ زیبا با جلوه مات."},
  {id:4,code:4,name:"شامپو تقویت‌کننده",category:"مو",price:325000,description:"مناسب استفاده در روتین مراقبت مو."},
  {id:5,code:5,name:"میست خوشبوکننده",category:"عطر",price:510000,description:"رایحه‌ای لطیف برای استفاده روزانه."},
  {id:6,code:6,name:"ژل شست‌وشوی صورت",category:"مراقبت پوست",price:275000,description:"پاک‌کننده ملایم صورت."},
  {id:7,code:7,name:"ریمل حجم‌دهنده",category:"آرایشی",price:410000,description:"برای جلوه بیشتر مژه‌ها."},
  {id:8,code:8,name:"ماسک مو",category:"مو",price:355000,description:"مراقبت و نرمی موها."}
];
let cart = {};
let selectedCategory = "همه";
const money = n => `${Math.round(n).toLocaleString("fa-IR")} تومان`;
const $ = id => document.getElementById(id);

function renderProducts(){
  const query = ($("searchInput")?.value || "").trim().toLowerCase();
  const shown = products.filter(p => (selectedCategory === "همه" || p.category === selectedCategory) &&
    (p.name.toLowerCase().includes(query) || String(p.code).includes(query)));
  $("productGrid").innerHTML = shown.map(p => `
    <article class="product-card">
      <div class="product-photo"><span class="product-placeholder">TRUST</span></div>
      <div class="product-info">
        <small class="product-code">کد محصول: ${p.code.toLocaleString("fa-IR")}</small>
        <h3 title="${p.name}">${p.name}</h3>
        <div class="product-bottom"><span class="price">${money(p.price)}</span>
          <button class="add-btn" data-add="${p.id}">افزودن +</button>
        </div>
      </div>
    </article>`).join("");
  $("emptyState").classList.toggle("hidden", shown.length > 0);
}
function cartDetails(){
  return Object.entries(cart).map(([id,qty]) => ({product:products.find(p=>p.id===Number(id)),qty})).filter(x=>x.product);
}
function renderCart(){
  const rows = cartDetails();
  const subtotal = rows.reduce((s,x)=>s+x.product.price*x.qty,0);
  $("cartCount").textContent = Object.values(cart).reduce((a,b)=>a+b,0).toLocaleString("fa-IR");
  $("cartItems").innerHTML = rows.length ? rows.map(({product:p,qty})=>`
    <div class="cart-row"><div><h4>${p.name}</h4><small>${money(p.price*qty)}</small></div>
    <div class="qty-control"><button data-minus="${p.id}" aria-label="کم کردن">−</button><b>${qty.toLocaleString("fa-IR")}</b><button data-plus="${p.id}" aria-label="زیاد کردن">+</button></div></div>`).join("") : "<p>سبد خریدت هنوز خالیه.</p>";
  $("cartSubtotal").textContent = money(subtotal);
  $("cartTotal").textContent = money(subtotal ? subtotal+SHIPPING_FEE : 0);
}
function showPanel(id){$("overlay").classList.remove("hidden");$(id).classList.remove("hidden")}
function closePanels(){$("overlay").classList.add("hidden");document.querySelectorAll(".drawer,.modal").forEach(el=>el.classList.add("hidden"))}

document.addEventListener("click", e=>{
  const add=e.target.closest("[data-add]"); if(add){const id=Number(add.dataset.add);cart[id]=(cart[id]||0)+1;renderCart();add.textContent="اضافه شد ✓";setTimeout(()=>add.textContent="افزودن +",900);}
  const plus=e.target.closest("[data-plus]");if(plus){const id=Number(plus.dataset.plus);cart[id]=(cart[id]||0)+1;renderCart();}
  const minus=e.target.closest("[data-minus]");if(minus){const id=Number(minus.dataset.minus);cart[id]-=1;if(cart[id]<=0)delete cart[id];renderCart();}
  const category=e.target.closest("[data-category]");if(category){selectedCategory=category.dataset.category;document.querySelectorAll(".category-chip").forEach(b=>b.classList.toggle("active",b===category));renderProducts();}
  if(e.target.closest("[data-close]"))closePanels();
});
$("cartOpen").addEventListener("click",()=>{renderCart();showPanel("cartDrawer")});
$("accountOpen").addEventListener("click",()=>showPanel("accountModal"));
$("overlay").addEventListener("click",closePanels);
$("searchToggle").addEventListener("click",()=>{$("searchBox").scrollIntoView({behavior:"smooth",block:"center"});$("searchInput").focus()});
$("searchInput").addEventListener("input",renderProducts);
$("checkoutBtn").addEventListener("click",()=>{if(!cartDetails().length){alert("سبد خرید خالی است.");return;}closePanels();showPanel("checkoutModal")});
$("loginForm").addEventListener("submit",e=>{e.preventDefault();alert("این بخش نمایشی است. برای ورود واقعی باید بک‌اند متصل شود.");});
$("demoOrder").addEventListener("click",()=>{$("orderNotice").textContent=`جمع کالاها: ${money(cartDetails().reduce((s,x)=>s+x.product.price*x.qty,0))} | ارسال: ${money(SHIPPING_FEE)}. ثبت سفارش واقعی در این نسخه فعال نیست.`});
renderProducts();renderCart();
