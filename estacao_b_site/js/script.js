
const products = {
  hamburgueres: [
    { id: 1, name: 'Misto Tradicional', desc: 'Tradicional sabor Estação B', price: 6.44, emoji: '🍔' },
    { id: 2, name: 'Pão com Ovo Top', desc: 'Com ovo estrelado especial', price: 5.49, emoji: '🍔', tag: 'mais-pedido' },
    { id: 3, name: 'Egg Burger', desc: 'Burger com ovo e queijo', price: 8.95, emoji: '🍔' },
    { id: 4, name: 'X-Salada Top', desc: 'Com alface, tomate e queijo', price: 5.35, emoji: '🍔', tag: 'novo' },
    { id: 5, name: 'Duplo X – Burger Top', desc: 'Dois smash burgers suculentos', price: 11.49, emoji: '🍔', oldPrice: 12.99 },
    { id: 6, name: 'X-Bacon', desc: 'Com bacon crocante artesanal', price: 14.63, emoji: '🍔' },
  ],
  dogao: [
    { id: 10, name: 'Dogão Tradicional 30cm', desc: 'Molho especial da casa', price: 5.50, emoji: '🌭' },
    { id: 11, name: 'Dogão Malagueta Top', desc: 'Com catupiry e bacon', price: 18.99, emoji: '🌭', tag: 'mais-pedido' },
    { id: 12, name: 'Dogão Malagueta', desc: 'Sabor ardente especial', price: 10.99, emoji: '🌭' },
    { id: 13, name: 'Misto Execução 30cm', desc: 'O melhor da execução', price: 15.49, emoji: '🌭' },
    { id: 14, name: 'Dogão Dourado', desc: 'Receita exclusiva Estação B', price: 24.95, emoji: '🌭' },
    { id: 15, name: 'Duplo Doguinho Tradicional', desc: '2 doglinhoss na brasa', price: 13.99, emoji: '🌭', tag: 'novo' },
  ],
  combos: [
    { id: 20, name: 'Combo Hambúrguer + Refrigerante + Batata Gorda', desc: 'O combo completo da casa', price: 35.99, emoji: '🍟' },
    { id: 21, name: 'Combo 3 Amendoins + Refri Uma', desc: 'Petisco + bebida gelada', price: 26.95, oldPrice: 29.99, emoji: '🍟', tag: 'mais-pedido' },
    { id: 22, name: 'Combo 1 Doglinho Especial + Batata Gorda', desc: 'Dog + batata crocante', price: 7.00, emoji: '🍟' },
    { id: 23, name: 'Combo Cachorro + Fritas + Hambúrguer + Açaí 300ml', desc: 'Mega combo família', price: 12.88, emoji: '🍟', tag: 'novo' },
    { id: 24, name: 'Combo Cogulas Tradicionais', desc: 'Acompanhamento especial', price: 8.99, emoji: '🍟' },
  ],
  porcoes: [
    { id: 30, name: 'Batata Crispe Crocante', desc: 'Crocante por fora, macia por dentro', price: 11.93, emoji: '🍗' },
    { id: 31, name: 'Batata Grandão 400g', desc: 'Para compartilhar!', price: 15.99, emoji: '🍗', tag: 'mais-pedido' },
    { id: 32, name: 'Batata Gourmet Cheddar Bacon, Calabresa 50g', desc: 'Batata premium', price: 38.90, emoji: '🍗' },
    { id: 33, name: 'Costelão de Frango M', desc: 'Costelão grelhado suculento', price: 24.90, emoji: '🍗' },
    { id: 34, name: 'Nuggets 300g', desc: '10 nuggets crocantes', price: 14.11, emoji: '🍗' },
  ],
  acai: [
    { id: 40, name: 'Food Table Lanete Santana', desc: 'Açaí cremoso 300ml', price: 38.72, emoji: '🍨' },
    { id: 41, name: 'Iogurte Açaí 300ml', desc: 'Iogurte com açaí natural', price: 9.99, emoji: '🍨', tag: 'novo' },
    { id: 42, name: 'Pudim Torta de Limão com Leite, Santana 50g', desc: 'Sobremesa especial', price: 14.99, emoji: '🍨' },
    { id: 43, name: 'Açaí 270ml', desc: 'Açaí puro da Amazônia', price: 8.50, emoji: '🍨', tag: 'mais-pedido' },
    { id: 44, name: 'Shake de Açaí', desc: 'Shake gelado cremoso', price: 14.18, oldPrice: 16.99, emoji: '🍨' },
  ],
  bebidas: [
    { id: 50, name: 'RedBull Lata Tradicional 250ml', desc: '', price: 12.49, emoji: '🥤' },
    { id: 51, name: 'Laranjinha 1 litro', desc: '', price: 7.99, emoji: '🥤' },
    { id: 52, name: 'Suco de Laranja Natural 500ml', desc: '', price: 3.49, emoji: '🥤' },
    { id: 53, name: 'Água Mineral 500ml', desc: '', price: 3.49, emoji: '💧' },
    { id: 54, name: 'Coca-Cola 2 litros', desc: '', price: 15.99, emoji: '🥤', tag: 'mais-pedido' },
    { id: 55, name: 'Água com gás 500ml', desc: '', price: 3.49, emoji: '💧' },
  ],
  guloseimas: [
    { id: 60, name: 'Mix de Melancia 1 caixa', desc: '', price: 1.60, emoji: '🍬' },
    { id: 61, name: 'Tubaina Frost 7g', desc: '', price: 1.39, emoji: '🍭' },
    { id: 62, name: 'Halls', desc: '', price: 1.70, emoji: '🍬' },
    { id: 63, name: 'Nego Bom', desc: '', price: 1.50, emoji: '🍭' },
    { id: 64, name: 'Cera de Banana', desc: '', price: 1.10, emoji: '🍬' },
    { id: 65, name: 'Trident', desc: '', price: 1.20, emoji: '🍬' },
  ],
};

