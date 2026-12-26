const WA_DEFAULT='923401609544';
const suitDesc='Winter Collection 2K26 — URGE Airjet Dhanak 3PC Embroidered. Heavy embroidered front & sleeves, dyed/embroidered premium trouser, heavy embroidery / digital printed pashmina shawl. Colour & stuff guaranteed.';
function suit(n,name,colors){return{id:'suit-'+n,name:'URGE Airjet Dhanak 3PC — '+name,category:'Winter Suits',subcategory:n<=6?'Embroidered 3PC Suits':'Pashmina Shawl Suits',price:4999,compare:6500,cost:2900,delivery:250,stock:20,badge:'Winter 2K26',desc:suitDesc,colors,sizes:['Unstitched'],images:[1,2,3].map(i=>`images/products/suit-${String(n).padStart(2,'0')}-${i}.jpg`),active:true}}
/* Har category: 2 subcategories, har subcategory minimum 6 products, har product minimum 3 photos.
   Market price customer ko show hota hai, supplier cost sirf admin mein, delivery charges alag. */
const CATALOG_GROUPS=[
 ['Perfumes',"Men's Perfumes",'perfume-men',3499,1800,'50ml','Long-lasting premium fragrance for men — fresh, woody and musk notes. Confirm stock on WhatsApp before dispatch.',['Woody Musk 50ml','Midnight Oud 50ml','Classic Amber 50ml','Noir Intense 50ml','Royal Musk 50ml','Fresh Citrus 50ml']],
 ['Perfumes',"Women's Perfumes",'perfume-women',3299,1700,'50ml','Elegant long-lasting fragrance for women — floral, rose and sweet notes. Confirm stock on WhatsApp before dispatch.',['Floral Bloom 50ml','Rose Satin 50ml','Crystal Musk 50ml','Sweet Opal 50ml','Pink Blossom 50ml','Soft Vanilla 50ml']],
 ['Watches',"Men's Watches",'watch-men',2999,1500,'Standard','Premium analog wrist watch with elegant dial and comfortable strap. Confirm stock on WhatsApp before dispatch.',['Heritage Leather Watch','Classic Analog Watch','Chronograph Watch','Presentation Box Watch','Vintage Dial Watch','Executive Watch']],
 ['Watches',"Women's Watches",'watch-women',2799,1400,'Standard','Elegant ladies wrist watch — gold and rose-gold styles for daily and festive wear.',['Gold Bracelet Watch','Rose Gold Watch','Crystal Dial Watch','Ladies Classic Watch','Floral Gold Watch','Minimal Gold Watch']],
 ['Cosmetics','Lips & Face','cosmetics-lips',1499,750,'Standard','Beauty essential with rich colour payoff — lipstick, gloss and face makeup options.',['Matte Liquid Lipstick','Lipstick Shade Set','Flower Lip Balm','Luxury Red Lipstick','Pink Lip Gloss','Gloss Finish Lipstick']],
 ['Cosmetics','Eyes & Palettes','cosmetics-eyes',1999,950,'Set','Eyeshadow palette and brush sets with blendable shades for daily and party looks.',['Colour Palette & Brushes','Beauty Palette Set','Festive Eyeshadow Palette','Brush & Palette Case','Smoky Palette Set','Artist Palette Kit']],
 ['Jewellery','Rings & Bangles','jewellery-rings',2499,1200,'Standard','Gold-plated festive jewellery — bangles, bracelets and ring styles. Confirm stock on WhatsApp before dispatch.',['Gold Bangles Set','Ring & Bangle Box','Emerald Bangles','Festive Bangles','Pattern Bangles Set','Intricate Gold Bangles']],
 ['Jewellery','Necklaces & Earrings','jewellery-necklace',2999,1500,'Standard','Gold-plated necklace and earring sets for weddings and festive occasions.',['Heart Necklace Set','Leaf Design Set','Golden Heart Set','Bridal Necklace Set','Intricate Necklace Set','Gift Box Jewellery Set']],
 ['Men','Kurtas','men-kurta',3499,1900,'S/M/L/XL','Premium kurta shalwar in breathable fabric — daily, Jummah and festive wear. Confirm size and stock on WhatsApp.',['Blue Kurta Shalwar','Classic Kurta Shalwar','Brown Kurta Shalwar','White Kurta Shalwar','Studio Kurta','Black Kurta']],
 ['Men','Shawls & Formal Wear','men-shawl',3999,2200,'Standard','Traditional shawl and formal eastern wear for winter and occasions. Confirm stock on WhatsApp before dispatch.',['White Shawl Kurta Set','Traditional Shawl Set','Festive Shawl Look','Black Shawl Formal','Elegant Shawl Set','Grey Wool Shawl']],
];
function groupProducts([category,subcategory,slug,price,cost,size,desc,names]){
 return names.map((name,i)=>({id:slug+'-'+(i+1),name,category,subcategory,price:price+(i%3)*200,compare:Math.round((price+(i%3)*200)*1.3/100)*100-1,cost,delivery:250,stock:20,badge:i===0?'Best Seller':'',desc,colors:['As shown'],sizes:size.split('/'),images:[1,2,3].map(v=>`images/products/${slug}-${i+1}-${v}.jpg`),active:true}));
}
const DEFAULT_PRODUCTS=[
 suit(1,'Design 01',['Purple','Teal','Green','Maroon']),suit(2,'Design 02',['Red','Blue','Black']),
 suit(3,'Design 03',['Maroon','Mustard','Teal']),suit(4,'Design 04',['Black','Pink','Green']),
 suit(5,'Design 05',['Blue','Rust','Cream']),suit(6,'Design 06',['Green','Maroon','Navy']),
 suit(7,'Design 07',['Pink','Teal']),suit(8,'Design 08',['Mustard','Black']),
 suit(9,'Design 09',['Purple','Red','Green']),suit(10,'Design 10',['Teal','Maroon']),
 suit(11,'Design 11',['Rust','Blue']),suit(12,'Design 12',['Black','Gold','Pink']),
 ...CATALOG_GROUPS.flatMap(groupProducts),
];
const CATALOG_VERSION=2;
const DEFAULT_SETTINGS={storeName:'S&A Studio',announcement:'Winter Collection 2K26 live — delivery charges shown separately at checkout',whatsapp:WA_DEFAULT,delivery:250,sections:{collections:true,how:true,faq:true}};
const RIGHTS=['products','orders','settings','sections','admins','export'];
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};
const save=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
let products=load('sa_products',null);
if(!products||load('sa_catalog_version',0)!==CATALOG_VERSION||products.some(p=>!p.subcategory)){products=structuredClone(DEFAULT_PRODUCTS);save('sa_products',products);save('sa_catalog_version',CATALOG_VERSION)}
let settings={...DEFAULT_SETTINGS,...load('sa_settings',{})};
if(!settings.whatsapp||settings.whatsapp==='923048107172'){settings.whatsapp=WA_DEFAULT;save('sa_settings',settings)}
let cart=load('sa_cart',[]);let orders=load('sa_orders',[]);
let admins=load('sa_admins',[]);let session=load('sa_session',null);
let activeCat='All',activeSub='All',current=null,selColor='',selSize='',qty=1,adminTab='products';
const rs=n=>'Rs '+Number(n||0).toLocaleString('en-PK');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slugify=s=>String(s).toLowerCase().replace(/'/g,'').replace(/&/g,' and ').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const catUrl=c=>'category.html?cat='+slugify(c);
const subUrl=(c,s)=>'subcategory.html?cat='+slugify(c)+'&sub='+slugify(s);
const productUrl=p=>'product.html?id='+encodeURIComponent(p.id||p);
const $=id=>document.getElementById(id);
function toast(m){const t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function persist(){save('sa_products',products);save('sa_settings',settings);save('sa_cart',cart);save('sa_orders',orders);save('sa_admins',admins)}
function categories(){return['All',...new Set(products.filter(p=>p.active).map(p=>p.category))]}
function subcategories(cat){return['All',...new Set(products.filter(p=>p.active&&(cat==='All'||p.category===cat)).map(p=>p.subcategory).filter(Boolean))]}
function categoryCardsHTML(cats){return cats.map(c=>{const p=products.find(x=>x.active&&x.category===c);const subs=subcategories(c).slice(1);const n=products.filter(x=>x.active&&x.category===c).length;return`<a class="colCard tilt" href="${catUrl(c)}"><div class="colImg"><img loading="lazy" src="${p.images[0]}" alt="${esc(c)}"><span class="countChip">${n} products</span></div><div class="colBody"><h3>${esc(c)}</h3><div class="subPills">${subs.map(s=>`<span>${esc(s)}</span>`).join('')}</div><span class="colGo">Shop ${esc(c)} →</span></div></a>`}).join('')}
function subcategoryCardsHTML(list){return list.map(([c,s])=>{const p=products.find(x=>x.active&&x.category===c&&x.subcategory===s);if(!p)return'';const n=products.filter(x=>x.active&&x.category===c&&x.subcategory===s).length;return`<a class="colCard subCard tilt" href="${subUrl(c,s)}"><div class="colImg"><img loading="lazy" src="${p.images[0]}" alt="${esc(s)}"><span class="countChip">${n} products</span></div><div class="colBody"><span class="colCat">${esc(c)}</span><h3>${esc(s)}</h3><span class="colGo">Shop now →</span></div></a>`}).join('')}
function allSubPairs(){const seen=new Set(),out=[];products.filter(p=>p.active).forEach(p=>{const k=p.category+'|'+p.subcategory;if(!seen.has(k)){seen.add(k);out.push([p.category,p.subcategory])}});return out}
function renderAll(){
 if($('announce'))$('announce').textContent=settings.announcement;
 if($('statProducts'))$('statProducts').textContent=products.filter(p=>p.active).length;
 ['collections','how','faq'].forEach(k=>{if($(k))$(k).style.display=settings.sections[k]?'':'none'});
 if($('collectionGrid'))$('collectionGrid').innerHTML=categoryCardsHTML(categories().slice(1));
 if($('subCollectionGrid')&&document.body.dataset.page==='collections')$('subCollectionGrid').innerHTML=subcategoryCardsHTML(allSubPairs());
 if($('subHomeGrid'))$('subHomeGrid').innerHTML=subcategoryCardsHTML(allSubPairs());
 if($('bestGrid'))$('bestGrid').innerHTML=products.filter(p=>p.active&&p.badge).slice(0,8).map(cardHTML).join('');
 if($('chips'))$('chips').innerHTML=categories().map(c=>`<button class="chip ${c===activeCat?'active':''}" data-cat="${esc(c)}" onclick="setCat(this.dataset.cat)">${esc(c)}</button>`).join('');
 if($('subChips'))$('subChips').innerHTML=subcategories(activeCat).map(c=>`<button class="chip sub ${c===activeSub?'active':''}" data-sub="${esc(c)}" onclick="setSub(this.dataset.sub)">${esc(c)}${c==='All'?'':' ('+products.filter(x=>x.active&&x.subcategory===c&&(activeCat==='All'||x.category===activeCat)).length+')'}</button>`).join('');
 const page=document.body.dataset.page||'home';
 if(page==='shop')renderProducts();
 else if(page==='home')renderFeatured();
 else if(page==='category')setupCategoryPage();
 else if(page==='subcategory')setupSubcategoryPage();
 else if(page==='product')renderProductPage();
 else if(page==='admin')renderAdmin();
 updateCartCount();initReveal();initTilt();
}
function setCat(c){activeCat=c;activeSub='All';renderAll()}
function setSub(c){activeSub=c;renderAll()}
function cardHTML(p){return`
 <article class="card tilt" onclick="location.href='${productUrl(p)}'"><div class="glare"></div>
  <div class="imgWrap"><img loading="lazy" src="${p.images[0]}" alt="${esc(p.name)}">${p.badge?`<span class="badge">${esc(p.badge)}</span>`:''}<span class="photos">${p.images.length} photos</span></div>
  <div class="cardBody"><small><a href="${catUrl(p.category)}" onclick="event.stopPropagation()">${esc(p.category)}</a> › <a href="${subUrl(p.category,p.subcategory)}" onclick="event.stopPropagation()">${esc(p.subcategory||'')}</a></small><h3>${esc(p.name)}</h3>
  <div class="priceRow"><span class="price">${rs(p.price)}</span>${p.compare?`<span class="compare">${rs(p.compare)}</span>`:''}</div>
  <div class="delivery">+ ${rs(p.delivery??settings.delivery)} delivery charges</div>
  <button class="addBtn" onclick="event.stopPropagation();quickAdd('${p.id}')">Add to Cart</button></div>
 </article>`}
function renderFeatured(){const el=$('featuredGrid');if(!el)return;const list=[];categories().slice(1).forEach(c=>list.push(...products.filter(p=>p.active&&p.category===c).slice(0,2)));el.innerHTML=list.map(cardHTML).join('');initTilt()}
function findBySlug(list,slug){return list.find(x=>slugify(x)===slug)}
function setupCategoryPage(){
 const slug=new URLSearchParams(location.search).get('cat')||'';
 const cat=findBySlug(categories().slice(1),slug);
 if(!cat){$('pageTitle').textContent='Category Not Found';$('pageSub').innerHTML='Ye category nahi mili. <a href="collections.html"><b>All Collections dekhein</b></a>';return}
 activeCat=cat;activeSub='All';document.title=cat+' — S&A Studio Pakistan';
 $('pageTitle').textContent=cat;
 $('pageSub').textContent=products.filter(p=>p.active&&p.category===cat).length+' products · market price · delivery charges separate';
 $('breadcrumb').innerHTML=`<a href="index.html">Home</a> › <a href="collections.html">Collections</a> › <b>${esc(cat)}</b>`;
 $('subCollectionGrid').innerHTML=subcategoryCardsHTML(subcategories(cat).slice(1).map(s=>[cat,s]));
 renderProducts();
}
function setupSubcategoryPage(){
 const q=new URLSearchParams(location.search);
 const cat=findBySlug(categories().slice(1),q.get('cat')||'');
 const sub=cat?findBySlug(subcategories(cat).slice(1),q.get('sub')||''):null;
 if(!cat||!sub){$('pageTitle').textContent='Subcategory Not Found';$('pageSub').innerHTML='Ye subcategory nahi mili. <a href="collections.html"><b>All Collections dekhein</b></a>';return}
 activeCat=cat;activeSub=sub;document.title=sub+' — '+cat+' | S&A Studio Pakistan';
 $('pageTitle').textContent=sub;
 $('pageSub').textContent=products.filter(p=>p.active&&p.category===cat&&p.subcategory===sub).length+' products · market price · delivery charges separate';
 $('breadcrumb').innerHTML=`<a href="index.html">Home</a> › <a href="collections.html">Collections</a> › <a href="${catUrl(cat)}">${esc(cat)}</a> › <b>${esc(sub)}</b>`;
 $('otherSubs').innerHTML=subcategories(cat).slice(1).map(s=>`<a class="chip sub ${s===sub?'active':''}" href="${subUrl(cat,s)}">${esc(s)}</a>`).join('');
 renderProducts();
}
function renderProductPage(){
 const id=new URLSearchParams(location.search).get('id')||'';
 const p=products.find(x=>x.id===id&&x.active);
 if(!p){$('productDetail').innerHTML='<h2>Product Not Found</h2><p class="note">Ye product nahi mila. <a href="shop.html"><b>Shop par wapas jayein</b></a></p>';return}
 current=p;selColor=p.colors?.[0]||'';selSize=p.sizes?.[0]||'';qty=1;
 document.title=p.name+' — S&A Studio Pakistan';
 const md=document.querySelector('meta[name=description]');if(md)md.content=p.name+' — '+rs(p.price)+' + '+rs(p.delivery??settings.delivery)+' delivery charges. '+p.desc;
 $('breadcrumb').innerHTML=`<a href="index.html">Home</a> › <a href="${catUrl(p.category)}">${esc(p.category)}</a> › <a href="${subUrl(p.category,p.subcategory)}">${esc(p.subcategory||'')}</a> › <b>${esc(p.name)}</b>`;
 $('productDetail').innerHTML=`<div class="pGrid"><div><img class="mainImg" id="mainImg" src="${p.images[0]}" alt="${esc(p.name)}">
 <div class="thumbs">${p.images.map((im,i)=>`<img class="${i?'':'active'}" src="${im}" alt="${esc(p.name)} photo ${i+1}" onclick="setImg(this,'${im}')">`).join('')}</div></div>
 <div><small>${esc(p.category)} › ${esc(p.subcategory||'')}</small><h2 style="text-align:left">${esc(p.name)}</h2><p>${esc(p.desc)}</p>
 <span class="price">${rs(p.price)}</span>${p.compare?`<span class="compare">${rs(p.compare)}</span>`:''}
 <div class="delivery">Delivery charges: ${rs(p.delivery??settings.delivery)} (separate)</div>
 ${p.colors?.length?`<b>Colour</b><div class="opts">${p.colors.map(c=>`<button class="opt ${c===selColor?'active':''}" data-v="${esc(c)}" onclick="selOpt('color',this.dataset.v,this)">${esc(c)}</button>`).join('')}</div>`:''}
 ${p.sizes?.length?`<b>Size / Type</b><div class="opts">${p.sizes.map(s=>`<button class="opt ${s===selSize?'active':''}" data-v="${esc(s)}" onclick="selOpt('size',this.dataset.v,this)">${esc(s)}</button>`).join('')}</div>`:''}
 <b>Quantity</b><div class="qty"><button onclick="chgQty(-1)">−</button><b id="qtyVal">1</b><button onclick="chgQty(1)">+</button></div>
 <div class="totalBox" id="pTotal"></div>
 <button class="addBtn" onclick="addCurrent()">Add to Cart</button>
 <button class="addBtn" style="margin-top:10px;background:#22c55e;color:#fff" onclick="waOrderCurrent()">Order on WhatsApp</button>
 <p class="note" style="text-align:left">Stock aur total dispatch se pehle WhatsApp par confirm hoga. <a href="shipping-policy.html"><b>Shipping</b></a> · <a href="returns-policy.html"><b>Returns</b></a> · <a href="faq.html"><b>FAQ</b></a></p>
 </div></div>`;
 updatePTotal();
 const rel=products.filter(x=>x.active&&x.id!==p.id&&x.category===p.category&&x.subcategory===p.subcategory);
 $('relatedGrid').innerHTML=rel.map(cardHTML).join('');initTilt();
}
function contactWA(){
 const name=$('ctName').value.trim(),phone=$('ctPhone').value.trim(),msg=$('ctMsg').value.trim();
 if(!name||!msg)return toast('Name aur message lazmi hai');
 window.open(waLink(`Assalam o Alaikum! Main ${name}${phone?' ('+phone+')':''}.\n${msg}`),'_blank');
}
function renderProducts(){
 if(!$('grid'))return;
 let q=(document.getElementById('search')?.value||'').toLowerCase(),sort=document.getElementById('sort')?.value||'featured';
 let list=products.filter(p=>p.active&&(activeCat==='All'||p.category===activeCat)&&(activeSub==='All'||p.subcategory===activeSub)&&(p.name+' '+p.category+' '+(p.subcategory||'')+' '+p.desc).toLowerCase().includes(q));
 if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
 if($('empty'))$('empty').hidden=list.length>0;
 $('grid').innerHTML=list.map(cardHTML).join('');
 initTilt();
}
function openProduct(id){location.href='product.html?id='+encodeURIComponent(id)}
function setImg(el,src){document.getElementById('mainImg').src=src;document.querySelectorAll('.thumbs img').forEach(i=>i.classList.remove('active'));el.classList.add('active')}
function selOpt(type,val,el){if(type==='color')selColor=val;else selSize=val;el.parentElement.querySelectorAll('.opt').forEach(o=>o.classList.remove('active'));el.classList.add('active')}
function chgQty(d){qty=Math.max(1,qty+d);document.getElementById('qtyVal').textContent=qty;updatePTotal()}
function updatePTotal(){const p=current,d=p.delivery??settings.delivery;const sb=$('sbPrice');if(sb){sb.textContent=rs(p.price*qty+d)+' total';$('sbDel').textContent=rs(p.price)+' + '+rs(d)+' delivery'}document.getElementById('pTotal').innerHTML=`<div><span>Product × ${qty}</span><b>${rs(p.price*qty)}</b></div><div><span>Delivery charges</span><b>${rs(d)}</b></div><div class="grand"><span>Total</span><span>${rs(p.price*qty+d)}</span></div>`}
function closeModal(){const m=document.getElementById('productModal');if(m)m.hidden=true}
function quickAdd(id){const p=products.find(x=>x.id===id);pushCart(p,p.colors?.[0]||'',p.sizes?.[0]||'',1)}
function addCurrent(){pushCart(current,selColor,selSize,qty)}
function pushCart(p,color,size,q){
 const key=[p.id,color,size].join('|'),ex=cart.find(i=>i.key===key);
 if(ex)ex.qty+=q;else cart.push({key,id:p.id,name:p.name,price:p.price,delivery:p.delivery??settings.delivery,image:p.images[0],color,size,qty:q});
 persist();updateCartCount();toast('Added to cart');openCart();
}
function updateCartCount(){document.getElementById('cartCount').textContent=cart.reduce((a,i)=>a+i.qty,0)}
function cartTotals(){const sub=cart.reduce((a,i)=>a+i.price*i.qty,0),del=cart.length?Math.max(...cart.map(i=>i.delivery??settings.delivery)):0;return{sub,del,total:sub+del}}
function openCart(){
 const t=cartTotals();
 document.getElementById('cartCard').innerHTML=`<button class="close" onclick="closeCart()">×</button><h2 style="text-align:left">Your Cart</h2>
 ${cart.length?cart.map((i,idx)=>`<div class="cartItem"><img src="${i.image}"><div><b>${esc(i.name)}</b><br><small>${esc(i.color)} ${esc(i.size)} × ${i.qty}</small><br><b>${rs(i.price*i.qty)}</b><br><button class="smallBtn" onclick="cartQty(${idx},-1)">−</button><button class="smallBtn" onclick="cartQty(${idx},1)">+</button><button class="smallBtn danger" onclick="removeCart(${idx})">Remove</button></div></div>`).join(''):'<p>Cart is empty.</p>'}
 <div class="totalBox"><div><span>Subtotal</span><b>${rs(t.sub)}</b></div><div><span>Delivery charges</span><b>${rs(t.del)}</b></div><div class="grand"><span>Total</span><span>${rs(t.total)}</span></div></div>
 ${cart.length?`<div class="field"><label>Your Name</label><input id="coName"></div><div class="field"><label>Mobile / WhatsApp</label><input id="coPhone"></div>
 <div class="field"><label>Full Address</label><textarea id="coAddr" rows="2"></textarea></div>
 <div class="field"><label>Payment</label><select id="coPay"><option>Cash on Delivery</option><option>Advance Payment</option></select></div>
 <button class="addBtn" style="background:#22c55e;color:#fff" onclick="checkout()">Place Order on WhatsApp</button>`:''}`;
 document.getElementById('cartDrawer').hidden=false;
}
function closeCart(){document.getElementById('cartDrawer').hidden=true}
function cartQty(i,d){cart[i].qty+=d;if(cart[i].qty<1)cart.splice(i,1);persist();updateCartCount();openCart()}
function removeCart(i){cart.splice(i,1);persist();updateCartCount();openCart()}
function waLink(text){return`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(text)}`}
function waOrderCurrent(){const p=current,d=p.delivery??settings.delivery;window.open(waLink(`Assalam o Alaikum! I want to order:\n${p.name}\nColour: ${selColor}\nSize/Type: ${selSize}\nQty: ${qty}\nPrice: ${rs(p.price*qty)}\nDelivery: ${rs(d)}\nTotal: ${rs(p.price*qty+d)}`),'_blank')}
function checkout(){
 const name=document.getElementById('coName').value.trim(),phone=document.getElementById('coPhone').value.trim(),addr=document.getElementById('coAddr').value.trim(),pay=document.getElementById('coPay').value;
 if(!name||!phone||!addr)return toast('Name, mobile aur address lazmi hai');
 const t=cartTotals(),no='SA'+Date.now().toString().slice(-8);
 const order={no,date:new Date().toISOString(),name,phone,addr,pay,items:structuredClone(cart),...t,status:'Pending'};
 orders.unshift(order);const lines=cart.map(i=>`• ${i.name} (${i.color} ${i.size}) × ${i.qty} = ${rs(i.price*i.qty)}`).join('\n');
 cart=[];persist();updateCartCount();closeCart();
 window.open(waLink(`Assalam o Alaikum! New order ${no}\nName: ${name}\nMobile: ${phone}\nAddress: ${addr}\nPayment: ${pay}\n${lines}\nSubtotal: ${rs(t.sub)}\nDelivery charges: ${rs(t.del)}\nTotal: ${rs(t.total)}`),'_blank');
 toast('Order '+no+' placed');
}
/* ADMIN */
function hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return String(h)}
function me(){return admins.find(a=>a.email===session)}
function can(r){const a=me();return a&&(a.super||a.rights.includes(r))}
function route(){
 const h=location.hash;
 if(h.startsWith('#admin'))location.replace('admin.html');
 else if(h.startsWith('#shop'))location.replace('shop.html');
 else if(h.startsWith('#collections'))location.replace('collections.html');
 else if(h.startsWith('#faq'))location.replace('faq.html');
 else if(h.startsWith('#how'))location.replace('index.html#how');
}
window.addEventListener('hashchange',route);
function renderAdmin(){
 const login=document.getElementById('adminLogin'),dash=document.getElementById('adminDash');
 if(!session||!me()){
  dash.hidden=true;login.hidden=false;
  login.innerHTML=admins.length?`<h3>Admin Login</h3><div class="field"><label>Email</label><input id="adEmail" type="email"></div><div class="field"><label>Password</label><input id="adPass" type="password"></div><button class="addBtn" onclick="adminLogin()">Login</button>`
  :`<h3>Create Super Admin</h3><p>First time setup — apna admin account banao. Tamam rights isi account ko milenge.</p><div class="field"><label>Name</label><input id="adName"></div><div class="field"><label>Email</label><input id="adEmail" type="email" value="sqaagency@gmail.com"></div><div class="field"><label>Password</label><input id="adPass" type="password"></div><button class="addBtn" onclick="createSuper()">Create Super Admin</button>`;
  return;
 }
 login.hidden=true;dash.hidden=false;
 const tabs=[['products','Products'],['orders','Orders'],['settings','Settings'],['sections','Home Sections'],['admins','Admins & Rights'],['export','Backup']].filter(([k])=>can(k));
 if(!tabs.some(([k])=>k===adminTab))adminTab=tabs[0]?.[0]||'products';
 document.getElementById('adminTabs').innerHTML=tabs.map(([k,l])=>`<button class="chip ${adminTab===k?'active':''}" onclick="adminTab='${k}';renderAdmin()">${l}</button>`).join('')+`<button class="chip" onclick="logout()">Logout (${esc(me().email)})</button>`;
 const b=document.getElementById('adminBody');
 if(adminTab==='products')b.innerHTML=adminProducts();
 else if(adminTab==='orders')b.innerHTML=adminOrders();
 else if(adminTab==='settings')b.innerHTML=adminSettings();
 else if(adminTab==='sections')b.innerHTML=adminSections();
 else if(adminTab==='admins')b.innerHTML=adminAdmins();
 else b.innerHTML=`<h3>Backup / Restore</h3><button class="smallBtn" onclick="exportData()">Export JSON</button>
 <div class="field"><label>Import JSON</label><textarea id="importBox" rows="6"></textarea></div><button class="smallBtn" onclick="importData()">Import</button>
 <hr><button class="smallBtn danger" onclick="resetCatalog()">Reset products to default</button>`;
}
function createSuper(){
 const name=document.getElementById('adName').value.trim(),email=document.getElementById('adEmail').value.trim().toLowerCase(),pass=document.getElementById('adPass').value;
 if(!name||!email||pass.length<6)return toast('Name, email aur 6+ character password lazmi');
 admins=[{name,email,pass:hash(pass),super:true,rights:[...RIGHTS],active:true}];session=email;save('sa_session',session);persist();renderAdmin();toast('Super Admin created');
}
function adminLogin(){
 const email=document.getElementById('adEmail').value.trim().toLowerCase(),pass=document.getElementById('adPass').value;
 const a=admins.find(x=>x.email===email&&x.pass===hash(pass)&&x.active!==false);
 if(!a)return toast('Login ghalat hai');session=email;save('sa_session',session);renderAdmin();
}
function logout(){session=null;localStorage.removeItem('sa_session');renderAdmin()}
function adminProducts(){
 return`<h3>Products (${products.length})</h3><button class="addBtn" style="width:auto;padding:12px 22px" onclick="editProduct()">+ Add Product</button>
 <div style="overflow:auto"><table><tr><th>Photo</th><th>Name</th><th>Category</th><th>Subcategory</th><th>Market Price</th><th>Supplier Cost</th><th>Delivery</th><th>Stock</th><th>Active</th><th>Actions</th></tr>
 ${products.map(p=>`<tr><td><img src="${p.images[0]}" width="54" height="64" style="object-fit:cover;border-radius:8px"></td><td><b>${esc(p.name)}</b><br><small>${p.images.length} photos</small></td><td>${esc(p.category)}</td><td>${esc(p.subcategory||'—')}</td><td>${rs(p.price)}</td><td>${rs(p.cost)}</td><td>${rs(p.delivery)}</td><td>${p.stock}</td>
 <td><span class="toggle ${p.active?'on':''}" onclick="toggleProduct('${p.id}')"></span></td>
 <td><button class="smallBtn" onclick="editProduct('${p.id}')">Edit</button><button class="smallBtn danger" onclick="deleteProduct('${p.id}')">Delete</button></td></tr>`).join('')}</table></div><div id="editBox"></div>`;
}
function toggleProduct(id){const p=products.find(x=>x.id===id);p.active=!p.active;persist();renderAll();renderAdmin()}
function deleteProduct(id){if(confirm('Delete this product?')){products=products.filter(p=>p.id!==id);persist();renderAll();renderAdmin()}}
function editProduct(id){
 const p=products.find(x=>x.id===id)||{id:'',name:'',category:'Winter Suits',subcategory:'Embroidered 3PC Suits',price:'',compare:'',cost:'',delivery:settings.delivery,stock:10,badge:'',desc:'',colors:[],sizes:['Unstitched'],images:['','',''],active:true};
 document.getElementById('editBox').innerHTML=`<hr><h3>${id?'Edit':'Add'} Product</h3>
 <input type="hidden" id="epId" value="${esc(p.id)}">
 <div class="field"><label>Name</label><input id="epName" value="${esc(p.name)}"></div>
 <div class="field"><label>Category</label><input id="epCat" list="catList" value="${esc(p.category)}"><datalist id="catList">${categories().slice(1).map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
 <div class="field"><label>Subcategory</label><input id="epSub" list="subList" value="${esc(p.subcategory||'')}"><datalist id="subList">${subcategories('All').slice(1).map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div>
 <div class="field"><label>Market / Selling Price (Rs)</label><input id="epPrice" type="number" value="${p.price}"></div>
 <div class="field"><label>Compare Price (Rs)</label><input id="epCompare" type="number" value="${p.compare||''}"></div>
 <div class="field"><label>Supplier / Wholesale Cost (Rs) — admin only</label><input id="epCost" type="number" value="${p.cost||''}"></div>
 <div class="field"><label>Delivery Charges (Rs) — separate</label><input id="epDelivery" type="number" value="${p.delivery}"></div>
 <div class="field"><label>Stock</label><input id="epStock" type="number" value="${p.stock}"></div>
 <div class="field"><label>Badge</label><input id="epBadge" value="${esc(p.badge||'')}"></div>
 <div class="field"><label>Description</label><textarea id="epDesc" rows="3">${esc(p.desc)}</textarea></div>
 <div class="field"><label>Colours (comma separated)</label><input id="epColors" value="${esc((p.colors||[]).join(', '))}"></div>
 <div class="field"><label>Sizes (comma separated)</label><input id="epSizes" value="${esc((p.sizes||[]).join(', '))}"></div>
 <div class="field"><label>Photo URLs / paths — minimum 3, one per line</label><textarea id="epImages" rows="4">${esc(p.images.join('\n'))}</textarea></div>
 <button class="addBtn" onclick="saveProduct()">Save Product</button>`;
 document.getElementById('editBox').scrollIntoView({behavior:'smooth'});
}
function saveProduct(){
 const v=id=>document.getElementById(id).value.trim();
 const images=v('epImages').split('\n').map(s=>s.trim()).filter(Boolean);
 if(images.length<3)return toast('Minimum 3 photos lazmi hain');
 const id=v('epId')||'p'+Date.now();
 if(!v('epCat')||!v('epSub'))return toast('Category aur subcategory lazmi hai');
 const data={id,name:v('epName'),category:v('epCat'),subcategory:v('epSub'),price:+v('epPrice'),compare:+v('epCompare')||0,cost:+v('epCost')||0,delivery:+v('epDelivery'),stock:+v('epStock'),badge:v('epBadge'),desc:v('epDesc'),colors:v('epColors').split(',').map(s=>s.trim()).filter(Boolean),sizes:v('epSizes').split(',').map(s=>s.trim()).filter(Boolean),images,active:true};
 const i=products.findIndex(p=>p.id===id);if(i>=0){data.active=products[i].active;products[i]=data}else products.unshift(data);
 persist();renderAll();renderAdmin();toast('Product saved');
}
function adminOrders(){
 return`<h3>Orders (${orders.length})</h3>${orders.length?orders.map((o,i)=>`<div class="cartItem"><div><b>${o.no}</b> — ${esc(o.name)} (${esc(o.phone)})<br>${esc(o.addr)}<br>${o.items.map(x=>esc(x.name)+' × '+x.qty).join('<br>')}<br>Subtotal ${rs(o.sub)} + Delivery ${rs(o.del)} = <b>${rs(o.total)}</b> · ${esc(o.pay)}<br>
 <select onchange="orders[${i}].status=this.value;persist()">${['Pending','Confirmed','Dispatched','Delivered','Cancelled'].map(s=>`<option ${o.status===s?'selected':''}>${s}</option>`).join('')}</select>
 <button class="smallBtn danger" onclick="orders.splice(${i},1);persist();renderAdmin()">Delete</button></div></div>`).join(''):'<p>No orders yet.</p>'}`;
}
function adminSettings(){
 return`<h3>Store Settings</h3>
 <div class="field"><label>Announcement</label><input id="stAnn" value="${esc(settings.announcement)}"></div>
 <div class="field"><label>WhatsApp Number (country code, no +)</label><input id="stWa" value="${esc(settings.whatsapp)}"></div>
 <div class="field"><label>Default Delivery Charges (Rs)</label><input id="stDel" type="number" value="${settings.delivery}"></div>
 <button class="addBtn" onclick="saveSettings()">Save Settings</button>
 <hr><h3>Change My Password</h3><div class="field"><label>New Password</label><input id="newPass" type="password"></div>
 <button class="smallBtn" onclick="changePass()">Change Password</button>`;
}
function saveSettings(){settings.announcement=document.getElementById('stAnn').value;settings.whatsapp=document.getElementById('stWa').value.replace(/\D/g,'');settings.delivery=+document.getElementById('stDel').value;persist();renderAll();toast('Settings saved')}
function changePass(){const p=document.getElementById('newPass').value;if(p.length<6)return toast('6+ characters');me().pass=hash(p);persist();toast('Password changed')}
function adminSections(){
 return`<h3>Home Sections On / Off</h3>${Object.keys(settings.sections).map(k=>`<p><span class="toggle ${settings.sections[k]?'on':''}" onclick="settings.sections.${k}=!settings.sections.${k};persist();renderAll();renderAdmin()"></span> <b>${k}</b></p>`).join('')}`;
}
function adminAdmins(){
 return`<h3>Admins & Rights</h3>
 ${admins.map((a,i)=>`<div class="cartItem"><div><b>${esc(a.name)}</b> ${a.super?'(Super Admin)':''}<br>${esc(a.email)}<br>
 ${RIGHTS.map(r=>`<label style="margin-right:12px"><input type="checkbox" ${a.rights.includes(r)?'checked':''} ${a.super?'disabled':''} onchange="toggleRight(${i},'${r}',this.checked)"> ${r}</label>`).join('')}
 <br>${a.super?'':`<button class="smallBtn" onclick="resetAdminPass(${i})">Set Password</button><button class="smallBtn danger" onclick="admins.splice(${i},1);persist();renderAdmin()">Remove</button>`}
 </div></div>`).join('')}
 <hr><h3>Create Admin</h3><div class="field"><label>Name</label><input id="naName"></div><div class="field"><label>Email</label><input id="naEmail" type="email"></div><div class="field"><label>Password</label><input id="naPass" type="password"></div>
 <p>${RIGHTS.map(r=>`<label style="margin-right:12px"><input type="checkbox" class="naRight" value="${r}"> ${r}</label>`).join('')}</p>
 <button class="addBtn" onclick="createAdmin()">Create Admin</button>`;
}
function toggleRight(i,r,on){const a=admins[i];a.rights=on?[...new Set([...a.rights,r])]:a.rights.filter(x=>x!==r);persist();toast('Rights updated')}
function resetAdminPass(i){const p=prompt('New password');if(p&&p.length>=6){admins[i].pass=hash(p);persist();toast('Password set')}}
function createAdmin(){
 const name=document.getElementById('naName').value.trim(),email=document.getElementById('naEmail').value.trim().toLowerCase(),pass=document.getElementById('naPass').value;
 if(!name||!email||pass.length<6)return toast('Name, email, 6+ password lazmi');
 if(admins.some(a=>a.email===email))return toast('Email already exists');
 admins.push({name,email,pass:hash(pass),super:false,rights:[...document.querySelectorAll('.naRight:checked')].map(x=>x.value),active:true});
 persist();renderAdmin();toast('Admin created');
}
function exportData(){
 const blob=new Blob([JSON.stringify({products,settings,orders,admins},null,2)],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='sa-studio-backup.json';a.click();
}
function importData(){try{const d=JSON.parse(document.getElementById('importBox').value);products=d.products||products;settings=d.settings||settings;orders=d.orders||orders;admins=d.admins||admins;persist();renderAll();renderAdmin();toast('Imported')}catch{toast('Invalid JSON')}}
function resetCatalog(){if(confirm('Reset products?')){products=structuredClone(DEFAULT_PRODUCTS);save('sa_catalog_version',CATALOG_VERSION);persist();renderAll();renderAdmin()}}
/* effects — 3D tilt + glare, banner carousel, sparkles, parallax */
function initTilt(){if(!matchMedia('(pointer:fine)').matches)return;document.querySelectorAll('.tilt').forEach(el=>{
 el.onmousemove=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  el.style.transform=`perspective(950px) rotateY(${(x-.5)*11}deg) rotateX(${(.5-y)*11}deg) translateY(-6px)`;
  el.style.setProperty('--gx',(x*100)+'%');el.style.setProperty('--gy',(y*100)+'%')};
 el.onmouseleave=()=>{el.style.transform=''}})}
function initReveal(){
 const els=document.querySelectorAll('.reveal');
 if(!('IntersectionObserver'in window)){els.forEach(el=>el.classList.add('visible'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.08,rootMargin:'0px 0px -4% 0px'});
 els.forEach(el=>io.observe(el));
 /* fallback: kabhi text chhupa na rahe */
 setTimeout(()=>els.forEach(el=>{const r=el.getBoundingClientRect();if(r.top<innerHeight*1.15)el.classList.add('visible')}),1400);
}
/* hero banner carousel */
const BANNERS=[
 {eyebrow:'Winter Collection 2K26',title:'Wear the<br><em>Art.</em>',text:'Embroidered Airjet Dhanak 3-piece suits, perfumes, watches & beauty — selected at wholesale, delivered to your door across Pakistan.',tag:'URGE Airjet Dhanak 3PC <b>Rs 4,999</b> <small>+ delivery charges</small>',cta:'Shop Winter Suits',href:'category.html?cat=winter-suits'},
 {eyebrow:'Fragrance Edit',title:'Smell<br><em>Unforgettable.</em>',text:'Long-lasting perfumes for him and her — woody musk, midnight oud, floral bloom and rose satin, 50ml each.',tag:'Perfumes <b>from Rs 3,299</b> <small>+ delivery charges</small>',cta:'Shop Perfumes',href:'category.html?cat=perfumes'},
 {eyebrow:'Time, Styled',title:'Own Every<br><em>Moment.</em>',text:'Heritage leather, chronograph and gold bracelet watches for men and women — daily aur festive dono ke liye.',tag:'Watches <b>from Rs 2,799</b> <small>+ delivery charges</small>',cta:'Shop Watches',href:'category.html?cat=watches'},
 {eyebrow:'Festive Jewellery',title:'Shine Like<br><em>Celebration.</em>',text:'Gold-plated necklace sets, rings and bangles — weddings, mehndi aur har festive din ke liye.',tag:'Jewellery <b>from Rs 2,499</b> <small>+ delivery charges</small>',cta:'Shop Jewellery',href:'category.html?cat=jewellery'},
];
let bannerIdx=0,bannerTimer=null;
function bannerShow(i){
 const slides=document.querySelectorAll('#slides .slide');if(!slides.length)return;
 bannerIdx=(i+slides.length)%slides.length;
 slides.forEach((s,k)=>s.classList.toggle('on',k===bannerIdx));
 document.querySelectorAll('#bannerDots button').forEach((d,k)=>d.classList.toggle('on',k===bannerIdx));
 const b=BANNERS[bannerIdx];
 const set=(id,html)=>{const el=$(id);if(el){el.innerHTML=html;el.style.animation='none';void el.offsetWidth;el.style.animation=''}};
 set('slideEyebrow',b.eyebrow);set('slideTitle',b.title);set('slideText',b.text);set('slideTag',b.tag);
 const cta=$('slideCta');if(cta){cta.textContent=b.cta;cta.href=b.href}
 const prog=$('bannerProgress');if(prog){prog.classList.remove('run');void prog.offsetWidth;prog.classList.add('run')}
}
function bannerMove(d){bannerShow(bannerIdx+d);bannerAuto()}
function bannerAuto(){clearInterval(bannerTimer);bannerTimer=setInterval(()=>bannerShow(bannerIdx+1),6500)}
function initBanner(){
 const dots=$('bannerDots');if(!dots)return;
 dots.innerHTML=BANNERS.map((_,i)=>`<button aria-label="Banner ${i+1}" onclick="bannerShow(${i});bannerAuto()"></button>`).join('');
 bannerShow(0);bannerAuto();
 const hero=$('heroBanner');
 hero.addEventListener('mouseenter',()=>clearInterval(bannerTimer));
 hero.addEventListener('mouseleave',bannerAuto);
 let tx=null;
 hero.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
 hero.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx;if(Math.abs(dx)>46)bannerMove(dx<0?1:-1);tx=null},{passive:true});
 /* sparkles */
 const sp=$('sparkles');
 if(sp){let h='';for(let i=0;i<26;i++){h+=`<i style="left:${(i*37.7)%100}%;top:${(i*53.3)%92}%;animation-delay:${(i%9)*0.55}s"></i>`}sp.innerHTML=h}
 /* mouse parallax on floating 3D cards */
 const fc=$('floatCards');
 if(fc&&matchMedia('(pointer:fine)').matches){
  hero.addEventListener('mousemove',e=>{
   const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
   fc.style.transform=`rotateY(${x*13}deg) rotateX(${-y*10}deg) translate(${x*16}px,${y*12}px)`;
  });
  hero.addEventListener('mouseleave',()=>fc.style.transform='');
 }
}
function initWaFloat(){
 if(document.body.dataset.page==='admin')return;
 const b=document.createElement('button');b.className='waFloat';b.title='Order on WhatsApp';b.setAttribute('aria-label','Order on WhatsApp');
 b.innerHTML='✆';b.onclick=()=>window.open(waLink('Assalam o Alaikum! Mujhe S&A Studio se order karna hai.'),'_blank');
 document.body.appendChild(b);
}
function initNav(){
 const header=document.querySelector('header'),nav=document.querySelector('header nav');if(!header||!nav||document.querySelector('.menuBtn'))return;
 const b=document.createElement('button');b.className='menuBtn';b.setAttribute('aria-label','Menu');b.setAttribute('aria-expanded','false');b.innerHTML='<span></span><span></span><span></span>';
 b.onclick=()=>{const open=header.classList.toggle('navOpen');b.setAttribute('aria-expanded',open)};
 nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>header.classList.remove('navOpen')));
 document.addEventListener('click',e=>{if(!header.contains(e.target))header.classList.remove('navOpen')});
 header.insertBefore(b,nav);
}
function initStickyBuy(){
 if(document.body.dataset.page!=='product'||document.querySelector('.stickyBuy'))return;
 const bar=document.createElement('div');bar.className='stickyBuy';bar.id='stickyBuy';
 bar.innerHTML='<div><b id="sbPrice"></b><small id="sbDel"></small></div><button onclick="waOrderCurrent()">Order on WhatsApp</button>';
 document.body.appendChild(bar);
 if(current)updatePTotal();
}
route();
renderAll();
initBanner();
initWaFloat();
initNav();
initStickyBuy();
