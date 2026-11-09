/**
 * PawRescue Core Logic
 * Manejo de estado, persistencia local y renderizado reactivo
 */

const STORAGE_KEYS = {
    REPORTES: 'pawrescue_reportes',
    MASCOTAS: 'pawrescue_mascotas',
    ADOPCIONES: 'pawrescue_adopciones',
    USUARIO_ACTIVO: 'pawrescue_usuario'
};

// Datos iniciales precargados si no hay en LocalStorage
const DEFAULT_DATA = {
    reportes: [
        {
            id: 1,
            tipo: 'Extraviada',
            nombre: 'Max',
            especie: 'Canino',
            raza: 'Golden Retriever',
            descripcion: 'Se asustó con pólvora y corrió hacia el parque central. Lleva collar rojo con placa.',
            direccion: 'Parque de la Vida, Armenia, Quindío',
            recompensa: '$150.000 COP',
            contacto: '3124567890',
            foto: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=600&q=80',
            fecha: 'Hace 3 horas'
        },
        {
            id: 2,
            tipo: 'Avistada',
            nombre: 'Desconocido (Sin placa)',
            especie: 'Canino',
            raza: 'Criollo mestizo',
            descripcion: 'Perrito pequeño blanco con manchas negras vagando desorientado cerca al supermercado.',
            direccion: 'Av. Bolívar Calle 10 Norte, Armenia',
            recompensa: 'N/A',
            contacto: '3109876543',
            foto: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=600&q=80',
            fecha: 'Ayer en la tarde'
        },
        {
            id: 3,
            tipo: 'Extraviada',
            nombre: 'Luna',
            especie: 'Felino',
            raza: 'Siamés',
            descripcion: 'Gatita delgada de ojos azules claros, tímida. Se escapó por el balcón.',
            direccion: 'Barrio Granada, Armenia',
            recompensa: '$80.000 COP',
            contacto: '3157778899',
            foto: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=600&q=80',
            fecha: 'Hace 1 día'
        }
    ],
    adopciones: [
        {
            id: 101,
            nombre: 'Rocky',
            especie: 'Canino',
            raza: 'Mestizo juguetón',
            edad: '1 año',
            esterilizado: true,
            descripcion: 'Rescatado de la calle, muy cariñoso con niños y listo para un hogar con patio.',
            foto: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=600&q=80',
            refugio: 'Refugio Huellitas Armenia'
        },
        {
            id: 102,
            nombre: 'Mimi',
            especie: 'Felino',
            raza: 'Carey tricolor',
            edad: '8 meses',
            esterilizado: true,
            descripcion: 'Tranquila, duerme mucho y adora los rascadores. Ideal para apartamento.',
            foto: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=600&q=80',
            refugio: 'Hogar Paso Seguro'
        }
    ]
};

// Inicializar almacenamiento
function initStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.REPORTES)) {
        localStorage.setItem(STORAGE_KEYS.REPORTES, JSON.stringify(DEFAULT_DATA.reportes));
    }
    if (!localStorage.getItem(STORAGE_KEYS.ADOPCIONES)) {
        localStorage.setItem(STORAGE_KEYS.ADOPCIONES, JSON.stringify(DEFAULT_DATA.adopciones));
    }
}

// Obtener reportes
function getReportes() {
    initStorage();
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.REPORTES)) || [];
}

// Guardar nuevo reporte
function saveReporte(reporte) {
    const reportes = getReportes();
    reporte.id = Date.now();
    reporte.fecha = 'Recién publicado';
    reportes.unshift(reporte);
    localStorage.setItem(STORAGE_KEYS.REPORTES, JSON.stringify(reportes));
}

// Obtener adopciones
function getAdopciones() {
    initStorage();
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ADOPCIONES)) || [];
}

// Guardar solicitud de adopción
function submitAdopcion(solicitud) {
    const solicitudes = JSON.parse(localStorage.getItem(STORAGE_KEYS.ADOPCIONES + '_solicitudes') || '[]');
    solicitud.id = Date.now();
    solicitud.fecha = new Date().toLocaleDateString();
    solicitudes.push(solicitud);
    localStorage.setItem(STORAGE_KEYS.ADOPCIONES + '_solicitudes', JSON.stringify(solicitudes));
    alert('¡Tu postulación de adopción fue radicada exitosamente! El refugio revisará tus datos.');
}

// Renderizado en Index
function renderIndex() {
    const grid = document.getElementById('reportes-grid');
    if (!grid) return;

    const reportes = getReportes();
    grid.innerHTML = '';

    reportes.forEach(r => {
        const badgeClass = r.tipo === 'Extraviada' ? 'badge-lost' : 'badge-found';
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${r.foto || 'https://via.placeholder.com/300x180'}" alt="${r.nombre}" class="card-img">
            <div class="card-body">
                <span class="badge ${badgeClass}">${r.tipo}</span>
                <h3 class="card-title">${r.nombre} (${r.especie})</h3>
                <p class="card-info"><strong>Raza:</strong> ${r.raza}</p>
                <p class="card-info" style="font-size:0.85rem;">${r.descripcion}</p>
                <p class="card-info">📍 ${r.direccion}</p>
                <div class="card-footer">
                    <span>📞 <strong>${r.contacto}</strong></span>
                    <span style="color:var(--gray);">${r.fecha}</span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Renderizado en Adopciones
function renderAdopciones() {
    const grid = document.getElementById('adopciones-grid');
    if (!grid) return;

    const adopciones = getAdopciones();
    grid.innerHTML = '';

    adopciones.forEach(a => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${a.foto}" alt="${a.nombre}" class="card-img">
            <div class="card-body">
                <span class="badge badge-adopt">En Adopción</span>
                <h3 class="card-title">${a.nombre}</h3>
                <p class="card-info"><strong>Especie / Edad:</strong> ${a.especie} · ${a.edad}</p>
                <p class="card-info" style="font-size:0.85rem;">${a.descripcion}</p>
                <p class="card-info">🏠 <em>${a.refugio}</em></p>
                <div class="card-footer" style="justify-content: flex-end;">
                    <a href="pages/solicitud.html?id=${a.id}&nombre=${encodeURIComponent(a.nombre)}" class="btn btn-primary" style="padding:0.4rem 0.8rem; font-size:0.85rem;">Postularme</a>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    initStorage();
    renderIndex();
    renderAdopciones();
});