let cart = [];

function renderProducts() {
  Object.keys(products).forEach(cat => {
    const grid = document.getElementById('grid-' + cat);
    if (!grid) return;
    grid.innerHTML = products[cat].map(p => `
      <div class="product-card" onclick="addToCart(${p.id}, '${cat}')">
        <div class="product-img">${p.emoji}
          ${p.tag ? `<span class="tag ${p.tag}">${p.tag === 'novo' ? 'Novo' : 'Mais Pedido'}</span>` : ''}
        </div>
        <div class="product-info">
          <div>
            <div class="product-name">${p.name}</div>
            ${p.desc ? `<div class="product-desc">${p.desc}</div>` : ''}
          </div>
          <div class="price-row">
            <div>
              ${p.oldPrice ? `<div class="price-old">R$ ${p.oldPrice.toFixed(2).replace('.', ',')}</div>` : ''}
              <div class="price">R$ ${p.price.toFixed(2).replace('.', ',')}</div>
            </div>
            <button class="add-btn" onclick="event.stopPropagation(); addToCart(${p.id}, '${cat}')">+</button>
          </div>
        </div>
      </div>
    `).join('');
  });
  renderSugestoes();
}

function addToCart(id, cat) {
  const p = products[cat].find(x => x.id === id);
  if (!p) return;
  const existing = cart.find(x => x.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...p, qty: 1 });
  }
  updateCart();
  showToast(`${p.emoji} ${p.name} adicionado!`);
}

function removeFromCart(id) {
  const idx = cart.findIndex(x => x.id === id);
  if (idx === -1) return;
  if (cart[idx].qty > 1) {
    cart[idx].qty--;
  } else {
    cart.splice(idx, 1);
  }
  updateCart();
}

function clearCart() {
  cart = [];
  updateCart();
}

function updateCart() {
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0) + (cart.length ? 6 : 0);
  const totalStr = 'R$ ' + total.toFixed(2).replace('.', ',');
  document.getElementById('cart-total').textContent = totalStr;
  document.getElementById('bottom-total-val').textContent = totalStr;
  document.getElementById('cart-count').textContent = cart.reduce((s, x) => s + x.qty, 0);

  const list = document.getElementById('cart-items-list');
  if (cart.length === 0) {
    list.innerHTML = '<div style="padding:24px 16px; text-align:center; color:#aaa; font-size:0.85rem;">Seu carrinho está vazio 🛒</div>';
    document.getElementById('sugestoes-section').style.display = 'none';
    document.getElementById('bottom-bar').classList.remove('visible');
  } else {
    list.innerHTML = cart.map(item => `
      <div class="cart-item">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${item.name}</div>
          ${item.desc ? `<div class="cart-item-desc">${item.desc}</div>` : ''}
          <div class="cart-item-price">R$ ${(item.price * item.qty).toFixed(2).replace('.', ',')}</div>
          <div class="qty-control">
            <button class="qty-btn" onclick="removeFromCart(${item.id})">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="addFromCart(${item.id})">+</button>
          </div>
        </div>
      </div>
    `).join('');
    document.getElementById('sugestoes-section').style.display = 'block';
    if (window.matchMedia('(max-width: 768px)').matches) {
      document.getElementById('bottom-bar').classList.add('visible');
    } else {
      document.getElementById('bottom-bar').classList.remove('visible');
    }
  }
}

