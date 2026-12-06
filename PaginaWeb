<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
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

  /* NAVEGACIÓN SUPERIOR */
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

  /* VISTAS (PÁGINAS) */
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

  /* PÁGINA 1: INICIO Y LOGO */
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

  /* HERRAMIENTAS DE CATÁLOGO */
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

  /* GRILLA DE PRODUCTOS */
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
  }

  /* CONTACTO Y REDES */
  .social-box {
    max-width: 550px;
    margin: 20px auto;
    background: var(--card-bg);
    border: 1px solid var(--line);
    border-radius: 20px;
    padding: 35px 25px;
    text-align: center;
  }

  .social-links {
    display: flex;
    justify-content: center;
    gap: 15px;
    margin-top: 22px;
    flex-wrap: wrap;
  }

  .social-pill {
    text-decoration: none;
    border: 1px solid var(--rose);
    color: var(--dark);
    padding: 11px 24px;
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
    padding: 28px 15px;
    border-top: 1px solid var(--line);
    font-size: 11px;
    letter-spacing: 1.5px;
    color: var(--muted);
    background: var(--card-bg);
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
  <!-- MENÚ DE NAVEGACIÓN -->
  <nav class="mc-nav">
    <button class="active" onclick="goPage('inicio', this)">Inicio</button>
    <button onclick="goPage('catalogo', this)">Catálogo</button>
    <button onclick="goPage('contacto', this)">Redes & Contacto</button>
  </nav>

  <!-- PÁGINA 1: INICIO -->
  <section id="page-inicio" class="mc-page active">
    <div class="hero-showcase">
      <div class="sparkle-top">✦ ♡ 🎀 ♡ ✦</div>

      <!-- MARCO DEL LOGO -->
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

  <!-- PÁGINA 2: CATÁLOGO COMPLETO -->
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

  <!-- PÁGINA 3: CONTACTO Y REDES -->
  <section id="page-contacto" class="mc-page">
    <div class="social-box">
      <div style="font-size:32px; margin-bottom:10px;">🎀</div>
      <h2 style="font-family:'Playfair Display', serif; font-weight:400; margin-bottom:10px;">
        Síguenos en TikTok
      </h2>
      <p style="font-size:13px; color:var(--muted); line-height:1.6;">
        ¿Te gustó algo de nuestro catálogo? Contáctanos a través de nuestras redes sociales para coordinar tu pedido ♡
      </p>
      <div class="social-links">
        <a href="https://www.tiktok.com/@modo_coquette?_r=1&_t=ZS-9BIKTOoyhij" target="_blank" class="social-pill">TikTok: @modo_coquette</a>
      </div>
    </div>
  </section>

  <footer>
    MODO COQUETTE ♡ — MAQUILLAJE QUE REALZA TU BELLEZA<br><br>
    Hecho con amor 🎀
  </footer>
</div>

<script>
  function driveUrl(url) {
    if (!url) return '';
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/) || url.match(/id=([a-zA-Z0-9_-]+)/);
    return match ? `https://lh3.googleusercontent.com/d/${match[1]}` : url;
  }

  // LINK DE TU LOGO OFICIAL
  const logoDriveLink = 'https://drive.google.com/file/d/1WnH9Qxmqn9FP4NZ5jzOhUzDpuOiuhBoS/view';

  // ==========================================
  // CATÁLOGO COMPLETO CON TODOS TUS PRODUCTOS, PRECIOS Y FOTOS
  // ==========================================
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

  let currentCategory = 'Todos';
  const formatCLP = n => n > 0 ? '$' + n.toLocaleString('es-CL') : 'Consultar precio ♡';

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
          <div class="p-cat">${p.category}</div>
          <div class="p-name">${p.name}</div>
          <div class="p-price">${formatCLP(p.price)}</div>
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
  }

  initStore();
</script>
</body>
</html>
