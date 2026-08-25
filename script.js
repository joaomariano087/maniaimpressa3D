/* =========================================================
   CONFIGURAÇÃO DA LOJA
   Troque o número abaixo pelo WhatsApp da loja
   (código do país + DDD + número, só dígitos).
   Troque também o usuário do Instagram (sem o @).
   ========================================================= */
const WHATSAPP_NUMBER = "5581994685199";
const INSTAGRAM_HANDLE = "maniaimpressa3d";

/* =========================================================
   CATÁLOGO DE PRODUTOS
   Adicione, edite ou remova itens livremente aqui.
   ========================================================= */
const PRODUCTS = [
  {
    id: "espirito-santo",
    name: "Divino Espírito Santo",
    category: "religioso",
    image: "imagens/aguia.jpeg",
    desc: "Pomba em relevo, ideal para altar ou parede."
  },
  {
    id: "conjunto-religioso",
    name: "Conjunto Religioso",
    category: "religioso",
    image: "imagens/conjuntoreligioso.jpeg",
    desc: "Kit com Espírito Santo, Nossa Senhora e Cristo."
  },
  {
    id: "pieta",
    name: "Pietà — Cristo e Maria",
    category: "religioso",
    image: "imagens/cristoemaria.jpeg",
    desc: "Réplica em miniatura da clássica escultura."
  },
  {
    id: "nossa-senhora",
    name: "Nossa Senhora em Oração",
    category: "religioso",
    image: "imagens/maria.jpeg",
    desc: "Peça decorativa, em acabamento fosco branco."
  },
  {
    id: "dinossauro",
    name: "Dinossauro Fóssil Articulado",
    category: "presentes",
    image: "imagens/dinossauro.jpeg",
    desc: "Miniatura T-Rex com juntas móveis, vira chaveiro ou enfeite."
  },
  {
    id: "porta-copo-moletom",
    name: "Porta-copo Moletom",
    category: "casa",
    image: "imagens/portacopo.jpeg",
    desc: "Suporte de caneca em formato de moletom, com detalhes em relevo."
  },
  {
    id: "porta-medalhas",
    name: "Porta-medalhas Corredor",
    category: "esporte",
    image: "imagens/portamedalha.jpeg",
    desc: "Organize suas medalhas de corrida em um só lugar."
  },
  {
    id: "alca-porta-sacola",
    name: "Alça Porta-sacola",
    category: "casa",
    image: "imagens/portasacola.jpeg",
    desc: "Carregue várias sacolas de uma vez, sem machucar a mão."
  },
  {
    id: "porta-suplemento",
    name: "Porta-suplemento Protein",
    category: "esporte",
    image: "imagens/portasuplemento.jpeg",
    desc: "Potinho para levar sua dose de whey na academia."
  },
  {
    id: "tampa-etiqueta",
    name: "Porta-etiqueta com Mosquetão",
    category: "presentes",
    image: "imagens/tampadelata.jpeg",
    desc: "Tampa personalizada para manter sua bebida longe de sujeiras e insetos indesejados."
  },
  {
    id: "carimbo",
    name: "Carimbo marcador personalizado",
    category: "presentes",
    image: "imagens/carimbo.jpeg",
    desc: "Carimbo marcador personalizado."
  },
  {
    id:"vaso",
    name:"Vaso de Planta",
    category:"casa",
    image:"imagens/vaso.jpeg",
    desc:"Vaso de planta decorativo, ideal para suculentas."
  }
];

/* =========================================================
   ESTADO DO CARRINHO
   ========================================================= */
let cart = loadCart();

function loadCart(){
  try{
    const raw = localStorage.getItem("cac_cart");
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    return [];
  }
}

function saveCart(){
  try{ localStorage.setItem("cac_cart", JSON.stringify(cart)); }catch(e){ /* noop */ }
}

/* =========================================================
   RENDER: CATÁLOGO
   ========================================================= */
const catalogGrid = document.getElementById("catalogGrid");
const filters = document.getElementById("filters");

const CATEGORY_LABELS = {
  religioso: "Religioso",
  esporte: "Esporte & Fitness",
  casa: "Casa & Uso Diário",
  presentes: "Presentes & Decoração"
};

function renderCatalog(filter = "todos"){
  const items = filter === "todos"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.category === filter);

  catalogGrid.innerHTML = items.map(productCardHTML).join("");
}

