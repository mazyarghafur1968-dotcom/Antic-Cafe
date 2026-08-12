const T={
ku:{
heroEy:"بەخێربێیت",
scroll:"بۆ بینینی مینیو",
menuEy:"مینیوی ئێمە",
menuTitle:"خواردن و خواردنەوە",
ingredients:"پێکهاتەکان",
search:"گەڕان لە مینیو...",
add:"زیادکردن",
cart:"سەبەتە",
emptyCart:"سەبەتەکە بەتاڵە",
total:"کۆی گشتی",
order:"داواکردن",
orderMsg:"داواکاریی خواردن",
close:"داخستن",
contactEy:"پەیوەندی",
ownerArea:"بەشی خاوەن",
phone:"ژمارەی مۆبایل",
location:"شوێن",
all:"هەموو",
count:"خواردن",
cats:{
coffee:"قاوە",
food:"خواردن",
drinks:"خواردنەوە",
desserts:"شیرینی",
shisha:"نێرگەلە"
}
},

ar:{
heroEy:"أهلاً بك",
scroll:"مرر لرؤية القائمة",
menuEy:"قائمتنا",
menuTitle:"الطعام والمشروبات",
ingredients:"المكونات",
search:"ابحث في القائمة...",
add:"أضف",
cart:"السلة",
emptyCart:"السلة فارغة",
total:"المجموع",
order:"اطلب الآن",
orderMsg:"طلب الطعام",
close:"إغلاق",
contactEy:"تواصل معنا",
ownerArea:"منطقة المالك",
phone:"رقم الهاتف",
location:"الموقع",
all:"الكل",
count:"أصناف",
cats:{
coffee:"قهوة",
food:"طعام",
drinks:"مشروبات",
desserts:"حلويات",
shisha:"شيشة"
}
},

en:{
heroEy:"WELCOME",
scroll:"SCROLL TO EXPLORE",
menuEy:"OUR MENU",
menuTitle:"Food & Drinks",
ingredients:"Ingredients",
search:"Search the menu...",
add:"Add",
cart:"Cart",
emptyCart:"Your cart is empty",
total:"Total",
order:"Place order",
orderMsg:"Food order",
close:"Close",
contactEy:"CONTACT",
ownerArea:"Owner Area",
phone:"Phone",
location:"Location",
all:"All",
count:"items",
cats:{
coffee:"Coffee",
food:"Food",
drinks:"Drinks",
desserts:"Desserts",
shisha:"Shisha"
}
}
};

let lang=loadData("cafeLang","ku");
let settings=loadData("cafeSettings",DEFAULT_SETTINGS);
let items=loadData("cafeItems",DEFAULT_ITEMS);
let active="all";
let cart=[];

const $=id=>document.getElementById(id);
const tx=o=>o?.[lang]??o?.en??o?.ku??"";

function apply(){
const t=T[lang];

document.documentElement.lang=lang;
document.documentElement.dir=lang==="en"?"ltr":"rtl";

document.querySelectorAll("[data-t]").forEach(e=>{
e.textContent=t[e.dataset.t]??"";
});

$("brandName").textContent=settings.name;
$("heroName").textContent=settings.name;
$("contactName").textContent=settings.name;

$("brandSub").textContent=tx(settings.tagline);
$("heroTag").textContent=tx(settings.tagline);
$("splashName").textContent=settings.name;
$("splashTag").textContent=tx(settings.tagline);

$("search").placeholder=t.search;

document.querySelectorAll(".lang").forEach(b=>{
b.classList.toggle("active",b.dataset.lang===lang);
});

$("phone").textContent="📞 "+t.phone+" · "+settings.phone;
$("phone").href="tel:"+settings.phone.replace(/\s/g,"");

$("location").textContent="📍 "+t.location;
$("location").href=settings.location||"#";

renderCats();
renderMenu();
renderCart();
}

function renderCats(){
const t=T[lang];

const cats=["all",...new Set(items.map(x=>x.cat))];

$("categories").innerHTML=cats.map(c=>`
<button class="cat ${c===active?"active":""}" data-cat="${c}">
${c==="all"?t.all:(t.cats[c]||c)}
</button>
`).join("");

document.querySelectorAll(".cat").forEach(b=>{
b.onclick=()=>{
active=b.dataset.cat;
renderCats();
renderMenu();
};
});
}

function renderMenu(){
const q=$("search").value.trim().toLowerCase();

const arr=items.filter(x=>{
const ingredients=(x.ingredients?.[lang]||[]).join(" ");

return (active==="all"||x.cat===active) &&
(tx(x.name)+" "+tx(x.desc)+" "+ingredients)
.toLowerCase()
.includes(q);
});

$("menu").innerHTML=arr.length
?arr.map((x,i)=>{

const ing=(x.ingredients?.[lang]||[])
.map(v=>`<span>${escapeHtml(v)}</span>`)
.join("");

return `
<article class="food"
style="animation-delay:${i*70}ms"
onclick="showFood(${x.id})">

<div class="food-img">

<img
src="${escapeAttr(x.image)}"
alt="${escapeAttr(tx(x.name))}"
onerror="this.src='https://placehold.co/1000x700?text=Food'">

<div class="food-badge">
${escapeHtml(T[lang].cats[x.cat]||x.cat)}
</div>

</div>

<div class="food-body">

<h3>${escapeHtml(tx(x.name))}</h3>

<p>${escapeHtml(tx(x.desc))}</p>

<div class="ingredients">
<small>${T[lang].ingredients}</small>
<div>${ing}</div>
</div>

<div class="food-bottom">

<span class="price">
${Number(x.price).toFixed(2)} د.ع
</span>

<button
class="btn add-btn"
onclick="event.stopPropagation();addToCart(${x.id})">
${T[lang].add}
</button>

</div>
</div>
</article>
`;

}).join("")
:`<div class="panel">
<p class="muted">${T[lang].emptyCart}</p>
</div>`;
}