function addFromCart(id) {
  for (const cat of Object.keys(products)) {
    const p = products[cat].find(x => x.id === id);
    if (p) { addToCart(id, cat); return; }
  }
}

function renderSugestoes() {
  const all = Object.values(products).flat();
  const picks = all.filter((_, i) => i % 3 === 0).slice(0, 6);
  document.getElementById('sugestoes-list').innerHTML = picks.map(p => `
    <div class="sug-card" onclick="addToCart(${p.id}, findCat(${p.id}))">
      <div class="sug-img">${p.emoji}</div>
      <div class="sug-price">R$ ${p.price.toFixed(2).replace('.', ',')}</div>
    </div>
  `).join('');
}

window.findCat = function(id) {
  for (const cat of Object.keys(products)) {
    if (products[cat].find(x => x.id === id)) return cat;
  }
  return 'hamburgueres';
};

function filterCat(btn, cat) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const sec = document.getElementById('sec-' + cat);
  if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function selectPag(btn) {
  document.querySelectorAll('.pag-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function selectEntrega(btn) {
  document.querySelectorAll('.entrega-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
}

function toggleCart() {
  const sidebar = document.getElementById('cart-sidebar');
  sidebar.style.display = sidebar.style.display === 'none' ? 'flex' : 'none';
  sidebar.style.flexDirection = 'column';
}

function verMais(cat) {
  showToast('Carregando mais produtos...');
}

function confirmarPedido() {
  if (cart.length === 0) { showToast('Adicione itens ao carrinho primeiro!'); return; }
  showToast('✅ Pedido confirmado! Aguarde a confirmação.');
}

function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2500);
}

renderProducts();

// Mantém a barra inferior exclusiva para telas de celular.
function syncCartResponsive() {
  const bottomBar = document.getElementById('bottom-bar');
  if (!bottomBar) return;
  const hasItems = cart.length > 0;
  bottomBar.classList.toggle('visible',
    hasItems && window.matchMedia('(max-width: 768px)').matches
  );
}
window.addEventListener('resize', syncCartResponsive);


// Carrossel dos banners: transição suave, troca automática e controles manuais.
(function initBannerCarousel() {
  const root = document.getElementById('banner-slider');
  if (!root) return;
  const slides = Array.from(root.querySelectorAll('.banner-slide'));
  const dots = Array.from(root.querySelectorAll('.banner-dots button'));
  if (slides.length < 2) return;

  let current = 0;
  let intervalId;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle('active', i === current));
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
      dot.setAttribute('aria-pressed', String(i === current));
    });
  }

  function startAutoplay() {
    window.clearInterval(intervalId);
    intervalId = window.setInterval(() => showSlide(current + 1), 5500);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      showSlide(index);
      startAutoplay();
    });
  });

  root.addEventListener('mouseenter', () => window.clearInterval(intervalId));
  root.addEventListener('mouseleave', startAutoplay);
  startAutoplay();
})();

// Abertura com duração mínima aproximada de 3,5 segundos e respeito ao carregamento da página.
(function initLoader() {
  const loader = document.getElementById('site-loader');
  if (!loader) return;
  let pageLoaded = document.readyState === 'complete';
  let minimumTimeElapsed = false;

  function tryHide() {
    if (pageLoaded && minimumTimeElapsed) {
      loader.classList.add('is-hidden');
      window.setTimeout(() => loader.remove(), 600);
    }
  }

  window.addEventListener('load', () => {
    pageLoaded = true;
    tryHide();
  }, { once: true });

  window.setTimeout(() => {
    minimumTimeElapsed = true;
    tryHide();
  }, 3500);
})();
