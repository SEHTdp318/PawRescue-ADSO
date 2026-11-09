# PawRescue - Red Comunitaria de Mascotas Perdidas y Adopción
**Proyecto Formativo SENA ADSO - Ficha 3466034**  
**Autora:** Julieth Alejandra Armero Molina  
**Instructor Técnico:** Carlos Alberto Fuel Tulcán / Nelson Iván Guzmán  
**Regional:** Quindío (Centro de Servicios y Gestión Empresarial)

---

## 📌 Descripción del Sistema
**PawRescue** es una aplicación web y prototipo móvil interactivo diseñado para responder a la problemática de abandono y pérdida de animales de compañía en Armenia y municipios aledaños.

La plataforma permite:
1. **Publicar alertas de extravío:** Georreferenciadas con sector, características morfológicas, fotos y contacto inmediato.
2. **Reportar avistamientos comunitarios:** Vecinos que ven animales deambulando pueden subir fotos y ubicación para que sus dueños los reconozcan.
3. **Catálogo de Adopciones Responsables:** Publicación de ejemplares rescatados por fundaciones y radicación formal de postulaciones con verificación de vivienda.
4. **Panel de Control y Auditoría:** Supervisión de reportes activos y solicitudes tramitadas.

---

## 🛠️ Tecnologías y Arquitectura

* **Frontend:** HTML5 Semántico, CSS3 Flexbox/Grid responsive con paleta institucional SENA (`#00563F`) y JavaScript Vanilla ES6+ reactivo.
* **Persistencia:** LocalStorage estructurado para ejecución inmediata en navegador + Script DDL SQL normalizado en 3FN para PostgreSQL / MySQL en [`database/schema_pawrescue.sql`](database/schema_pawrescue.sql).
* **Patrón de Software:** Arquitectura Limpia en Capas (Clean Architecture) orientada a eventos para notificaciones por radio geográfico.

---

## 🚀 Cómo Ejecutar el Proyecto Localmente

No requiere instalación de librerías externas ni servidores pesados. Puedes abrirlo de dos formas:

### Opción 1: Directo en el Navegador
1. Dirígete a la carpeta `/home/jesus/Proyecto_PawRescue/`.
2. Haz doble clic en el archivo `index.html` (o haz clic derecho -> Abrir con tu navegador web).

### Opción 2: Con un Servidor Local Rápido (Python)
Desde la terminal:
```bash
cd /home/jesus/Proyecto_PawRescue
python3 -m http.server 8080
```
Y abre tu navegador en `http://localhost:8080`.

---

## 📂 Estructura del Repositorio

```
Proyecto_PawRescue/
├── index.html              -> Página principal con feed de alertas y mascotas en adopción
├── css/
│   └── style.css           -> Estilos globales, variables CSS, tarjetas y formularios
├── js/
│   └── app.js              -> Lógica de negocio, persistencia local y renderizado reactivo
├── pages/
│   ├── reportar.html       -> Formulario para reportar mascota extraviada o avistada
│   ├── adopcion.html       -> Catálogo completo de mascotas en adopción
│   ├── solicitud.html      -> Formulario de postulación de adoptante
│   └── admin.html          -> Panel de control y tabla de auditoría de reportes
├── database/
│   └── schema_pawrescue.sql -> Script DDL SQL con las 5 tablas relacionales y seed data
└── README.md               -> Documentación del proyecto
```
