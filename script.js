let cart = [];

// Cambiar de página
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + pageId).classList.add('active');
    window.scrollTo(0,0);
}

// Renderizar al cargar
document.addEventListener('DOMContentLoaded', () => {
    renderCatalogo(platos); // Carga inicial de platos
    renderPromos();        // Carga de promos
});

// Función Principal para Renderizar el Catálogo (acepta filtros)
function renderCatalogo(lista) {
    const grid = document.getElementById('catalogo-grid');
    if (!grid) return;
    
    if (lista.length === 0) {
        grid.innerHTML = '<div class="col-12 text-center text-muted py-5">No se encontraron platos.</div>';
        return;
    }

    grid.innerHTML = lista.map(p => `
        <div class="col-6 col-md-4 col-lg-3">
            <div class="card card-food shadow-sm border-0">
                <img src="${p.img}" onerror="this.src='https://via.placeholder.com/400x300?text=Plato'">
                <div class="card-body p-2 text-center">
                    <h6 class="fw-bold small mb-1" style="height: 2.4em; overflow: hidden;">${p.name}</h6>
                    <span class="badge bg-light text-success border mb-2">${p.kcal} kcal</span>
                    <p class="text-success fw-bold mb-2">S/ ${p.price.toFixed(2)}</p>
                    <button class="btn btn-sm btn-success w-100 rounded-pill" onclick="addToCart(${p.id}, 'plato')">Añadir</button>
                </div>
            </div>
        </div>
    `).join('');
}

// LÓGICA DEL BUSCADOR
function filterPlatos() {
    const text = document.getElementById('searchInput').value.toLowerCase();
    const filtrados = platos.filter(p => p.name.toLowerCase().includes(text));
    renderCatalogo(filtrados);
}

function renderPromos() {
    const grid = document.getElementById('promos-grid');
    if (!grid) return;
    grid.innerHTML = promociones.map(p => `
        <div class="col-md-6 col-lg-4">
            <div class="card shadow-sm border-danger border-opacity-10 h-100">
                <div class="row g-0">
                    <div class="col-4"><img src="${p.img}" class="img-fluid h-100" style="object-fit:cover;"></div>
                    <div class="col-8">
                        <div class="card-body p-2">
                            <h6 class="fw-bold mb-1">${p.name}</h6>
                            <p class="small text-muted mb-2">${p.desc}</p>
                            <button class="btn btn-sm btn-danger w-100" onclick="addToCart(${p.id}, 'promo')">Pedir S/ ${p.price}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Carrito
function addToCart(id, type) {
    let item = (type === 'plato') ? platos.find(p => p.id === id) : promociones.find(p => p.id === id);
    if (item) {
        cart.push({...item});
        updateCartUI();
    }
}

function updateCartUI() {
    const list = document.getElementById('cart-list');
    document.getElementById('cart-count').innerText = cart.length;
    let total = 0;
    list.innerHTML = cart.map((item, index) => {
        total += item.price;
        return `<div class="d-flex justify-content-between mb-2"><span>${item.name}</span><b>S/ ${item.price.toFixed(2)}</b></div>`;
    }).join('');
    document.getElementById('cart-total').innerText = total.toFixed(2);
}

function sendWhatsApp() {
    if (cart.length === 0) return alert("Vacío");
    let msg = "🍱 *PEDIDO RAPIFIT*%0A";
    cart.forEach(i => msg += `- ${i.name}%0A`);
    window.open(`https://wa.me/51987654321?text=${msg}`);
}

function sendContactWhatsApp() {
    const n = document.getElementById('contactName').value;
    const m = document.getElementById('contactMessage').value;
    window.open(`https://wa.me/51987654321?text=Hola soy ${n}, ${m}`);
}