function productCardHTML(product){
  return `
    <article class="card" data-id="${product.id}">
      <div class="card__media">
        <img src="${product.image}" alt="${product.name}" loading="lazy">
      </div>
      <div class="card__body">
        <span class="card__tag">${CATEGORY_LABELS[product.category] || product.category}</span>
        <h3 class="card__name">${product.name}</h3>
        <p class="card__desc">${product.desc}</p>
        <div class="card__footer">
          <span class="card__price">Preço sob consulta</span>
          <button class="card__add" data-add="${product.id}" aria-label="Adicionar ${product.name} ao carrinho">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

catalogGrid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add]");
  if(!btn) return;
  addToCart(btn.dataset.add);
  btn.classList.add("added");
  setTimeout(() => btn.classList.remove("added"), 250);
  showToast("Adicionado ao carrinho");
});

filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if(!btn) return;
  filters.querySelectorAll(".filter").forEach(f => f.classList.remove("active"));
  btn.classList.add("active");
  renderCatalog(btn.dataset.filter);
});

/* =========================================================
   CARRINHO: lógica
   ========================================================= */
function addToCart(productId){
  const existing = cart.find(item => item.id === productId);
  if(existing){
    existing.qty += 1;
  }else{
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();
}

function updateQty(productId, delta){
  const item = cart.find(i => i.id === productId);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0){
    cart = cart.filter(i => i.id !== productId);
  }
  saveCart();
  renderCart();
}

function removeFromCart(productId){
  cart = cart.filter(i => i.id !== productId);
  saveCart();
  renderCart();
}

function cartCount(){
  return cart.reduce((sum, i) => sum + i.qty, 0);
}

/* =========================================================
   RENDER: CARRINHO
   ========================================================= */
const cartItemsEl = document.getElementById("cartItems");
const cartCountEl = document.getElementById("cartCount");

function renderCart(){
  cartCountEl.textContent = cartCount();

  if(cart.length === 0){
    cartItemsEl.innerHTML = `<p class="cart-empty">Seu carrinho está vazio.<br>Adicione peças do catálogo para começar.</p>`;
    return;
  }

  cartItemsEl.innerHTML = cart.map(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if(!product) return "";
    return `
      <div class="cart-item" data-id="${product.id}">
        <img src="${product.image}" alt="${product.name}" class="cart-item__img">
        <div>
          <p class="cart-item__name">${product.name}</p>
          <div class="cart-item__qty">
            <button class="qty-btn" data-qty="-1" aria-label="Diminuir quantidade">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-qty="1" aria-label="Aumentar quantidade">+</button>
          </div>
        </div>
        <button class="cart-item__remove" data-remove aria-label="Remover ${product.name}">remover</button>
      </div>
    `;
  }).join("");
}

cartItemsEl.addEventListener("click", (e) => {
  const row = e.target.closest(".cart-item");
  if(!row) return;
  const id = row.dataset.id;

  const qtyBtn = e.target.closest("[data-qty]");
  if(qtyBtn){
    updateQty(id, parseInt(qtyBtn.dataset.qty, 10));
    return;
  }
  if(e.target.closest("[data-remove]")){
    removeFromCart(id);
  }
});

/* =========================================================
   DRAWER: abrir / fechar
   ========================================================= */
const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const cartBtn = document.getElementById("cartBtn");
const cartClose = document.getElementById("cartClose");

function openCart(){
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeCart(){
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  document.body.style.overflow = "";
}

cartBtn.addEventListener("click", openCart);
cartClose.addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);
document.addEventListener("keydown", (e) => {
  if(e.key === "Escape") closeCart();
});

/* =========================================================
   CHECKOUT: montar mensagem do WhatsApp
   ========================================================= */
function buildWhatsAppMessage(){
  const lines = ["Olá! Quero fazer um pedido:", ""];

  cart.forEach(item => {
    const product = PRODUCTS.find(p => p.id === item.id);
    if(!product) return;
    lines.push(`• ${product.name} — Qtd: ${item.qty}`);
  });

  const customMsg = document.getElementById("cartMessage").value.trim();
  if(customMsg){
    lines.push("", "Observações:", customMsg);
  }

  return lines.join("\n");
}

function whatsappLink(message){
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if(cart.length === 0){
    showToast("Seu carrinho está vazio");
    return;
  }
  window.open(whatsappLink(buildWhatsAppMessage()), "_blank");
});

/* botões de "personalizado" e rodapé também levam ao WhatsApp */
const customWhatsBtn = document.getElementById("customWhatsBtn");
if(customWhatsBtn){
  const msg = "Olá! Quero fazer uma peça personalizada. Minha ideia é: ";
  customWhatsBtn.href = whatsappLink(msg);
}

const footerWhatsLink = document.getElementById("footerWhatsLink");
if(footerWhatsLink){
  footerWhatsLink.href = whatsappLink("Olá! Vim pelo site e queria tirar uma dúvida.");
  footerWhatsLink.textContent = formatPhoneDisplay(WHATSAPP_NUMBER);
}

/* Instagram: header, seção "sobre" e rodapé apontam para o mesmo perfil */
const instagramUrl = `https://instagram.com/${INSTAGRAM_HANDLE}`;

["headerInstaLink", "aboutInstaBtn", "footerInstaLink"].forEach(id => {
  const el = document.getElementById(id);
  if(el) el.href = instagramUrl;
});

const footerInstaLink = document.getElementById("footerInstaLink");
if(footerInstaLink) footerInstaLink.textContent = `@${INSTAGRAM_HANDLE}`;

function formatPhoneDisplay(number){
  // espera formato 55DDXXXXXXXXX -> exibe (DD) XXXXX-XXXX
  const digits = number.replace(/\D/g, "");
  const local = digits.slice(2); // remove código do país
  if(local.length === 11){
    return `(${local.slice(0,2)}) ${local.slice(2,7)}-${local.slice(7)}`;
  }
  return number;
}

/* =========================================================
   MENU MOBILE
   ========================================================= */
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  menuToggle.classList.toggle("open");
  nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menuToggle.classList.remove("open");
    nav.classList.remove("open");
  });
});

/* =========================================================
   TOAST
   ========================================================= */
let toastTimer;
function showToast(text){
  let toast = document.querySelector(".toast");
  if(!toast){
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

/* =========================================================
   INIT
   ========================================================= */
document.getElementById("year").textContent = new Date().getFullYear();
renderCatalog();
renderCart();