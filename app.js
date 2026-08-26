const products = [
  {id:"classic", name:"AIS KRIM GORENG Original", price:8.90, emoji:"🍦", desc:"Crispy outside, creamy ice cream inside."},
  {id:"choco", name:"AIS KRIM GORENG Chocolate", price:9.90, emoji:"🍫", desc:"Chocolate coating with a rich cold centre."},
  {id:"strawberry", name:"AIS KRIM GORENG Strawberry", price:9.90, emoji:"🍓", desc:"Sweet strawberry crunch with creamy ice cream."}
];

const money = n => `RM ${n.toFixed(2)}`;
let cart = JSON.parse(localStorage.getItem("ais_cart") || "{}");
let orders = JSON.parse(localStorage.getItem("ais_orders") || "[]");

function save(){localStorage.setItem("ais_cart",JSON.stringify(cart));localStorage.setItem("ais_orders",JSON.stringify(orders));}
function add(id){cart[id]=(cart[id]||0)+1;save();toast("Added to cart");render();}
function change(id,delta){cart[id]=(cart[id]||0)+delta;if(cart[id]<=0)delete cart[id];save();render();}
function cartCount(){return Object.values(cart).reduce((a,b)=>a+b,0)}
function cartTotal(){return products.reduce((s,p)=>s+(cart[p.id]||0)*p.price,0)}
function toast(msg){const el=document.querySelector(".toast");if(!el)return;el.textContent=msg;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800)}

function customer(){
  return `<header><div class="container nav">
    <div class="logo">AIS <span>KRIM</span> GORENG</div>
    <div class="nav-actions"><button class="btn btn-light" onclick="showAdmin()">Staff Order Page</button></div>
  </div></header>
  <main class="container">
    <section class="hero">
      <div><span class="badge">🔥 Freshly made • Crispy • Creamy</span>
      <h1>Cold inside.<br>Crunchy outside.</h1>
      <p>Order your favourite AIS KRIM GORENG in a few taps. Choose your flavour, add to cart and checkout.</p>
      <button class="btn btn-accent" onclick="document.getElementById('menu').scrollIntoView({behavior:'smooth'})">Order now →</button></div>
      <div class="hero-card"><div class="icecream">🍨</div></div>
    </section>
    <section id="menu">
      <div class="section-title"><div><span class="muted">MENU</span><h2>Pick your favourite</h2></div><span class="muted">${products.length} flavours</span></div>
      <div class="products">${products.map(p=>`<article class="card">
        <div class="product-img">${p.emoji}</div><h3>${p.name}</h3><div class="muted">${p.desc}</div>
        <div class="card-footer"><span class="price">${money(p.price)}</span><button class="btn btn-primary" onclick="add('${p.id}')">Add +</button></div>
      </article>`).join("")}</div>
    </section>
  </main>
  <button class="cart-fab" onclick="openCart()">🛒 Cart ${cartCount()?`(${cartCount()})`:""}</button>
  <div id="modal" class="modal"></div><div class="toast"></div>`;
}

