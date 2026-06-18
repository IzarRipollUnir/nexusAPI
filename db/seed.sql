-- =========================
-- USERS
-- =========================

INSERT INTO users (name, email) VALUES
('Juan Pérez', 'juan@uni.com'),
('Ana García', 'ana@uni.com'),
('Carlos López', 'carlos@uni.com');


-- =========================
-- CATEGORIES
-- =========================

INSERT INTO categories (name) VALUES
('Ficción'),
('Ciencia'),
('Historia'),
('Tecnología'),
('Revistas');


-- =========================
-- ITEMS (BOOKS + MAGAZINES)
-- =========================

INSERT INTO items (title, author, type, category_id, year, description, price, cover, isbn) VALUES
('El secreto de la montaña', 'Laura Méndez', 'book', 1, 2018, 'Aventura en la montaña', 14.99, 'https://picsum.photos/200', 'ISBN-001'),
('Sombras en la ciudad', 'Carlos Rivera', 'book', 1, 2020, 'Thriller urbano', 18.50, 'https://picsum.photos/200', 'ISBN-002'),
('Viaje al cosmos', 'Dr. Luis Sánchez', 'book', 2, 2022, 'Exploración del universo', 22.00, 'https://picsum.photos/200', 'ISBN-003'),

('Tech Today', 'Editorial Tech', 'magazine', 4, 2024, 'Revista de tecnología', 6.50, 'https://picsum.photos/200', 'MAG-001'),
('Science Weekly', 'Editorial Science', 'magazine', 2, 2024, 'Noticias científicas', 5.00, 'https://picsum.photos/200', 'MAG-002');


-- =========================
-- COWORKING SPACES
-- =========================

INSERT INTO coworking_spaces (name, floor, capacity, description) VALUES
('Sala Alpha', 1, 4, 'Sala pequeña para reuniones'),
('Sala Beta', 1, 6, 'Sala media con pantalla'),
('Sala Gamma', 1, 10, 'Sala grande para grupos');


-- =========================
-- PURCHASES
-- =========================

INSERT INTO purchases (user_id) VALUES
(1),
(2);


-- =========================
-- PURCHASE ITEMS
-- =========================

INSERT INTO purchase_items (purchase_id, item_id, quantity, price_at_time) VALUES
(1, 1, 1, 14.99),
(1, 3, 2, 22.00),
(2, 2, 1, 18.50);


-- =========================
-- RESERVATIONS
-- =========================

INSERT INTO reservations (user_id, space_id, start_time, end_time) VALUES
(1, 1, '2026-05-30 10:00:00', '2026-05-30 12:00:00'),
(2, 2, '2026-05-30 12:00:00', '2026-05-30 14:00:00');