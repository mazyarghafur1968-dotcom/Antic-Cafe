const A={
ku:{sub:"بەشی خاوەن",menu:"گەڕانەوە بۆ مینیو",logout:"دەرچوون",owner:"تەنها بۆ خاوەن",loginTitle:"چوونەژوورەوە",loginText:"لەوێوە دەتوانیت هەموو مینیو و زانیارییەکان بەڕێوە ببەیت.",email:"ئیمەیڵ",password:"وشەی نهێنی",login:"چوونەژوورەوە",demo:"تاقیکردنەوە: owner@cafe.com / 123456",ey:"کۆنترۆڵ",dashboard:"داشبۆرد",dashText:"هەموو شتێک لە یەک شوێنەوە بەڕێوە ببە.",add:"+ زیادکردنی خواردن",totalItems:"کۆی خواردنەکان",categories:"بەشەکان",status:"دۆخ",itemsTitle:"مینیو",qrTitle:"QR Code",qrText:"ئەم QR ـە چاپ بکە و لەسەر مێزەکان دابنێ.",print:"چاپکردن",settings:"ڕێکخستنەکانی کافتریا",cafeName:"ناوی کافتریا",tagKu:"دەستەواژە بە کوردی",tagAr:"دەستەواژە بە عەرەبی",tagEn:"دەستەواژە بە ئینگلیزی",phone:"ژمارەی مۆبایل",location:"شوێن / لینکی نەخشە",save:"پاشەکەوتکردن",finance:"قازانج و زیانی مانگانە",month:"مانگ",revenue:"داهات",expense:"خەرجی",profit:"قازانج / زیان",amountIn:"بڕی داهات",amountOut:"بڕی خەرجی",addIn:"+ زیادکردنی داهات",addOut:"+ زیادکردنی خەرجی",editor:"زیادکردن / دەستکاریکردنی خواردن",nameKu:"ناو بە کوردی",nameAr:"ناو بە عەرەبی",nameEn:"ناو بە ئینگلیزی",price:"نرخ",category:"بەش",image:"لینکی وێنە",descKu:"وەسف بە کوردی",descAr:"وەسف بە عەرەبی",descEn:"وەسف بە ئینگلیزی",saveItem:"پاشەکەوتکردنی خواردن",edit:"دەستکاری",del:"سڕینەوە",confirm:"دڵنیایت؟",wrong:"ئیمەیڵ یان وشەی نهێنی هەڵەیە.",noTx:"هیچ مامەڵەیەک نییە"},
ar:{sub:"لوحة المالك",menu:"العودة للقائمة",logout:"تسجيل الخروج",owner:"للمالك فقط",loginTitle:"تسجيل الدخول",loginText:"من هنا يمكنك إدارة القائمة والمعلومات بالكامل.",email:"البريد الإلكتروني",password:"كلمة المرور",login:"دخول",demo:"تجريبي: owner@cafe.com / 123456",ey:"لوحة التحكم",dashboard:"لوحة التحكم",dashText:"إدارة كل شيء من مكان واحد.",add:"+ إضافة صنف",totalItems:"إجمالي الأصناف",categories:"الأقسام",status:"الحالة",itemsTitle:"القائمة",qrTitle:"رمز QR",qrText:"اطبع الرمز وضعه على الطاولات.",print:"طباعة",settings:"إعدادات المقهى",cafeName:"اسم المقهى",tagKu:"الوصف بالكردية",tagAr:"الوصف بالعربية",tagEn:"الوصف بالإنجليزية",phone:"رقم الهاتف",location:"الموقع / رابط الخريطة",save:"حفظ",finance:"الربح والخسارة الشهرية",month:"الشهر",revenue:"الإيرادات",expense:"المصروفات",profit:"الربح / الخسارة",amountIn:"قيمة الإيراد",amountOut:"قيمة المصروف",addIn:"+ إضافة إيراد",addOut:"+ إضافة مصروف",editor:"إضافة / تعديل صنف",nameKu:"الاسم بالكردية",nameAr:"الاسم بالعربية",nameEn:"الاسم بالإنجليزية",price:"السعر",category:"القسم",image:"رابط الصورة",descKu:"الوصف بالكردية",descAr:"الوصف بالعربية",descEn:"الوصف بالإنجليزية",saveItem:"حفظ الصنف",edit:"تعديل",del:"حذف",confirm:"هل أنت متأكد؟",wrong:"البريد أو كلمة المرور غير صحيحة.",noTx:"لا توجد معاملات"},
en:{sub:"Owner Area",menu:"Back to Menu",logout:"Log out",owner:"OWNER ONLY",loginTitle:"Owner Login",loginText:"Manage the entire menu and café information here.",email:"Email",password:"Password",login:"Login",demo:"Demo: owner@cafe.com / 123456",ey:"CONTROL CENTER",dashboard:"Dashboard",dashText:"Manage everything from one place.",add:"+ Add Item",totalItems:"Total Items",categories:"Categories",status:"Status",itemsTitle:"Menu",qrTitle:"QR Code",qrText:"Print this code and place it on tables.",print:"Print",settings:"Café Settings",cafeName:"Café name",tagKu:"Tagline in Kurdish",tagAr:"Tagline in Arabic",tagEn:"Tagline in English",phone:"Phone number",location:"Location / map link",save:"Save",finance:"Monthly Profit & Loss",month:"Month",revenue:"Revenue",expense:"Expenses",profit:"Profit / Loss",amountIn:"Revenue amount",amountOut:"Expense amount",addIn:"+ Add Revenue",addOut:"+ Add Expense",editor:"Add / Edit Item",nameKu:"Name in Kurdish",nameAr:"Name in Arabic",nameEn:"Name in English",price:"Price",category:"Category",image:"Image URL",descKu:"Description in Kurdish",descAr:"Description in Arabic",descEn:"Description in English",saveItem:"Save Item",edit:"Edit",del:"Delete",confirm:"Are you sure?",wrong:"Incorrect email or password.",noTx:"No transactions"}
};
let lang=loadData("cafeLang","ku"),settings=loadData("cafeSettings",DEFAULT_SETTINGS),items=loadData("cafeItems",DEFAULT_ITEMS),finance=loadData("cafeFinance",[]),editing=null;
const $=id=>document.getElementById(id),tr=()=>A[lang];

