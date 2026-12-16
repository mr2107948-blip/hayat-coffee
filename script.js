const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const products=[
{id:1,n:'إسبريسو',cat:'قهوة كلاسيك',desc:'شوت قهوة مركز بطبقة كريما غنية.',price:55,img:'espresso.jpg',tag:'كلاسيك'},
{id:2,n:'دبل إسبريسو',cat:'قهوة كلاسيك',desc:'جرعة مضاعفة لمحبي الطعم القوي.',price:70,img:'espresso.jpg'},
{id:3,n:'أمريكانو',cat:'قهوة كلاسيك',desc:'إسبريسو مع الماء الساخن بطعم متوازن.',price:60,img:'coffee-2.jpg'},
{id:4,n:'لونج بلاك',cat:'قهوة كلاسيك',desc:'قهوة سوداء بطبقة كريما واضحة.',price:65,img:'coffee-2.jpg'},
{id:5,n:'قهوة تركي',cat:'قهوة شرقي',desc:'قهوة تركية برائحة البن المحمص.',price:40,img:'coffee-1.jpg',tag:'شرقي'},
{id:6,n:'قهوة تركي دبل',cat:'قهوة شرقي',desc:'فنجان تركي بحجم أكبر.',price:50,img:'coffee-1.jpg'},
{id:7,n:'قهوة فرنساوي',cat:'قهوة شرقي',desc:'قهوة ناعمة بالحليب.',price:50,img:'latte.jpg'},
{id:8,n:'قهوة بندق',cat:'قهوة شرقي',desc:'قهوة بنكهة البندق الدافئة.',price:55,img:'coffee-3.jpg'},
{id:9,n:'كابتشينو',cat:'إسبريسو بالحليب',desc:'إسبريسو وحليب مبخر ورغوة مخملية.',price:65,img:'latte.jpg',tag:'الأكثر طلباً'},
{id:10,n:'لاتيه',cat:'إسبريسو بالحليب',desc:'مزيج ناعم من الإسبريسو والحليب.',price:70,img:'latte.jpg'},
{id:11,n:'فلات وايت',cat:'إسبريسو بالحليب',desc:'قهوة غنية بطبقة حليب دقيقة.',price:75,img:'latte.jpg'},
{id:12,n:'ماكياتو',cat:'إسبريسو بالحليب',desc:'إسبريسو مع لمسة رغوة حليب.',price:60,img:'espresso.jpg'},
{id:13,n:'موكا',cat:'مشروبات مميزة',desc:'قهوة وشوكولاتة وحليب بطعم غني.',price:80,img:'mocha.jpg',tag:'مميز'},
{id:14,n:'وايت موكا',cat:'مشروبات مميزة',desc:'شوكولاتة بيضاء مع الإسبريسو والحليب.',price:85,img:'mocha.jpg'},
{id:15,n:'كراميل ماكياتو',cat:'مشروبات مميزة',desc:'حليب وإسبريسو ولمسة كراميل.',price:85,img:'latte.jpg'},
{id:16,n:'سبانيش لاتيه',cat:'مشروبات مميزة',desc:'لاتيه كريمي بلمسة حليب مكثف.',price:85,img:'latte.jpg'},
{id:17,n:'آيس أمريكانو',cat:'قهوة باردة',desc:'إسبريسو وماء بارد وثلج.',price:65,img:'iced.jpg'},
{id:18,n:'آيس لاتيه',cat:'قهوة باردة',desc:'حليب بارد وإسبريسو وثلج.',price:75,img:'iced.jpg',tag:'منعش'},
{id:19,n:'آيس موكا',cat:'قهوة باردة',desc:'موكا باردة بالشوكولاتة والثلج.',price:85,img:'mocha.jpg'},
{id:20,n:'آيس وايت موكا',cat:'قهوة باردة',desc:'وايت موكا باردة بطعم كريمي.',price:90,img:'iced.jpg'},
{id:21,n:'فرابتشينو كراميل',cat:'فرابيه ومثلج',desc:'مشروب قهوة مثلج مخفوق بالكراميل.',price:95,img:'iced.jpg',tag:'بارد'},
{id:22,n:'فرابتشينو موكا',cat:'فرابيه ومثلج',desc:'قهوة مثلجة مخفوقة بالشوكولاتة.',price:95,img:'mocha.jpg'},
{id:23,n:'فرابيه فانيليا',cat:'فرابيه ومثلج',desc:'مشروب مثلج بنكهة الفانيليا.',price:90,img:'iced.jpg'},
{id:24,n:'كولد برو',cat:'قهوة مختصة',desc:'قهوة مستخلصة على البارد بنكهة ناعمة.',price:90,img:'iced.jpg'},
{id:25,n:'V60',cat:'قهوة مختصة',desc:'قهوة مقطرة تُحضّر حسب الطلب.',price:100,img:'coffee-3.jpg'},
{id:26,n:'كيمكس',cat:'قهوة مختصة',desc:'قهوة مقطرة بقوام نظيف ونكهة واضحة.',price:105,img:'coffee-3.jpg'},
{id:27,n:'قهوة اليوم',cat:'قهوة مختصة',desc:'اختيار الباريستا من البن اليومي.',price:70,img:'coffee-2.jpg'},
{id:28,n:'هوت شوكليت',cat:'مشروبات بدون قهوة',desc:'شوكولاتة ساخنة غنية وكريمية.',price:70,img:'mocha.jpg'},
{id:29,n:'ماتشا لاتيه',cat:'مشروبات بدون قهوة',desc:'ماتشا بالحليب بقوام ناعم.',price:85,img:'latte.jpg'},
{id:30,n:'شاي تشاي لاتيه',cat:'مشروبات بدون قهوة',desc:'شاي متبّل بالحليب الدافئ.',price:75,img:'coffee-4.jpg'},
{id:31,n:'عصير برتقال فريش',cat:'عصائر طبيعية',desc:'برتقال طازج معصور حسب الطلب.',price:45,img:'orange-juice.jpg'},
{id:32,n:'عصير مانجو',cat:'عصائر طبيعية',desc:'مانجو طبيعية بقوام غني.',price:55,img:'mango-juice.jpg'},
{id:33,n:'عصير فراولة',cat:'عصائر طبيعية',desc:'فراولة طازجة بطعم منعش.',price:50,img:'strawberry-juice.jpg'},
{id:34,n:'عصير جوافة',cat:'عصائر طبيعية',desc:'جوافة طازجة بقوام ناعم.',price:50,img:'guava-juice.jpg'},
{id:35,n:'عصير موز باللبن',cat:'عصائر طبيعية',desc:'موز طازج مخفوق باللبن.',price:50,img:'banana-milk.jpg'},
{id:36,n:'عصير بطيخ',cat:'عصائر طبيعية',desc:'بطيخ بارد ومنعش.',price:45,img:'watermelon-juice.jpg'},
{id:37,n:'عصير ليمون نعناع',cat:'عصائر طبيعية',desc:'ليمون طازج مع النعناع.',price:45,img:'lemon-mint.jpg'},
{id:38,n:'عصير كيوي',cat:'عصائر طبيعية',desc:'كيوي طازج بطعم حمضي منعش.',price:60,img:'kiwi-juice.jpg'},
{id:39,n:'عصير أناناس',cat:'عصائر طبيعية',desc:'أناناس طبيعي بطعم استوائي.',price:60,img:'pineapple-juice.jpg'},
{id:40,n:'عصير رمان',cat:'عصائر طبيعية',desc:'رمان طازج بلونه وطعمه المميز.',price:60,img:'pomegranate-juice.jpg'},
{id:41,n:'سموزي مانجو وفراولة',cat:'سموزي',desc:'طبقات مانجو وفراولة ممزوجة بقوام مثلج.',price:75,img:'mango-strawberry-smoothie.jpg',video:'https://www.youtube-nocookie.com/embed/uguibLEdeCU',videoTitle:'Mango Strawberry Smoothie'},
{id:42,n:'سموزي فراولة وبرتقال',cat:'سموزي',desc:'فراولة مع عصير البرتقال والزبادي.',price:70,img:'strawberry-orange-smoothie.jpg',video:'https://www.youtube-nocookie.com/embed/IUQfvsFZliM',videoTitle:'Strawberry & Orange Smoothie'},
{id:43,n:'سموزي مانجو',cat:'سموزي',desc:'مانجو مثلجة بقوام كثيف.',price:70,img:'mango-smoothie.jpg'},
{id:44,n:'سموزي فراولة',cat:'سموزي',desc:'فراولة مثلجة بقوام ناعم.',price:70,img:'strawberry-smoothie.jpg'},
{id:45,n:'سموزي موز وعسل',cat:'سموزي',desc:'موز مع العسل والزبادي.',price:65,img:'banana-honey-smoothie.jpg'},
{id:46,n:'سموزي توت مشكل',cat:'سموزي',desc:'توت مشكل ممزوج مع الزبادي.',price:80,img:'mixed-berry-smoothie.jpg'},
{id:47,n:'سموزي أناناس وجوز هند',cat:'سموزي',desc:'مزيج استوائي من الأناناس وجوز الهند.',price:80,img:'pineapple-coconut-smoothie.jpg'},
{id:48,n:'سموزي خوخ',cat:'سموزي',desc:'خوخ طازج بقوام بارد وكريمي.',price:75,img:'peach-smoothie.jpg'},
{id:49,n:'ميلك شيك فانيليا',cat:'ميلك شيك',desc:'آيس كريم فانيليا مخفوق بالحليب.',price:70,img:'vanilla-milkshake.jpg',video:'https://www.youtube-nocookie.com/embed/5_DTtGT23iU',videoTitle:'Vanilla, Chocolate & Strawberry Milkshakes'},
{id:50,n:'ميلك شيك شوكولاتة',cat:'ميلك شيك',desc:'شوكولاتة غنية مع الآيس كريم والحليب.',price:75,img:'chocolate-milkshake.jpg',video:'https://www.youtube-nocookie.com/embed/5_DTtGT23iU',videoTitle:'Vanilla, Chocolate & Strawberry Milkshakes'},
{id:51,n:'ميلك شيك فراولة',cat:'ميلك شيك',desc:'فراولة مع آيس كريم الفانيليا.',price:75,img:'strawberry-milkshake.jpg',video:'https://www.youtube-nocookie.com/embed/5_DTtGT23iU',videoTitle:'Vanilla, Chocolate & Strawberry Milkshakes'},
{id:52,n:'ميلك شيك أوريو',cat:'ميلك شيك',desc:'أوريو مع الحليب والآيس كريم.',price:80,img:'oreo-milkshake.jpg',video:'https://www.youtube-nocookie.com/embed/DWG--xG0i-A',videoTitle:'5 Easy Milkshake Recipes'},
{id:53,n:'ميلك شيك كراميل',cat:'ميلك شيك',desc:'كراميل ناعم مع آيس كريم الفانيليا.',price:80,img:'caramel-milkshake.jpg',video:'https://www.youtube-nocookie.com/embed/DWG--xG0i-A',videoTitle:'5 Easy Milkshake Recipes'},
{id:54,n:'ميلك شيك موز',cat:'ميلك شيك',desc:'موز طازج مع الحليب والآيس كريم.',price:75,img:'banana-milkshake.jpg'}
];
const categories=['الكل',...new Set(products.map(p=>p.cat))];let activeCat='الكل',cart=[],selected=null,chosenSize='وسط',chosenSugar='عادي',chosenExtras=[];
const money=n=>`${n} جنيه`,total=()=>cart.reduce((s,x)=>s+x.price*x.qty,0),count=()=>cart.reduce((s,x)=>s+x.qty,0);
function renderFilters(){$('#filters').innerHTML=categories.map(c=>`<button class="filter ${c===activeCat?'active':''}" data-cat="${c}">${c}</button>`).join('');$$('.filter').forEach(b=>b.onclick=()=>{activeCat=b.dataset.cat;renderFilters();renderProducts()})}
function renderProducts(){let q=$('#searchInput').value.trim();let list=products.filter(p=>(activeCat==='الكل'||p.cat===activeCat)&&(!q||(p.n+p.desc+p.cat).includes(q)));$('#productGrid').innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-image"><img loading="lazy" src="assets/${p.img}" alt="${p.n}">${p.tag?`<span class="product-tag">${p.tag}</span>`:''}</div><div class="product-body"><div class="product-top"><h3>${p.n}</h3><span class="price">من ${money(p.price)}</span></div><p>${p.desc}</p><button class="order-btn" data-order="${p.id}">اختار واطلب +</button></div></article>`).join(''):'<p class="empty-cart">مفيش نتائج.. جرّب اسم تاني.</p>';$$('[data-order]').forEach(b=>b.onclick=()=>openProduct(+b.dataset.order))}
function openProduct(id){selected=products.find(p=>p.id===id);chosenSize='وسط';chosenSugar='عادي';chosenExtras=[];$('#modalPhoto').style.backgroundImage=`url("assets/${selected.img}")`;$('#modalName').textContent=selected.n;$('#modalDesc').textContent=selected.desc;$('#prepVideo').innerHTML=selected.video?`<div class="prep-video-head"><b>فيديو التحضير</b><span>${selected.videoTitle||'طريقة التحضير'}</span></div><div class="prep-video-frame"><iframe src="${selected.video}?rel=0" title="${selected.n} - ${selected.videoTitle||'فيديو التحضير'}" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>`:'';$('#sizeChoices').innerHTML=[['صغير',0],['وسط',10],['كبير',20]].map(([s,d])=>`<button class="choice ${s==='وسط'?'selected':''}" data-size="${s}" data-add="${d}">${s}${d?` (+${d})`:''}</button>`).join('');$$('[data-size]').forEach(b=>b.onclick=()=>{chosenSize=b.dataset.size;$$('[data-size]').forEach(x=>x.classList.toggle('selected',x===b));updateModalPrice()});$$('#sugarChoices .choice').forEach(b=>b.onclick=()=>{chosenSugar=b.dataset.value;$$('#sugarChoices .choice').forEach(x=>x.classList.toggle('selected',x===b))});let extras=[['شوت إسبريسو',20],['نكهة فانيليا',10],['نكهة كراميل',10],['كريمة',15]];$('#extrasChoices').innerHTML=extras.map(([n,v])=>`<label><input type="checkbox" data-extra="${n}" data-price="${v}"> ${n} (+${v} جنيه)</label>`).join('');$$('[data-extra]').forEach(b=>b.onchange=()=>{chosenExtras=$$('[data-extra]:checked').map(x=>({name:x.dataset.extra,price:+x.dataset.price}));updateModalPrice()});updateModalPrice();showModal('#productModal')}
function currentPrice(){let sz=[...$$('[data-size]')].find(x=>x.dataset.size===chosenSize);return selected.price+(sz?+sz.dataset.add:10)+chosenExtras.reduce((a,x)=>a+x.price,0)}
function updateModalPrice(){$('#modalPrice').textContent=money(currentPrice())}
$('#addToCart').onclick=()=>{if(!selected)return;let key=[selected.id,chosenSize,chosenSugar,chosenExtras.map(x=>x.name).join(',')].join('|');let found=cart.find(x=>x.key===key);if(found)found.qty++;else cart.push({key,id:selected.id,name:selected.n,price:currentPrice(),qty:1,size:chosenSize,sugar:chosenSugar,extras:[...chosenExtras]});hideModal('#productModal');renderCart();toast('اتضاف للسلة بنجاح ✓')};
function renderCart(){let c=count(),t=total();$('#cartCount').textContent=c;$('#miniCount').textContent=`${c} أصناف` ;$('#miniTotal').textContent=money(t);$('#drawerTotal').textContent=money(t);$('#checkoutTotal').textContent=money(t);$('#miniItems').innerHTML=cart.length?cart.map(x=>`<div class="mini-row"><span>${x.name} × ${x.qty}</span><b>${money(x.price*x.qty)}</b></div>`).join(''):'<p class="empty-cart">لسه ما اخترتش حاجة ☕</p>';$('#drawerItems').innerHTML=cart.length?cart.map(x=>`<div class="cart-line"><div><h4>${x.name}</h4><small>${x.size} · ${x.sugar}${x.extras.length?' · '+x.extras.map(e=>e.name).join('، '):''}</small><div class="qty"><button data-dec="${x.key}">−</button><span>${x.qty}</span><button data-inc="${x.key}">+</button><button data-remove="${x.key}" title="حذف">×</button></div></div><span class="line-price">${money(x.price*x.qty)}</span></div>`).join(''):'<p class="empty-cart">سلتك لسه فاضية.. اختار مشروبك الأول.</p>';$$('[data-inc]').forEach(b=>b.onclick=()=>changeQty(b.dataset.inc,1));$$('[data-dec]').forEach(b=>b.onclick=()=>changeQty(b.dataset.dec,-1));$$('[data-remove]').forEach(b=>b.onclick=()=>{cart=cart.filter(x=>x.key!==b.dataset.remove);renderCart()})}
function changeQty(key,d){let x=cart.find(x=>x.key===key);if(x){x.qty+=d;if(x.qty<=0)cart=cart.filter(y=>y!==x);renderCart()}}
function showCart(){closeMobile();$('#overlay').classList.add('show');$('#cartDrawer').classList.add('open');document.body.classList.add('lock')}
function closeCart(){$('#overlay').classList.remove('show');$('#cartDrawer').classList.remove('open');document.body.classList.remove('lock')}
function showModal(id){$(id).classList.add('show');document.body.classList.add('lock')}
function hideModal(id){$(id).classList.remove('show');document.body.classList.remove('lock')}
function toast(msg){$('#toast').textContent=msg;$('#toast').classList.add('show');setTimeout(()=>$('#toast').classList.remove('show'),2300)}
function closeMobile(){$('#mobileMenu').classList.remove('open');$('#hamb').classList.remove('active')}
$('#openCart').onclick=showCart;$('#mobileCart').onclick=showCart;$('#overlay').onclick=closeCart;$$('[data-close]').forEach(b=>b.onclick=()=>{closeCart();hideModal('#productModal');hideModal('#checkoutModal')});$('#miniCheckout').onclick=()=>cart.length?startCheckout():toast('اختار مشروب الأول ☕');$('#checkoutBtn').onclick=()=>cart.length?startCheckout():toast('السلة فاضية');
function startCheckout(){closeCart();$('#checkoutTotal').textContent=money(total());showModal('#checkoutModal')}
    $('#checkoutForm').onsubmit=async e=>{
  e.preventDefault();
  if(!cart.length){toast('السلة فاضية');return}

  const submitButton=e.submitter || e.target.querySelector('[type="submit"]');
  const waWindow=window.open('about:blank','_blank');

  if(submitButton) submitButton.disabled=true;

  try {
    const f=new FormData(e.target);
    const orderItems=cart.map(x=>({
      product_id:x.id,
      name:x.name,
      size:x.size,
      sugar:x.sugar,
      extras:x.extras,
      unit_price:x.price,
      quantity:x.qty,
      line_total:x.price*x.qty
    }));

    const orderTotal=total();

    const response=await fetch('/api/orders',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        customer_name:String(f.get('customer')||'').trim(),
        phone:String(f.get('phone')||'').trim(),
        address:String(f.get('address')||'').trim(),
        notes:String(f.get('notes')||'').trim(),
        items:orderItems,
        total:orderTotal
      })
    });

    const result=await response.json().catch(()=>({}));
    if(!response.ok) throw new Error(result.error||'تعذر حفظ الطلب');

    const lines=cart.map(x=>`- ${x.name} (${x.size}، ${x.sugar}) × ${x.qty}: ${money(x.price*x.qty)}`).join('\n');
    const summary=`طلب جديد من حياة\nالاسم: ${f.get('customer')}\nالموبايل: ${f.get('phone')}\nالعنوان: ${f.get('address')}\n${f.get('notes')?'ملاحظات: '+f.get('notes')+'\n':''}\n${lines}\nالإجمالي: ${money(orderTotal)}`;

    const whatsappUrl='https://wa.me/201040978644?text='+encodeURIComponent(summary);

    if(waWindow) waWindow.location=whatsappUrl;
    else toast('تم حفظ الطلب. افتح واتساب لإرسال تفاصيله.');

    toast('تم حفظ الطلب بنجاح');

    e.target.reset();
    cart=[];
    renderCart();
    hideModal('#checkoutModal');

  } catch(error) {
    if(waWindow) waWindow.close();
    console.error(error);
    toast(error.message||'حصل خطأ أثناء حفظ الطلب');
  } finally {
    if(submitButton) submitButton.disabled=false;
  }
};                                 
$('#searchInput').addEventListener('input',renderProducts);
$('#hamb').onclick=()=>{$('#mobileMenu').classList.toggle('open');$('#hamb').classList.toggle('active')};$$('#mobileMenu a').forEach(a=>a.onclick=closeMobile);
function closeMobile(){$('#mobileMenu').classList.remove('open');$('#hamb').classList.remove('active')}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();hideModal('#productModal');hideModal('#checkoutModal');closeMobile()}});
renderFilters();renderProducts();renderCart();
