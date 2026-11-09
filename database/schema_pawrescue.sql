-- ====================================================================
-- Script DDL de Base de Datos - Proyecto PawRescue
-- Aprendiz: Julieth Alejandra Armero Molina
-- Ficha: 3466034 (SENA ADSO)
-- Motor: PostgreSQL / MySQL Compatible (3FN)
-- ====================================================================

-- 1. Tabla de Usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre_completo VARCHAR(120) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    telefono VARCHAR(20) NOT NULL,
    direccion VARCHAR(200),
    rol VARCHAR(30) DEFAULT 'ciudadano', -- 'ciudadano', 'rescatista', 'admin'
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Tabla de Mascotas
CREATE TABLE IF NOT EXISTS mascotas (
    id_mascota INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    nombre_mascota VARCHAR(80) NOT NULL,
    especie VARCHAR(30) NOT NULL, -- 'Canino', 'Felino', 'Otro'
    raza_color VARCHAR(100) NOT NULL,
    edad_estimada INT,
    esterilizado BOOLEAN DEFAULT FALSE,
    foto_url VARCHAR(255),
    estado_actual VARCHAR(30) DEFAULT 'en_casa', -- 'en_casa', 'extraviado', 'en_adopcion', 'rescatado'
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_mascota_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario) ON DELETE CASCADE
);

-- 3. Tabla de Reportes de Extravío y Hallazgo
CREATE TABLE IF NOT EXISTS reportes_extravio (
    id_reporte INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT NOT NULL,
    id_mascota INT NULL,
    tipo_alerta VARCHAR(30) NOT NULL, -- 'Extraviada', 'Avistada', 'Rescatada'
    descripcion TEXT NOT NULL,
    coordenadas_gps VARCHAR(100) NOT NULL,
    direccion_referencia VARCHAR(200) NOT NULL,
    foto_alerta_url VARCHAR(255),
    recompensa DECIMAL(10, 2) DEFAULT 0.00,
    estado_reporte VARCHAR(20) DEFAULT 'Activo', -- 'Activo', 'En_Verificacion', 'Resuelto'
    fecha_reporte DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_reporte_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario),
    CONSTRAINT fk_reporte_mascota FOREIGN KEY (id_mascota) REFERENCES mascotas(id_mascota) ON DELETE SET NULL
);

-- 4. Tabla de Avistamientos y Pistas Comunitarias
CREATE TABLE IF NOT EXISTS comentarios_avistamiento (
    id_comentario INT AUTO_INCREMENT PRIMARY KEY,
    id_reporte INT NOT NULL,
    id_usuario INT NOT NULL,
    mensaje TEXT NOT NULL,
    coordenadas_avistamiento VARCHAR(100),
    foto_avistamiento_url VARCHAR(255),
    fecha_publicacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_comentario_reporte FOREIGN KEY (id_reporte) REFERENCES reportes_extravio(id_reporte) ON DELETE CASCADE,
    CONSTRAINT fk_comentario_usuario FOREIGN KEY (id_usuario) REFERENCES usuarios(id_usuario)
);

-- 5. Tabla de Solicitudes de Adopción
CREATE TABLE IF NOT EXISTS solicitudes_adopcion (
    id_solicitud INT AUTO_INCREMENT PRIMARY KEY,
    id_mascota INT NOT NULL,
    id_adoptante INT NOT NULL,
    justificacion_hogar TEXT NOT NULL,
    tiene_otros_animales BOOLEAN DEFAULT FALSE,
    estado_solicitud VARCHAR(30) DEFAULT 'Pendiente', -- 'Pendiente', 'Aprobada', 'Rechazada'
    fecha_radicacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_adopcion_mascota FOREIGN KEY (id_mascota) REFERENCES mascotas(id_mascota),
    CONSTRAINT fk_adopcion_adoptante FOREIGN KEY (id_adoptante) REFERENCES usuarios(id_usuario)
);

-- Datos Semilla (Seed Data inicial para demostración)
INSERT INTO usuarios (id_usuario, nombre_completo, email, password_hash, telefono, rol) VALUES
(1, 'Julieth Alejandra Armero Molina', 'alearmero@gmail.com', '$2b$12$eX4mPl3H4shP4ssw0rd...', '3124567890', 'admin'),
(2, 'Carlos Alberto Gómez', 'carlos.gomez@gmail.com', '$2b$12$eX4mPl3H4shP4ssw0rd...', '3109876543', 'ciudadano'),
(3, 'Refugio Huellitas de Amor', 'contacto@huellitasamor.org', '$2b$12$eX4mPl3H4shP4ssw0rd...', '3001234567', 'rescatista');

INSERT INTO mascotas (id_mascota, id_usuario, nombre_mascota, especie, raza_color, edad_estimada, esterilizado, estado_actual) VALUES
(1, 1, 'Max', 'Canino', 'Golden Retriever / Dorado', 3, TRUE, 'extraviado'),
(2, 1, 'Luna', 'Felino', 'Siamés / Blanco con café', 2, TRUE, 'en_casa'),
(3, 3, 'Rocky', 'Canino', 'Criollo mestizo / Café y negro', 1, TRUE, 'en_adopcion'),
(4, 3, 'Mimi', 'Felino', 'Carey tricolor', 1, FALSE, 'en_adopcion');

INSERT INTO reportes_extravio (id_reporte, id_usuario, id_mascota, tipo_alerta, descripcion, coordenadas_gps, direccion_referencia, recompensa, estado_reporte) VALUES
(1, 1, 1, 'Extraviada', 'Se asustó con pólvora y corrió hacia el parque central. Lleva collar rojo con placa.', '4.5389,-75.6723', 'Parque de la Vida, Armenia, Quindío', 150000.00, 'Activo'),
(2, 2, NULL, 'Avistada', 'Perrito pequeño blanco con manchas negras vagando desorientado cerca al supermercado.', '4.5412,-75.6698', 'Av. Bolívar Calle 10 Norte', 0.00, 'Activo');

INSERT INTO solicitudes_adopcion (id_solicitud, id_mascota, id_adoptante, justificacion_hogar, tiene_otros_animales, estado_solicitud) VALUES
(1, 3, 2, 'Contamos con casa amplia con patio cerrado y tiempo para paseos diarios.', FALSE, 'Pendiente');
