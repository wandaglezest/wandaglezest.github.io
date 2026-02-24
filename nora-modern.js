// ==================== DATOS MODELOS ====================
let modeloActual = "";
let precioBase = 0;
let extras = 0;

const modelos = {
    "H1": {
        precioBase: 210,
        imagenDefault: "Images/25.png",
        colores: [
            { color: "#2d5a27", img: "Images/25.png" },
            { color: "#1a1a1a", img: "Images/26.png" },
            { color: "#8b1e1e", img: "Images/27.png" },
            { color: "#b5b5b5", img: "Images/28.png" },
            { color: "#003cc1", img: "Images/29.png" },
            { color: "#888888", img: "Images/30.png" }
        ],
        accesorios: [
            { nombre: "Pack Mascotas", precio: 12, img: "Images/37.png" },
            { nombre: "Tablet asientos", precio: 9, img: "Images/38.png" },
            { nombre: "Color interior premium", precio: 7, img: "Images/39.png" },
            { nombre: "Iluminación ambiental", precio: 6, img: "Images/43.png" },
            { nombre: "Techo panorámico", precio: 10, img: "Images/44.png" }
        ]
    },
    "H1.2": {
        precioBase: 285,
        imagenDefault: "Images/32.png",
        colores: [
            { color: "#2d5a27", img: "Images/31.png" },
            { color: "#1a1a1a", img: "Images/32.png" },
            { color: "#8b1e1e", img: "Images/33.png" },
            { color: "#b5b5b5", img: "Images/34.png" },
            { color: "#003cc1", img: "Images/35.png" },
            { color: "#888888", img: "Images/36.png" }
        ],
        accesorios: [
            { nombre: "Pack Mascotas", precio: 15, img: "Images/37.png" },
            { nombre: "Tablet asientos", precio: 12, img: "Images/38.png" },
            { nombre: "Color interior premium", precio: 10, img: "Images/41.png" },
            { nombre: "Iluminación ambiental", precio: 8, img: "Images/43.png" },
            { nombre: "Techo panorámico", precio: 12, img: "Images/44.png" }
        ]
    }
};