function apply(){
 document.documentElement.lang=lang; document.documentElement.dir=lang==="en"?"ltr":"rtl";
 document.querySelectorAll("[data-a]").forEach(e=>e.textContent=tr()[e.dataset.a]??"");
 document.querySelectorAll(".lang").forEach(b=>b.classList.toggle("active",b.dataset.lang===lang));
 $("adminBrand").textContent=settings.name; render(); loadSettings(); financeRender();
}
document.querySelectorAll(".lang").forEach(b=>b.onclick=()=>{lang=b.dataset.lang;saveData("cafeLang",lang);apply();});

function login(){
 if($("email").value.trim()==="owner@cafe.com"&&$("password").value==="123456"){sessionStorage.owner="1";show();}
 else $("err").textContent=tr().wrong;
}
function show(){$("login").hidden=true;$("dash").hidden=false;apply();makeQR();}

function render(){
 $("totalItems").textContent=items.length;
 $("totalCats").textContent=new Set(items.map(x=>x.cat)).size;
 $("list").innerHTML=items.map((x,i)=>`
  <div class="admin-row">
   <img src="${x.image}" onerror="this.src='https://placehold.co/200?text=Food'" alt="">
   <div class="grow"><b>${escapeHtml(x.name[lang]||x.name.en)}</b><small>${Number(x.price).toFixed(0)} د.ع · ${escapeHtml(x.cat)}</small></div>
   <button class="btn" onclick="editItem(${i})">${tr().edit}</button>
   <button class="btn red" onclick="delItem(${i})">${tr().del}</button>
  </div>`).join("");
}
function openModal(){$("modal").classList.remove("hidden");}
function editItem(i){
 editing=i;const x=items[i];
 $("nameKu").value=x.name.ku||"";$("nameAr").value=x.name.ar||"";$("nameEn").value=x.name.en||"";$("price").value=x.price;$("category").value=x.cat;$("image").value=x.image||"";
 $("descKu").value=x.desc.ku||"";$("descAr").value=x.desc.ar||"";$("descEn").value=x.desc.en||"";
 $("ingKu").value=(x.ingredients?.ku||[]).join(", ");$("ingAr").value=(x.ingredients?.ar||[]).join(", ");$("ingEn").value=(x.ingredients?.en||[]).join(", ");
 openModal();
}
function newItem(){
 editing=null;
 ["nameKu","nameAr","nameEn","price","image","descKu","descAr","descEn","ingKu","ingAr","ingEn"].forEach(id=>$(id).value="");
 $("category").value="coffee";openModal();
}
function saveItem(){
 const x={id:editing===null?Date.now():items[editing].id,cat:$("category").value,price:Number($("price").value)||0,
 name:{ku:$("nameKu").value,ar:$("nameAr").value,en:$("nameEn").value},
 desc:{ku:$("descKu").value,ar:$("descAr").value,en:$("descEn").value},
 ingredients:{ku:splitIng("ingKu"),ar:splitIng("ingAr"),en:splitIng("ingEn")},
 image:$("image").value||"https://placehold.co/1000x700?text=Food"};
 if(editing===null)items.push(x);else items[editing]=x;
 saveData("cafeItems",items);$("modal").classList.add("hidden");render();makeQR();
}
function splitIng(id){return $(id).value.split(",").map(s=>s.trim()).filter(Boolean);}
function delItem(i){if(confirm(tr().confirm)){items.splice(i,1);saveData("cafeItems",items);render();makeQR();}}
function loadSettings(){$("sName").value=settings.name;$("tagKu").value=settings.tagline.ku;$("tagAr").value=settings.tagline.ar;$("tagEn").value=settings.tagline.en;$("sPhone").value=settings.phone;$("sLoc").value=settings.location;}
function saveSettings(){
 settings={name:$("sName").value||"Luna Café",tagline:{ku:$("tagKu").value,ar:$("tagAr").value,en:$("tagEn").value},phone:$("sPhone").value,location:$("sLoc").value};
 saveData("cafeSettings",settings);apply();makeQR();
}
function makeQR(){
 if(!window.QRCode||!$("qrcode"))return;
 $("qrcode").innerHTML="";
 new QRCode($("qrcode"),{text:new URL("index.html",location.href).href,width:180,height:180});
}
function financeRender(){
 const m=$("month").value||new Date().toISOString().slice(0,7);$("month").value=m;
 const r=finance.filter(x=>x.month===m&&x.type==="in").reduce((a,x)=>a+Number(x.amount),0);
 const e=finance.filter(x=>x.month===m&&x.type==="out").reduce((a,x)=>a+Number(x.amount),0);
 $("revenue").textContent=r.toFixed(2)+" د.ع";$("expense").textContent=e.toFixed(2)+" د.ع";$("profit").textContent=(r-e<0?"-":"")+Math.abs(r-e).toFixed(2)+" د.ع";
 const rows=finance.filter(x=>x.month===m).slice().reverse();
$("txs").innerHTML=rows.length
?rows.map(x=>`
<div class="tx">
<span>${escapeHtml(x.name)}</span>
<b>${x.type==="in"?"+":"-"}${Number(x.amount).toLocaleString("en-US")} د.ع</b>
</div>
`).join("")
:`<div class="muted">${tr().noTx}</div>`;
}
function addFinance(type,input){
 const n=Number($(input).value);if(n<=0)return;
 finance.push({month:$("month").value,type,name:tr()[type==="in"?"revenue":"expense"],amount:n});
 saveData("cafeFinance",finance);$(input).value="";financeRender();
}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]));}

$("loginBtn").onclick=login;$("logout").onclick=()=>{sessionStorage.removeItem("owner");location.reload();};
$("newItem").onclick=newItem;$("saveItem").onclick=saveItem;$("close").onclick=()=>$("modal").classList.add("hidden");
$("saveSettings").onclick=saveSettings;$("print").onclick=()=>window.print();$("month").onchange=financeRender;
$("addIn").onclick=()=>addFinance("in","amountIn");$("addOut").onclick=()=>addFinance("out","amountOut");
apply();if(sessionStorage.owner==="1")show();
