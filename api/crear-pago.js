<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Modo Coquette ♡ — Tienda Online</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=Parisienne&display=swap');

  :root {
    --bg: #fbf3ef;
    --card-bg: #fffaf7;
    --pink-soft: #f5e1dd;
    --pink: #dca9a8;
    --rose: #a66d70;
    --dark: #70494a;
    --muted: #987b77;
    --line: #ead5d0;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background-color: var(--bg);
    color: var(--dark);
    overflow-x: hidden;
  }

  #mc-app {
    max-width: 1140px;
    margin: 0 auto;
    background: var(--bg);
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .mc-nav {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
    padding: 16px 20px;
    background: var(--card-bg);
    border-bottom: 1px solid var(--line);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .mc-nav button {
    background: transparent;
    border: 1px solid transparent;
    color: var(--dark);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 8px 18px;
    border-radius: 30px;
    cursor: pointer;
    transition: all 0.25s ease;
  }

  .mc-nav button:hover {
    background: var(--pink-soft);
    color: var(--rose);
  }

  .mc-nav button.active {
    background: var(--rose);
    color: #fff;
    box-shadow: 0 4px 12px rgba(166, 109, 112, 0.25);
  }

  .payment-banner {
    display: none;
    background: var(--pink-soft);
    border-bottom: 1px solid var(--pink);
    color: var(--dark);
    text-align: center;
    padding: 12px 20px;
    font-size: 13px;
  }

  .payment-banner button {
    background: none;
    border: none;
    color: var(--rose);
    font-weight: 600;
    margin-left: 12px;
    cursor: pointer;
    text-decoration: underline;
  }

  .mc-page {
    display: none;
    padding: 35px 20px 50px;
    animation: fadeIn 0.35s ease;
    flex: 1;
  }

  .mc-page.active { display: block; }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  .hero-showcase {
    background: radial-gradient(circle at center, #fffaf7 0%, #f6e3df 100%);
    border: 1px solid var(--line);
    border-radius: 24px;
    padding: 45px 25px;
    text-align: center;
    position: relative;
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(112, 73, 74, 0.05);
  }

  .sparkle-top {
    font-size: 18px;
    color: var(--rose);
    letter-spacing: 8px;
    margin-bottom: 18px;
  }

  .logo-frame {
    position: relative;
    width: 270px;
    height: 270px;
    margin: 0 auto 24px;
    padding: 10px;
    border-radius: 50%;
    background: linear-gradient(135deg, #fff, #f2d5d0);
    border: 2px solid var(--pink);
    box-shadow: 0 12px 28px rgba(166, 109, 112, 0.18);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .logo-frame::before {
    content: '';
    position: absolute;
    inset: -8px;
    border-radius: 50%;
    border: 1px dashed var(--rose);
    opacity: 0.5;
  }

  .logo-frame img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 50%;
  }

  .logo-fallback {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    background: #fbf3ef;
    padding: 15px;
  }

  .logo-fallback .title {
    font-family: 'Playfair Display', serif;
    font-size: 34px;
    line-height: 0.95;
    color: var(--dark);
  }

  .logo-fallback .script {
    font-family: 'Parisienne', cursive;
    font-size: 40px;
    color: var(--rose);
    margin-top: -4px;
  }

  .hero-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(26px, 4vw, 36px);
    font-weight: 400;
    margin-bottom: 12px;
    color: var(--dark);
  }

  .hero-desc {
    max-width: 560px;
    margin: 0 auto 28px;
    font-size: 14px;
    line-height: 1.7;
    color: var(--muted);
  }

  .cta-btn {
    background: var(--rose);
    color: #fff;
    border: none;
    padding: 13px 32px;
    border-radius: 30px;
    font-size: 13px;
    letter-spacing: 1px;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.25s, transform 0.2s;
  }

  .cta-btn:hover {
    background: var(--dark);
    transform: translateY(-2px);
  }

  .section-header {
    text-align: center;
    margin: 45px 0 25px;
  }

  .section-header h2 {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 400;
  }

  .section-header p {
    font-size: 13px;
    color: var(--muted);
    margin-top: 6px;
  }

  .tools {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
    margin-bottom: 22px;
  }

  .tools input, .tools select {
    border: 1px solid var(--line);
    background: #fff;
    border-radius: 25px;
    padding: 11px 18px;
    color: var(--dark);
    font-family: inherit;
    font-size: 13px;
    outline: none;
  }

  .tools input { flex: 1; min-width: 200px; }

  .categories {
    display: flex;
    justify-content: center;
    gap: 8px;
    flex-wrap: wrap;
    margin-bottom: 30px;
  }

  .categories button {
    border: 1px solid var(--pink);
    background: var(--card-bg);
    color: var(--dark);
    border-radius: 25px;
    padding: 8px 18px;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .categories button.active, .categories button:hover {
    background: var(--rose);
    color: #fff;
    border-color: var(--rose);
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 22px;
  }

  .product-card {
    background: var(--card-bg);
    border: 1px solid var(--line);
    border-radius: 16px;
    overflow: hidden;
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    display: flex;
    flex-direction: column;
  }

  .product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 24px rgba(112, 73, 74, 0.08);
  }

  .photo-box {
    height: 250px;
    background: #f4e5e1;
    position: relative;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .photo-box img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  .product-card:hover .photo-box img {
    transform: scale(1.04);
  }

  .photo-placeholder {
    font-size: 48px;
    color: var(--rose);
  }

  .p-details {
    padding: 16px;
    text-align: center;
    display: flex;
    flex-direction: column;
    flex: 1;
    justify-content: space-between;
  }

  .p-cat {
    font-size: 10px;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: var(--muted);
  }

  .p-name {
    font-family: 'Playfair Display', serif;
    font-size: 17px;
    margin: 6px 0 8px;
    color: var(--dark);
  }

  .p-price {
    font-size: 18px;
    font-weight: 600;
    color: var(--rose);
    margin-bottom: 12px;
  }

  .add-cart-btn {
    background: var(--pink-soft);
    color: var(--dark);
    border: 1px solid var(--pink);
    border-radius: 25px;
    padding: 9px 16px;
    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 500;
    letter-spacing: 0.5px;
    cursor: pointer;
    transition: all 0.2s ease;
    width: 100%;
  }

  .add-cart-btn:hover {
    background: var(--rose);
    color: #fff;
    border-color: var(--rose);
  }

  .add-cart-btn.added {
    background: var(--dark);
    color: #fff;
    border-color: var(--dark);
  }

  .social-box {
    max-width: 550px;
    margin: 20px auto;
    background: var(--card-bg);
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 35px 25px;
    text-align: center;
  }

  .contact-phone-highlight {
    margin: 16px 0 8px;
    font-size: 18px;
    font-weight: 600;
    color: var(--rose);
  }

  .social-links {
    display: flex;
    justify-content: center;
    gap: 12px;
    margin-top: 20px;
    flex-wrap: wrap;
  }

  .social-pill {
    text-decoration: none;
    border: 1px solid var(--rose);
    color: var(--dark);
    padding: 10px 20px;
    border-radius: 30px;
    font-size: 13px;
    transition: all 0.2s;
  }

  .social-pill:hover {
    background: var(--rose);
    color: #fff;
  }

  footer {
    text-align: center;
    padding: 28px 15px 85px;
    border-top: 1px solid var(--line);
    font-size: 11px;
    letter-spacing: 1.5px;
    color: var(--muted);
    background: var(--card-bg);
  }

  /* CARRITO FLOTANTE Y PANEL LATERAL */
  .cart-fab {
    position: fixed;
    bottom: 24px;
    right: 24px;
    background: var(--rose);
    color: #fff;
    border: 2px solid #fff;
    border-radius: 50px;
    padding: 13px 22px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    box-shadow: 0 8px 24px rgba(112, 73, 74, 0.28);
    display: flex;
    align-items: center;
    gap: 10px;
    z-index: 900;
    transition: transform 0.2s ease, background 0.2s ease;
  }

  .cart-fab:hover {
    background: var(--dark);
    transform: translateY(-2px);
  }

  .cart-badge {
    background: var(--bg);
    color: var(--dark);
    font-size: 12px;
    font-weight: 600;
    min-width: 24px;
    height: 24px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0 6px;
  }

  .cart-overlay {
    position: fixed;
    inset: 0;
    background: rgba(112, 73, 74, 0.35);
    backdrop-filter: blur(2px);
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.3s ease;
    z-index: 950;
  }

  .cart-overlay.open {
    opacity: 1;
    pointer-events: auto;
  }

  .cart-drawer {
    position: fixed;
    top: 0;
    right: -100%;
    width: 100%;
    max-width: 425px;
    height: 100vh;
    background: var(--card-bg);
    border-left: 1px solid var(--line);
    box-shadow: -10px 0 30px rgba(112, 73, 74, 0.14);
    z-index: 1000;
    display: flex;
    flex-direction: column;
    transition: right 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .cart-drawer.open { right: 0; }

  .cart-header {
    padding: 18px 20px;
    background: var(--bg);
    border-bottom: 1px solid var(--line);
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .cart-header h3 {
    font-family: 'Playfair Display', serif;
    font-size: 20px;
    font-weight: 400;
    color: var(--dark);
  }

  .cart-close {
    background: var(--pink-soft);
    border: 1px solid var(--pink);
    color: var(--dark);
    width: 32px;
    height: 32px;
    border-radius: 50%;
    font-size: 16px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .cart-close:hover {
    background: var(--rose);
    color: #fff;
  }

  .cart-items {
    flex: 1;
    overflow-y: auto;
    padding: 16px 20px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .cart-empty {
    text-align: center;
    padding: 40px 20px;
    color: var(--muted);
    font-size: 14px;
    line-height: 1.6;
  }

  .cart-item {
    display: flex;
    gap: 12px;
    align-items: center;
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 10px 12px;
  }

  .cart-item-thumb {
    width: 50px;
    height: 50px;
    border-radius: 10px;
    background: var(--pink-soft);
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    font-size: 20px;
  }

  .cart-item-thumb img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .cart-item-info { flex: 1; min-width: 0; }

  .cart-item-title {
    font-family: 'Playfair Display', serif;
    font-size: 14px;
    color: var(--dark);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cart-item-price {
    font-size: 13px;
    color: var(--rose);
    font-weight: 600;
    margin: 2px 0 6px;
  }

  .qty-controls {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--bg);
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 2px 8px;
  }

  .qty-controls button {
    background: none;
    border: none;
    color: var(--dark);
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    padding: 0 4px;
  }

  .qty-controls span {
    font-size: 12px;
    min-width: 16px;
    text-align: center;
  }

  .cart-remove {
    background: none;
    border: none;
    color: var(--muted);
    font-size: 16px;
    cursor: pointer;
    padding: 4px;
  }

  .cart-remove:hover { color: var(--rose); }

  /* DESPACHO Y DATOS DE CONTACTO */
  .shipping-box {
    margin-top: 6px;
    background: #fff;
    border: 1px solid var(--line);
    border-radius: 14px;
    padding: 14px;
  }

  .shipping-box-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--dark);
    margin-bottom: 10px;
  }

  .shipping-radio-group {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 10px;
  }

  .shipping-option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    background: var(--bg);
    border: 1px solid var(--line);
    border-radius: 10px;
    padding: 9px 11px;
    font-size: 12px;
    cursor: pointer;
  }

  .shipping-option label {
    display: flex;
    align-items: center;
    gap: 8px;
    cursor: pointer;
    flex: 1;
  }

  .shipping-tag {
    color: var(--rose);
    font-weight: 600;
    font-size: 11px;
    white-space: nowrap;
  }

  .shipping-fields {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-top: 8px;
  }

  .shipping-fields label {
    font-size: 11px;
    color: var(--muted);
    margin-bottom: -4px;
  }

  .shipping-fields select,
  .shipping-fields input {
    width: 100%;
    border: 1px solid var(--line);
    background: var(--card-bg);
    color: var(--dark);
    border-radius: 10px;
    padding: 8px 10px;
    font-family: inherit;
    font-size: 12px;
    outline: none;
  }

  .shipping-fields input.invalid {
    border-color: #c0392b;
    background: #fff6f5;
  }

  .field-hint {
    font-size: 11px;
    color: var(--muted);
    line-height: 1.4;
  }

  .field-error {
    font-size: 11px;
    color: #b03a2e;
    font-weight: 500;
  }

  .courier-calc-links {
    display: flex;
    gap: 8px;
    flex-wrap: wrap;
    margin-top: 4px;
  }

  .courier-calc-links a {
    font-size: 11px;
    color: var(--rose);
    text-decoration: underline;
    font-weight: 500;
  }

  .cart-footer {
    padding: 14px 20px 22px;
    background: var(--bg);
    border-top: 1px solid var(--line);
  }

  .cart-summary-line {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: var(--muted);
    margin-bottom: 6px;
  }

  .cart-total-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 8px 0 14px;
    font-size: 15px;
    font-weight: 500;
  }

  .cart-total-amount {
    font-family: 'Playfair Display', serif;
    font-size: 22px;
    font-weight: 600;
    color: var(--rose);
  }

  .mp-pay-btn {
    width: 100%;
    background: var(--rose);
    color: #fff;
    border: none;
    border-radius: 30px;
    padding: 14px 20px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.8px;
    text-transform: uppercase;
    cursor: pointer;
    transition: background 0.25s ease, transform 0.2s ease;
    box-shadow: 0 6px 16px rgba(166, 109, 112, 0.25);
  }

  .mp-pay-btn:hover:not(:disabled) {
    background: var(--dark);
    transform: translateY(-1px);
  }

  .mp-pay-btn:disabled {
    opacity: 0.55;
    cursor: not-allowed;
  }

  .cart-clear-btn {
    display: block;
    width: 100%;
    background: none;
    border: none;
    color: var(--muted);
    font-size: 12px;
    margin-top: 10px;
    cursor: pointer;
    text-decoration: underline;
  }

  @media (max-width: 768px) {
    .grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
    .photo-box { height: 190px; }
    .logo-frame { width: 220px; height: 220px; }
  }

  @media (max-width: 420px) {
    .grid { grid-template-columns: 1fr; }
  }
</style>
</head>
<body>

<div id="mc-app">
  <div id="paymentBanner" class="payment-banner">
    <span id="paymentBannerText"></span>
    <button onclick="closePaymentBanner()">Cerrar</button>
  </div>

  <nav class="mc-nav">
    <button class="active" onclick="goPage('inicio', this)">Inicio</button>
    <button onclick="goPage('catalogo', this)">Catálogo</button>
    <button onclick="goPage('contacto', this)">Redes & Contacto</button>
  </nav>

  <section id="page-inicio" class="mc-page active">
    <div class="hero-showcase">
      <div class="sparkle-top">✦ ♡ 🎀 ♡ ✦</div>

      <div class="logo-frame">
        <img id="logoImg" src="" alt="Modo Coquette Logo"
             onerror="this.style.display='none'; document.getElementById('logoFallback').style.display='flex';">
        <div class="logo-fallback" id="logoFallback">
          <span style="font-size:24px; color:#a66d70;">🎀</span>
          <div class="title">Modo</div>
          <div class="script">Coquette</div>
        </div>
      </div>

      <h1 class="hero-title">Un toque de belleza, un toque de coquette ♡</h1>
      <p class="hero-desc">
        Maquillaje y accesorios seleccionados con dulzura y estilo para realzar tu esencia.
      </p>
      <button class="cta-btn" onclick="goPage('catalogo', document.querySelectorAll('.mc-nav button')[1])">
        Ver Catálogo Completo
      </button>
    </div>

    <div class="section-header">
      <h2>Favoritos de la temporada 🎀</h2>
      <p>Nuestros destacados</p>
    </div>
    <div class="grid" id="featuredGrid"></div>
  </section>

  <section id="page-catalogo" class="mc-page">
    <div class="section-header" style="margin-top:0;">
      <h2>Nuestro Catálogo ♡</h2>
      <p>Filtra por categoría o busca tu producto</p>
    </div>

    <div class="tools">
      <input type="text" id="mcSearch" placeholder="♡ Buscar producto..." oninput="renderCatalog()">
      <select id="mcSort" onchange="renderCatalog()">
        <option value="default">Ordenar por</option>
        <option value="low">Menor precio</option>
        <option value="high">Mayor precio</option>
        <option value="name">Nombre (A - Z)</option>
      </select>
    </div>

    <div class="categories" id="mcCategories">
      <button class="active" onclick="setCategory('Todos', this)">Todos</button>
      <button onclick="setCategory('Labios', this)">Labios</button>
      <button onclick="setCategory('Rostro', this)">Rostro</button>
      <button onclick="setCategory('Ojos', this)">Ojos</button>
      <button onclick="setCategory('Accesorios', this)">Accesorios</button>
      <button onclick="setCategory('Perfumes', this)">Perfumes</button>
    </div>

    <div class="grid" id="catalogGrid"></div>
  </section>

  <section id="page-contacto" class="mc-page">
    <div class="social-box">
      <div style="font-size:32px; margin-bottom:10px;">🎀</div>
      <h2 style="font-family:'Playfair Display', serif; font-weight:400; margin-bottom:10px;">
        Redes & Contacto
      </h2>
      <p style="font-size:13px; color:var(--muted); line-height:1.6;">
        ¿Te gustó algo de nuestro catálogo o ingresaste mal tu número al pedir? Contáctanos directamente ♡
      </p>
      <div class="contact-phone-highlight">
        📞 +56951124287
      </div>
      <div class="social-links">
        <a href="tel:+56951124287" class="social-pill">Llamar: +56951124287</a>
        <a href="https://wa.me/56951124287" target="_blank" class="social-pill">WhatsApp</a>
        <a href="https://www.tiktok.com/@modo_coquette?_r=1&_t=ZS-9BIKTOoyhij" target="_blank" class="social-pill">TikTok: @modo_coquette</a>
      </div>
    </div>
  </section>

  <footer>
    MODO COQUETTE ♡ — MAQUILLAJE QUE REALZA TU BELLEZA · +56951124287<br><br>
    Hecho con amor 🎀
  </footer>
</div>

<button class="cart-fab" onclick="toggleCart(true)" aria-label="Abrir carrito">
  <span>🛍️ Mi Bolsa</span>
  <span class="cart-badge" id="cartCount">0</span>
</button>

<div class="cart-overlay" id="cartOverlay" onclick="toggleCart(false)"></div>

<aside class="cart-drawer" id="cartDrawer" aria-hidden="true">
  <div class="cart-header">
    <h3>Tu Bolsa Coquette 🎀</h3>
    <button class="cart-close" onclick="toggleCart(false)" aria-label="Cerrar carrito">✕</button>
  </div>

  <div class="cart-items" id="cartItemsList"></div>

  <div class="cart-footer">
    <div class="cart-summary-line">
      <span>Productos (Mercado Pago):</span>
      <span id="cartSubtotal">$0</span>
    </div>
    <div class="cart-summary-line">
      <span>Despacho:</span>
      <span id="cartShippingSummary">$0</span>
    </div>
    <div class="cart-total-row">
      <span>Total a pagar ahora (CLP):</span>
      <span class="cart-total-amount" id="cartTotal">$0</span>
    </div>
    <button class="mp-pay-btn" id="mpPayBtn" onclick="checkoutMercadoPago()" disabled>
      Pagar con Mercado Pago ♡
    </button>
    <button class="cart-clear-btn" id="cartClearBtn" onclick="clearCart()" style="display:none;">
      Vaciar bolsa
    </button>
  </div>
</aside>

<script>
  function driveUrl(url) {
    if (!url) return '';
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
    return match ? `https://lh3.googleusercontent.com/d/${match[1]}` : url;
  }

  const logoDriveLink = 'https://drive.google.com/file/d/1WnH9Qxmqn9FP4NZ5jzOhUzDpuOiuhBoS/view';

  const products = [
    { id: 1, name: 'Rubor', category: 'Rostro', price: 2000, featured: true, image: 'https://drive.google.com/file/d/11ltPFqy5VrSEAio2WACvDpcvvKuO8ZUD/view', emoji: '🌸' },
    { id: 2, name: 'Polvo de Hadas', category: 'Rostro', price: 1800, featured: false, image: 'https://drive.google.com/file/d/1_e_gfT6q_ZXCzs2wrogcsrddiQyZHXhI/view', emoji: '✨' },
    { id: 3, name: 'Polvo Banana', category: 'Rostro', price: 2000, featured: false, image: 'https://drive.google.com/file/d/13Ijgm6mAL32rrSFtSWkECdKX8Jt4LGjx/view', emoji: '💛' },
    { id: 4, name: 'Perfume dup Valentino', category: 'Perfumes', price: 1800, featured: false, image: 'https://drive.google.com/file/d/19-4-NE8WVUqobl0iBqY_61EsVtNSd2yw/view', emoji: '🎀' },
    { id: 5, name: 'Perfume dup La Vie Est Belle', category: 'Perfumes', price: 1800, featured: true, image: 'https://drive.google.com/file/d/11pqtcqoOZQmS16EQK7WNBWwkULD1O9WB/view', emoji: '🌷' },
    { id: 6, name: 'Lip Oil Miel Hidratante', category: 'Labios', price: 1500, featured: true, image: 'https://drive.google.com/file/d/1UvCmKsm3Ix4dxQN_oY48a9qHPBMDNs4t/view', emoji: '🍯' },
    { id: 7, name: 'Labial dup Maybelline', category: 'Labios', price: 1800, featured: false, image: 'https://drive.google.com/file/d/1cq5FwASrLDI6neP23KJp6RkMIAbxFhhI/view', emoji: '💄' },
    { id: 8, name: 'Iluminador dup Sheglam', category: 'Rostro', price: 2500, featured: true, image: 'https://drive.google.com/file/d/1CZW7BSFA_hfh274Rkoiq_raOe5yk225d/view', emoji: '🌟' },
    { id: 9, name: 'Glossy Mágico', category: 'Labios', price: 2000, featured: false, image: 'https://drive.google.com/file/d/15yjuIkqvfCBZ7Sc4o6NyzpsdOuWhRITE/view', emoji: '✨' },
    { id: 10, name: 'Gloss dup Maybelline', category: 'Labios', price: 1500, featured: false, image: 'https://drive.google.com/file/d/1e3_psLLjWdbWNzgGlnQFmSZl20sraFOO/view', emoji: '💋' },
    { id: 11, name: 'Esponjas', category: 'Accesorios', price: 900, featured: false, image: 'https://drive.google.com/file/d/1YgJxrQeBk28dKcclr9pGhSFWR_q3QHGB/view', emoji: '🩷' },
    { id: 12, name: 'Encrespador', category: 'Accesorios', price: 1500, featured: true, image: 'https://drive.google.com/file/d/1KAJPdBbulXaGeKoCryv5W7FAYLq3ePCb/view', emoji: '♡' },
    { id: 13, name: 'Base Mate', category: 'Rostro', price: 2500, featured: false, image: 'https://drive.google.com/file/d/15sYpjt6NWnlDRKspWNdYD7beU7-oD3s8/view', emoji: '🧴' },
    { id: 14, name: 'Base dup Maybelline', category: 'Rostro', price: 3500, featured: false, image: 'https://drive.google.com/file/d/1AUh4AICdjKb-TuaNnXTBIZ4Qt2gFKk04/view', emoji: '🤎' },
    { id: 15, name: 'Sombras', category: 'Ojos', price: 1500, featured: true, image: 'https://drive.google.com/file/d/1Qt9o-vfFu8PD2BwBD2iw7mQGQW0HDJDY/view', emoji: '🎨' }
  ];

  // ==========================================
  // DESPACHO LÍNEA 5 ($0) + COURIER POR PAGAR
  // ==========================================
  const LINEA_5_STATIONS = [
    'Plaza de Maipú', 'Santiago Bueras', 'Del Sol', 'Monte Tabor',
    'Las Parcelas', 'Laguna Sur', 'Barrancas', 'Pudahuel',
    'San Pablo', 'Lo Prado', 'Blanqueado', 'Gruta de Lourdes',
    'Quinta Normal', 'Cumming', 'Santa Ana', 'Plaza de Armas'
  ];

  const METRO_DAYS = ['Miércoles', 'Viernes'];

  const METRO_SLOTS = [
    '10:00', '10:30', '11:00', '11:30',
    '12:00', '12:30', '13:00', '13:30',
    '14:00', '14:30', '15:00', '15:30', '16:00'
  ];

  const SHIPPING_STORAGE_KEY = 'modo_coquette_shipping_v2';
  const CUSTOMER_STORAGE_KEY = 'modo_coquette_customer_v1';

  let shippingState = Object.assign({
    method: 'metro', // 'metro' | 'courier'
    station: LINEA_5_STATIONS[0],
    day: METRO_DAYS[0],
    slot: METRO_SLOTS[0],
    courier: 'Starken',
    destination: ''
  }, JSON.parse(localStorage.getItem(SHIPPING_STORAGE_KEY) || '{}'));

  let customerState = Object.assign({
    name: '',
    phone: ''
  }, JSON.parse(localStorage.getItem(CUSTOMER_STORAGE_KEY) || '{}'));

  // Validación estándar móvil Chile: +569 + 8 dígitos (acepta espacios/guiones y normaliza a +569XXXXXXXX)
  function normalizeChileMobile(raw) {
    if (!raw) return null;
    const digits = String(raw).replace(/\D/g, '');
    let subscriber8 = '';
    if (digits.length === 11 && digits.startsWith('569')) {
      subscriber8 = digits.slice(3);
    } else if (digits.length === 9 && digits.startsWith('9')) {
      subscriber8 = digits.slice(1);
    } else {
      return null;
    }
    if (!/^\d{8}$/.test(subscriber8)) return null;
    // Rechazar secuencias obviamente inválidas como 00000000 o 11111111
    if (/^(\d)\1{7}$/.test(subscriber8)) return null;
    return `+569${subscriber8}`;
  }

  function validateCustomer() {
    const cleanName = (customerState.name || '').trim();
    const normalizedPhone = normalizeChileMobile(customerState.phone);
    return {
      nameValid: cleanName.length >= 2,
      phoneValid: Boolean(normalizedPhone),
      normalizedPhone: normalizedPhone || ''
    };
  }

  function saveShipping() {
    localStorage.setItem(SHIPPING_STORAGE_KEY, JSON.stringify(shippingState));
    updateSummaryTotals();
  }

  function saveCustomer() {
    localStorage.setItem(CUSTOMER_STORAGE_KEY, JSON.stringify(customerState));
    updateValidationUI();
  }

  function getShippingInfo() {
    if (shippingState.method === 'courier') {
      return {
        method: 'courier',
        cost: 0, // Por pagar directamente en sucursal/retiro
        label: `${shippingState.courier} (Por pagar)${shippingState.destination ? ' - ' + shippingState.destination.trim() : ''}`
      };
    }
    return {
      method: 'metro',
      cost: 0,
      label: `Metro L5 ${shippingState.station} (${shippingState.day} ${shippingState.slot})`
    };
  }

  let currentCategory = 'Todos';
  const formatCLP = n => '$' + Number(n || 0).toLocaleString('es-CL');

  const CART_STORAGE_KEY = 'modo_coquette_cart_v1';
  let cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY)) || [];

  function saveCart() {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    renderCart();
  }

  function toggleCart(open) {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (open) {
      drawer.classList.add('open');
      overlay.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
    } else {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
    }
  }

  function addToCart(productId, btnEl) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        emoji: product.emoji,
        qty: 1
      });
    }

    saveCart();

    if (btnEl) {
      const originalText = btnEl.textContent;
      btnEl.textContent = '¡Agregado! 🎀';
      btnEl.classList.add('added');
      setTimeout(() => {
        btnEl.textContent = originalText;
        btnEl.classList.remove('added');
      }, 900);
    }
  }

  function updateQty(productId, delta) {
    const index = cart.findIndex(item => item.id === productId);
    if (index === -1) return;

    cart[index].qty += delta;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveCart();
  }

  function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
  }

  function clearCart() {
    cart = [];
    saveCart();
  }

  function updateSummaryTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = getShippingInfo();

    document.getElementById('cartSubtotal').textContent = formatCLP(subtotal);
    document.getElementById('cartShippingSummary').textContent =
      shipping.method === 'courier' ? `Por pagar (${shipping.courier})` : 'Gratis ($0)';
    document.getElementById('cartTotal').textContent = formatCLP(subtotal);
  }

  function updateValidationUI() {
    const payBtn = document.getElementById('mpPayBtn');
    if (cart.length === 0) {
      payBtn.disabled = true;
      return;
    }

    const v = validateCustomer();
    const nameInput = document.getElementById('custName');
    const phoneInput = document.getElementById('custPhone');
    const phoneErr = document.getElementById('phoneError');
    const nameErr = document.getElementById('nameError');

    if (nameInput && nameErr) {
      const touchedName = (customerState.name || '').length > 0;
      nameInput.classList.toggle('invalid', touchedName && !v.nameValid);
      nameErr.textContent = (touchedName && !v.nameValid) ? 'Ingresa tu nombre y apellido.' : '';
    }

    if (phoneInput && phoneErr) {
      const touchedPhone = (customerState.phone || '').length > 0;
      phoneInput.classList.toggle('invalid', touchedPhone && !v.phoneValid);
      phoneErr.textContent = (touchedPhone && !v.phoneValid)
        ? 'Ingresa un celular válido de Chile: +569 seguido de 8 dígitos (ej: +56912345678).'
        : '';
    }

    const destValid = shippingState.method !== 'courier' || (shippingState.destination || '').trim().length >= 2;
    payBtn.disabled = !(v.nameValid && v.phoneValid && destValid);
  }

  function buildShippingAndCustomerHTML() {
    const isMetro = shippingState.method === 'metro';

    const stationsOptions = LINEA_5_STATIONS.map(st =>
      `<option value="${st}" ${shippingState.station === st ? 'selected' : ''}>${st}</option>`
    ).join('');

    const daysOptions = METRO_DAYS.map(d =>
      `<option value="${d}" ${shippingState.day === d ? 'selected' : ''}>${d}</option>`
    ).join('');

    const slotsOptions = METRO_SLOTS.map(s =>
      `<option value="${s}" ${shippingState.slot === s ? 'selected' : ''}>${s} hrs</option>`
    ).join('');

    return `
      <div class="shipping-box">
        <div class="shipping-box-title">Tus datos de contacto ♡</div>
        <div class="shipping-fields">
          <label for="custName">Nombre completo (obligatorio):</label>
          <input type="text" id="custName" placeholder="Ej: Valentina Pérez" value="${customerState.name || ''}"
            oninput="customerState.name = this.value; saveCustomer();">
          <div id="nameError" class="field-error"></div>

          <label for="custPhone">Teléfono celular Chile +569 (obligatorio):</label>
          <input type="tel" id="custPhone" placeholder="+56912345678" value="${customerState.phone || ''}"
            oninput="customerState.phone = this.value; saveCustomer();">
          <div class="field-hint">Formato: +569 y 8 dígitos. Si te equivocas, avísanos al +56951124287.</div>
          <div id="phoneError" class="field-error"></div>
        </div>
      </div>

      <div class="shipping-box">
        <div class="shipping-box-title">Selecciona tu despacho ♡</div>
        <div class="shipping-radio-group">
          <div class="shipping-option" onclick="setShippingMethod('metro')">
            <label>
              <input type="radio" name="shipMethod" ${isMetro ? 'checked' : ''}>
              <span>Metro Línea 5 (Mié y Vie · 10:00–16:00)</span>
            </label>
            <span class="shipping-tag">GRATIS</span>
          </div>

          <div class="shipping-option" onclick="setShippingMethod('courier')">
            <label>
              <input type="radio" name="shipMethod" ${!isMetro ? 'checked' : ''}>
              <span>Starken / Bluexpress (Por pagar)</span>
            </label>
            <span class="shipping-tag">POR PAGAR</span>
          </div>
        </div>

        ${isMetro ? `
          <div class="shipping-fields">
            <label for="metroStation">Estación Línea 5 (Plaza de Maipú a Plaza de Armas):</label>
            <select id="metroStation" onchange="shippingState.station = this.value; saveShipping();">
              ${stationsOptions}
            </select>

            <label for="metroDay">Día (Miércoles o Viernes):</label>
            <select id="metroDay" onchange="shippingState.day = this.value; saveShipping();">
              ${daysOptions}
            </select>

            <label for="metroSlot">Horario cada 30 min (10:00 a 16:00):</label>
            <select id="metroSlot" onchange="shippingState.slot = this.value; saveShipping();">
              ${slotsOptions}
            </select>
          </div>
        ` : `
          <div class="shipping-fields">
            <label for="courierSelect">Selecciona courier (se paga al retirar/recibir):</label>
            <select id="courierSelect" onchange="shippingState.courier = this.value; saveShipping();">
              <option value="Starken" ${shippingState.courier === 'Starken' ? 'selected' : ''}>Starken (Por pagar)</option>
              <option value="Bluexpress" ${shippingState.courier === 'Bluexpress' ? 'selected' : ''}>Bluexpress (Por pagar)</option>
            </select>

            <label for="courierDest">Sucursal o comuna de destino (obligatorio):</label>
            <input type="text" id="courierDest" placeholder="Ej: Sucursal Maipú o ciudad destino..."
              value="${shippingState.destination || ''}"
              oninput="shippingState.destination = this.value; saveShipping(); updateValidationUI();">

            <div class="field-hint">
              No se cobra envío en esta web (solo productos). Calcula tu tarifa estimada antes en:
            </div>
            <div class="courier-calc-links">
              <a href="https://www.starken.cl/cotizador" target="_blank" rel="noopener">Cotizador Starken ↗</a>
              <a href="https://www.bluexpress.cl/" target="_blank" rel="noopener">Sitio Bluexpress ↗</a>
            </div>
          </div>
        `}
      </div>
    `;
  }

  function setShippingMethod(method) {
    shippingState.method = method;
    saveShipping();
    renderCart();
  }

  function renderCart() {
    const listEl = document.getElementById('cartItemsList');
    const countEl = document.getElementById('cartCount');
    const payBtn = document.getElementById('mpPayBtn');
    const clearBtn = document.getElementById('cartClearBtn');

    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    countEl.textContent = totalItems;

    if (cart.length === 0) {
      listEl.innerHTML = `
        <div class="cart-empty">
          <div style="font-size:36px; margin-bottom:10px;">🎀</div>
          Tu bolsa está vacía.<br>Explora el catálogo y agrega tus favoritos ♡
        </div>
      `;
      payBtn.disabled = true;
      clearBtn.style.display = 'none';
      updateSummaryTotals();
      return;
    }

    clearBtn.style.display = 'block';

    const itemsHTML = cart.map(item => {
      const thumbSrc = driveUrl(item.image);
      const thumbHTML = thumbSrc
        ? `<img src="${thumbSrc}" alt="${item.name}" onerror="this.outerHTML='${item.emoji}'">`
        : item.emoji;

      return `
        <div class="cart-item">
          <div class="cart-item-thumb">${thumbHTML}</div>
          <div class="cart-item-info">
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">${formatCLP(item.price * item.qty)}</div>
            <div class="qty-controls">
              <button onclick="updateQty(${item.id}, -1)" aria-label="Restar">−</button>
              <span>${item.qty}</span>
              <button onclick="updateQty(${item.id}, 1)" aria-label="Sumar">+</button>
            </div>
          </div>
          <button class="cart-remove" onclick="removeFromCart(${item.id})" title="Eliminar">✕</button>
        </div>
      `;
    }).join('');

    listEl.innerHTML = itemsHTML + buildShippingAndCustomerHTML();
    updateSummaryTotals();
    updateValidationUI();
  }

  async function checkoutMercadoPago() {
    if (cart.length === 0) return;

    const v = validateCustomer();
    if (!v.nameValid) {
      alert('Por favor ingresa tu nombre completo ♡');
      return;
    }
    if (!v.phoneValid) {
      alert('Por favor ingresa un número de celular válido de Chile (+569 seguido de 8 dígitos) ♡');
      return;
    }

    const shipping = getShippingInfo();
    if (shipping.method === 'courier' && !(shippingState.destination || '').trim()) {
      alert('Por favor indica la sucursal o comuna de destino para tu envío por pagar ♡');
      return;
    }

    const payBtn = document.getElementById('mpPayBtn');
    const originalText = payBtn.textContent;
    payBtn.disabled = true;
    payBtn.textContent = 'Conectando con Mercado Pago...';

    try {
      const response = await fetch('/api/crear-pago', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart,
          shipping,
          customer: {
            name: customerState.name.trim(),
            phone: v.normalizedPhone
          }
        })
      });

      const data = await response.json();

      if (!response.ok || !data.init_point) {
        throw new Error(data.error || 'No se pudo iniciar el pago');
      }

      window.location.href = data.init_point;
    } catch (error) {
      alert('Hubo un problema al conectar con Mercado Pago: ' + error.message);
      updateValidationUI();
      payBtn.textContent = originalText;
    }
  }

  function checkPaymentStatus() {
    const params = new URLSearchParams(window.location.search);
    const status = params.get('pago');
    if (!status) return;

    const banner = document.getElementById('paymentBanner');
    const text = document.getElementById('paymentBannerText');

    if (status === 'exitoso') {
      text.textContent = '🎀 ¡Gracias por tu compra en Modo Coquette! Tu pago fue aprobado con éxito ♡';
      clearCart();
    } else if (status === 'pendiente') {
      text.textContent = '✨ Tu pago está pendiente de confirmación en Mercado Pago.';
    } else if (status === 'fallido') {
      text.textContent = '♡ El pago no pudo completarse. Tu bolsa sigue guardada por si deseas intentarlo de nuevo.';
    }

    banner.style.display = 'block';
    window.history.replaceState({}, document.title, window.location.pathname);
  }

  function closePaymentBanner() {
    document.getElementById('paymentBanner').style.display = 'none';
  }

  function goPage(pageId, btnElement) {
    document.querySelectorAll('.mc-page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + pageId).classList.add('active');

    document.querySelectorAll('.mc-nav button').forEach(b => b.classList.remove('active'));
    if (btnElement) btnElement.classList.add('active');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function createCardHTML(p) {
    const imgSrc = driveUrl(p.image);
    const mediaHTML = imgSrc
      ? `<img src="${imgSrc}" alt="${p.name}" loading="lazy" onerror="this.outerHTML='<span class=\\'photo-placeholder\\'>${p.emoji}</span>'">`
      : `<span class="photo-placeholder">${p.emoji}</span>`;

    return `
      <article class="product-card">
        <div class="photo-box">
          ${mediaHTML}
        </div>
        <div class="p-details">
          <div>
            <div class="p-cat">${p.category}</div>
            <div class="p-name">${p.name}</div>
            <div class="p-price">${formatCLP(p.price)}</div>
          </div>
          <button class="add-cart-btn" onclick="addToCart(${p.id}, this)">
            Agregar al carrito ♡
          </button>
        </div>
      </article>
    `;
  }

  function setCategory(cat, btn) {
    currentCategory = cat;
    document.querySelectorAll('#mcCategories button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderCatalog();
  }

  function renderCatalog() {
    const query = document.getElementById('mcSearch').value.toLowerCase();
    const sort = document.getElementById('mcSort').value;

    let list = products.filter(p =>
      (currentCategory === 'Todos' || p.category === currentCategory) &&
      (p.name + ' ' + p.category).toLowerCase().includes(query)
    );

    if (sort === 'low') list.sort((a, b) => (a.price || 999999) - (b.price || 999999));
    if (sort === 'high') list.sort((a, b) => b.price - a.price);
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

    const grid = document.getElementById('catalogGrid');
    grid.innerHTML = list.length
      ? list.map(createCardHTML).join('')
      : '<p style="grid-column:1/-1; text-align:center; color:#987b77; padding:30px;">No encontramos productos con esa búsqueda ♡</p>';
  }

  function initStore() {
    if (logoDriveLink) {
      const logoEl = document.getElementById('logoImg');
      logoEl.src = driveUrl(logoDriveLink);
      logoEl.style.display = 'block';
      document.getElementById('logoFallback').style.display = 'none';
    }
    document.getElementById('featuredGrid').innerHTML = products.filter(p => p.featured).map(createCardHTML).join('');
    renderCatalog();
    renderCart();
    checkPaymentStatus();
  }

  initStore();
</script>
</body>
</html>