function addToCart(id){
const x=items.find(v=>v.id===id);

if(!x)return;

const old=cart.find(v=>v.id===id);

if(old){
old.qty++;
}else{
cart.push({id,qty:1});
}

renderCart();
}

function changeQty(id,d){
const x=cart.find(v=>v.id===id);

if(!x)return;

x.qty+=d;

if(x.qty<=0){
cart=cart.filter(v=>v.id!==id);
}

renderCart();
}

function renderCart(){
const t=T[lang];

const total=cart.reduce(
(s,c)=>s+Number(items.find(x=>x.id===c.id)?.price||0)*c.qty,
0
);

$("cartCount").textContent=
cart.reduce((s,c)=>s+c.qty,0);

$("cartItems").innerHTML=cart.length
?cart.map(c=>{

const x=items.find(v=>v.id===c.id);

return `
<div class="cart-row">

<div>
<strong>${escapeHtml(tx(x.name))}</strong>
<small>
${Number(x.price).toLocaleString("en-US")} د.ع × ${c.qty}
</small>
</div>

<div class="qty">

<button onclick="changeQty(${x.id},-1)">
−
</button>

<b>${c.qty}</b>

<button onclick="changeQty(${x.id},1)">
+
</button>

</div>

</div>
`;

}).join("")
:`<p class="empty-cart muted">${t.emptyCart}</p>`;

$("cartTotal").textContent=`${total.toLocaleString("en-US")} د.ع`;

$("orderBtn").disabled=!cart.length;
}

function openCart(){
$("cartPanel").classList.remove("hidden");
renderCart();
}

function closeCart(){
$("cartPanel").classList.add("hidden");
}

function placeOrder(){

  if(!cart.length)return;

  const total=cart.reduce(
    (s,c)=>s+Number(items.find(x=>x.id===c.id)?.price||0)*c.qty,
    0
  );

  const lines=cart.map(c=>{

    const x=items.find(v=>v.id===c.id);

    return `• ${tx(x.name)} × ${c.qty} = ${(Number(x.price)*c.qty).toLocaleString("en-US")} د.ع`;

  }).join("\n");

  const msg=
    `${T[lang].orderMsg}\n${lines}\n\n${T[lang].total}: ${total.toLocaleString("en-US")} د.ع`;

  const phone=settings.phone.replace(/\D/g,"");

  if(!phone){
    alert("Please add a valid phone number in Owner Area.");
    return;
  }

  window.open(
    `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
    "_blank"
  );
}

function showFood(id){

const x=items.find(v=>v.id===id);

if(!x)return;

const ing=(x.ingredients?.[lang]||[])
.map(v=>`<li>${escapeHtml(v)}</li>`)
.join("");

$("foodModal").classList.remove("hidden");

$("foodModalContent").innerHTML=`

<img
class="modal-food-img"
src="${escapeAttr(x.image)}"
onerror="this.src='https://placehold.co/1000x700?text=Food'"
alt="">

<span class="eyebrow">
${escapeHtml(T[lang].cats[x.cat]||x.cat)}
</span>

<h2>${escapeHtml(tx(x.name))}</h2>

<p>${escapeHtml(tx(x.desc))}</p>

<h4>${T[lang].ingredients}</h4>

<ul class="ingredient-list">
${ing}
</ul>

<strong class="modal-price">
$${Number(x.price).toFixed(2)}
</strong>
`;
}

function closeFood(){
$("foodModal").classList.add("hidden");
}

function escapeHtml(v){
return String(v??"").replace(
/[&<>"']/g,
m=>({
"&":"&amp;",
"<":"&lt;",
">":"&gt;",
'"':"&quot;",
"'":"&#039;"
}[m])
);
}

function escapeAttr(v){
return escapeHtml(v);
}

document.querySelectorAll(".lang").forEach(b=>{
b.onclick=()=>{
lang=b.dataset.lang;
saveData("cafeLang",lang);
active="all";
apply();
};
});

$("search").oninput=renderMenu;

$("cartBtn").onclick=openCart;
$("cartClose").onclick=closeCart;
$("orderBtn").onclick=placeOrder;
$("foodClose").onclick=closeFood;

$("foodModal").addEventListener("click",e=>{
if(e.target.id==="foodModal"){
closeFood();
}
});

apply();

setTimeout(()=>{
$("splash").classList.add("done");
},2300);