function openCart(){
 const rows=products.filter(p=>cart[p.id]).map(p=>`<div class="cart-row"><div><b>${p.name}</b><div class="muted">${money(p.price)} each</div></div><div class="qty"><button onclick="change('${p.id}',-1)">−</button><b>${cart[p.id]}</b><button onclick="change('${p.id}',1)">+</button></div><b>${money(p.price*cart[p.id])}</b></div>`).join("");
 document.getElementById("modal").innerHTML=`<div class="sheet"><div class="sheet-head"><h2>Your cart</h2><button class="btn btn-light" onclick="closeModal()">Close</button></div>
 ${rows||'<div class="empty">Your cart is empty.<br>Add some crispy ice cream first!</div>'}
 ${rows?`<div class="total"><span>Total</span><span>${money(cartTotal())}</span></div>
 <div class="field"><label>Customer name</label><input id="custName" placeholder="e.g. Ahmad"></div>
 <div class="field"><label>Phone</label><input id="custPhone" placeholder="01X-XXXXXXX"></div>
 <div class="field"><label>Order note (optional)</label><input id="custNote" placeholder="Less sauce, please"></div>
 <button class="btn btn-accent" style="width:100%;padding:15px" onclick="checkout()">Proceed to pay • ${money(cartTotal())}</button>`:""}</div>`;
 document.getElementById("modal").classList.add("open");
}
function closeModal(){document.getElementById("modal").classList.remove("open")}
function checkout(){
 const name=document.getElementById("custName").value.trim(), phone=document.getElementById("custPhone").value.trim();
 if(!name||!phone){toast("Please enter your name and phone");return}
 const order={id:"AG"+Date.now().toString().slice(-6),name,phone,note:document.getElementById("custNote").value.trim(),
 items:products.filter(p=>cart[p.id]).map(p=>({name:p.name,qty:cart[p.id],price:p.price})),total:cartTotal(),status:"received",created:new Date().toISOString()};
 orders.unshift(order);cart={};save();closeModal();render();showReceipt(order);
}
function showReceipt(o){
 document.getElementById("modal").innerHTML=`<div class="sheet"><div class="sheet-head"><h2>Order received 🎉</h2></div>
 <p>Thank you, <b>${o.name}</b>. Your order <b>#${o.id}</b> has been sent to our kitchen.</p>
 <div class="card" style="margin:18px 0"><b>Status: Received</b><div class="muted" style="margin-top:7px">Our team will start preparing it shortly.</div><div class="total"><span>Total</span><span>${money(o.total)}</span></div></div>
 <button class="btn btn-primary" style="width:100%" onclick="closeModal()">Done</button></div>`;
 document.getElementById("modal").classList.add("open");
}
function showAdmin(){renderAdmin()}
function statusNext(o){
 const next={received:"preparing",preparing:"ready",ready:"completed",completed:"completed"};o.status=next[o.status];save();renderAdmin();
}
function statusLabel(s){return {received:"Received",preparing:"Preparing",ready:"Ready for pickup",completed:"Completed"}[s]}
function progress(s){return {received:25,preparing:55,ready:80,completed:100}[s]}
function renderAdmin(){
 document.getElementById("app").innerHTML=`<header><div class="container nav"><div class="logo">AIS <span>KRIM</span> GORENG</div><div class="nav-actions"><button class="btn btn-light" onclick="render()">Customer View</button></div></div></header>
 <main class="container admin"><div class="section-title"><div><span class="muted">STAFF DASHBOARD</span><h2>Order queue</h2></div><button class="btn btn-light" onclick="renderAdmin()">↻ Refresh</button></div>
 <div class="dashboard"><div class="stat"><span class="muted">Total orders</span><b>${orders.length}</b></div><div class="stat"><span class="muted">Received</span><b>${orders.filter(o=>o.status==="received").length}</b></div><div class="stat"><span class="muted">Preparing</span><b>${orders.filter(o=>o.status==="preparing").length}</b></div><div class="stat"><span class="muted">Completed</span><b>${orders.filter(o=>o.status==="completed").length}</b></div></div>
 <div class="orders">${orders.length?orders.map(o=>`<article class="order"><div class="order-top"><div><b>#${o.id} · ${o.name}</b><div class="muted">${o.phone} · ${new Date(o.created).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</div></div><span class="status ${o.status}">${statusLabel(o.status)}</span></div>
 <div class="order-items">${o.items.map(i=>`${i.qty} × ${i.name}`).join("<br>")}${o.note?`<br><br>Note: ${o.note}`:""}</div><div class="progress"><i style="width:${progress(o.status)}%"></i></div>
 <div class="order-top"><b>${money(o.total)}</b><div class="order-actions">${o.status!=="completed"?`<button class="btn btn-primary" onclick="statusNext(orders.find(x=>x.id==='${o.id}'))">${o.status==="received"?"Start preparing":o.status==="preparing"?"Mark ready":"Complete order"}</button>`:"<span class='muted'>Done ✓</span>"}</div></div></article>`).join(""):`<div class="empty">No orders yet.<br>Customer orders will appear here.</div>`}</div></main>`;
}
function render(){document.getElementById("app").innerHTML=customer()}
render();