// ==================== FUNCIONES CONFIGURADOR ====================
function abrirConfigurador(modelo) {
    modeloActual = modelo;
    const datos = modelos[modelo];
    if (!datos) return;

    precioBase = datos.precioBase;
    extras = 0;

    // Actualizar título
    const modeloTexto = document.getElementById('modeloSeleccionado');
    if (modeloTexto) modeloTexto.textContent = `Configura tu NORA ${modelo}`;

    // Actualizar imagen principal
    const carImage = document.getElementById('carImage');
    if (carImage) carImage.src = datos.imagenDefault;

    // Colores dinámicos
    const colorGrid = document.querySelector('.color-grid');
    if (colorGrid) {
        colorGrid.innerHTML = '';
        datos.colores.forEach((c, i) => {
            const btn = document.createElement('button');
            btn.className = 'color-option';
            if (i === 0) btn.classList.add('selected');
            btn.style.background = c.color;
            btn.onclick = () => selectColor(btn, c.img);
            colorGrid.appendChild(btn);
        });
    }

    // Accesorios dinámicos
    const accList = document.querySelector('.accessories-list');
    if (accList) {
        accList.innerHTML = '';
        datos.accesorios.forEach(a => {
            const label = document.createElement('label');
            label.className = 'accessory-item';
            label.onclick = () => selectColor(label, a.img);

            const input = document.createElement('input');
            input.type = 'checkbox';
            input.dataset.price = a.precio;
            input.onchange = actualizarPrecio;

            const spanName = document.createElement('span');
            spanName.className = 'acc-name';
            spanName.textContent = a.nombre;

            const spanPrice = document.createElement('span');
            spanPrice.className = 'acc-price';
            spanPrice.textContent = `+${a.precio}€/mes`;

            label.appendChild(input);
            label.appendChild(spanName);
            label.appendChild(spanPrice);
            accList.appendChild(label);
        });
    }

    // Mostrar modal
    const modal = document.getElementById('configuradorModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    actualizarPrecio();
}

function cerrarConfigurador() {
    const modal = document.getElementById('configuradorModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

function selectColor(element, imageUrl) {
    document.querySelectorAll('.color-option').forEach(btn => btn.classList.remove('selected'));
    element.classList.add('selected');

    const carImage = document.getElementById('carImage');
    if (carImage && imageUrl) carImage.src = imageUrl;
}

function actualizarPrecio() {
    extras = 0;
    document.querySelectorAll('.accessory-item input[type="checkbox"]').forEach(cb => {
        if (cb.checked) extras += Number(cb.dataset.price || 0);
    });

    const total = precioBase + extras;
    const precioElement = document.getElementById('precioFinal');
    if (precioElement) precioElement.textContent = `${total}€`;
}

// ==================== CARRITO ====================
let carrito = [];

function abrirCarrito() {
    document.getElementById('cartPanel').classList.add('active');
    document.getElementById('cartOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function cerrarCarrito() {
    document.getElementById('cartPanel').classList.remove('active');
    document.getElementById('cartOverlay').classList.remove('active');
    document.body.style.overflow = '';
}

function actualizarVistaCarrito() {
    const cartItems = document.getElementById('cartItems');
    const cartEmpty = document.getElementById('cartEmpty');
    const cartFooter = document.getElementById('cartFooter');
    const cartCount = document.getElementById('cartCount');

    cartItems.innerHTML = '';

    if (carrito.length === 0) {
        cartEmpty.style.display = 'flex';
        cartItems.style.display = 'none';
        cartFooter.style.display = 'none';
        cartCount.style.display = 'none';
        return;
    }

    cartEmpty.style.display = 'none';
    cartItems.style.display = 'flex';
    cartFooter.style.display = 'flex';

    let totalGlobal = 0;
    carrito.forEach((item, idx) => {
        totalGlobal += item.total;
        const li = document.createElement('li');
        li.className = 'cart-item';

        const accesoriosTexto = item.accesorios.length > 0
            ? item.accesorios.join(', ')
            : 'Sin accesorios';

        li.innerHTML = `
            <div class="cart-item-header">
                <span class="cart-item-title">NORA ${item.modelo}</span>
                <button class="cart-item-remove" onclick="eliminarDelCarrito(${idx})" title="Eliminar">&times;</button>
            </div>
            <div class="cart-item-details">
                <div>Base: ${item.precioBase}€/mes</div>
                <div>Extras: ${accesoriosTexto}</div>
            </div>
            <div class="cart-item-price">${item.total}€/mes</div>
        `;
        cartItems.appendChild(li);
    });

    document.getElementById('cartTotal').textContent = `${totalGlobal}€/mes`;
    cartCount.textContent = carrito.length;
    cartCount.style.display = 'flex';
}

function eliminarDelCarrito(idx) {
    carrito.splice(idx, 1);
    actualizarVistaCarrito();
}

function vaciarCarrito() {
    carrito = [];
    actualizarVistaCarrito();
}

function finalizarPedido() {
    let resumen = '🚗 Pedido NORA:\n\n';
    let total = 0;
    carrito.forEach(item => {
        resumen += `• NORA ${item.modelo}: ${item.total}€/mes\n`;
        total += item.total;
    });
    resumen += `\nTotal: ${total}€/mes`;
    alert(resumen);
}

function añadirAlCarrito() {
    const total = precioBase + extras;
    const accesoriosSeleccionados = [];
    document.querySelectorAll('.accessory-item input[type="checkbox"]:checked').forEach(cb => {
        const label = cb.closest('.accessory-item');
        const nombre = label.querySelector('.acc-name').textContent;
        accesoriosSeleccionados.push(nombre);
    });

    carrito.push({
        modelo: modeloActual,
        precioBase: precioBase,
        extras: extras,
        total: total,
        accesorios: accesoriosSeleccionados
    });

    actualizarVistaCarrito();
    cerrarConfigurador();

    // Pequeña animación del botón carrito
    const cartBtn = document.getElementById('cartBtn');
    cartBtn.style.transform = 'scale(1.25)';
    setTimeout(() => cartBtn.style.transform = '', 300);

    // Abrir carrito
    setTimeout(() => abrirCarrito(), 350);
}


// Cerrar modal con ESC
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        cerrarConfigurador();
        cerrarCarrito();
        cerrarConcesionarios();
    }
});

// ==================== MENÚ LATERAL ====================
function openSideMenu() {
    const sideMenu = document.getElementById('sideMenu');
    const sideOverlay = document.getElementById('sideOverlay');
    if (sideMenu) sideMenu.classList.add('active');
    if (sideOverlay) sideOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeSideMenu() {
    const sideMenu = document.getElementById('sideMenu');
    const sideOverlay = document.getElementById('sideOverlay');
    if (sideMenu) sideMenu.classList.remove('active');
    if (sideOverlay) sideOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('menuToggle')?.addEventListener('click', openSideMenu);
    document.getElementById('sideClose')?.addEventListener('click', closeSideMenu);
    document.getElementById('sideOverlay')?.addEventListener('click', closeSideMenu);

    document.getElementById('sideMenu')?.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeSideMenu);
    });
});


// ==================== CONCESIONARIOS ====================
function abrirConcesionarios(e) {
    if (e) e.preventDefault();
    closeSideMenu();
    document.getElementById('concesionariosOverlay').classList.add('active');
    document.getElementById('concesionariosModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function cerrarConcesionarios() {
    document.getElementById('concesionariosOverlay').classList.remove('active');
    document.getElementById('concesionariosModal').classList.remove('active');
    document.body.style.overflow = '';
}
