-- Reset all tables and sequences
TRUNCATE TABLE purchase_items, purchases, reservations, items, categories, coworking_spaces, users RESTART IDENTITY CASCADE;

-- =========================
-- CATEGORIES
-- =========================

INSERT INTO categories (id, name) OVERRIDING SYSTEM VALUE VALUES
(1,  'Ficción'),
(2,  'No Ficción'),
(3,  'Ciencia'),
(4,  'Historia'),
(5,  'Infantil'),
(6,  'Biografías'),
(7,  'Misterio'),
(8,  'Romance'),
(9,  'Autoayuda'),
(10, 'Viajes');

SELECT setval('categories_id_seq', 10);


-- =========================
-- ITEMS
-- =========================

-- Top 10 más vendidos (IDs 1-10)
INSERT INTO items (id, title, author, type, category_id, year, description, price, cover, isbn) OVERRIDING SYSTEM VALUE VALUES
(1,  'El secreto de la montaña',   'Laura Méndez',     'book', 1, 2018, 'Una historia de descubrimiento y supervivencia en una cordillera remota.',       14.99, 'https://picsum.photos/seed/book1/200/300',  NULL),
(2,  'Sombras en la ciudad',        'Carlos Rivera',    'book', 7, 2020, 'Un detective debe resolver una serie de misteriosos crímenes urbanos.',           18.50, 'https://picsum.photos/seed/book2/200/300',  '978-1-6038-6193-4'),
(3,  'El jardín de los susurros',   'Marta Salas',      'book', 1, 2016, 'Una historia íntima sobre amor, pérdida y reconciliación.',                       12.75, 'https://picsum.photos/seed/book3/200/300',  '978-0-3945-7123-9'),
(4,  'Viaje al cosmos',             'Dr. Luis Sánchez', 'book', 3, 2022, 'Una exploración accesible y fascinante del universo moderno.',                    22.00, 'https://picsum.photos/seed/book4/200/300',  '978-1-8421-5534-7'),
(5,  'Cocinando con tradición',     'Elena Torres',     'book', 2, 2019, 'Recetas clásicas reinterpretadas para la cocina actual.',                         27.40, 'https://picsum.photos/seed/book5/200/300',  '978-1-5564-7321-8'),
(6,  'La última puerta',            'Andrés Del Valle', 'book', 1, 2021, 'Un joven héroe descubre un mundo oculto detrás de una puerta ancestral.',        16.90, 'https://picsum.photos/seed/book6/200/300',  '978-0-7653-1123-2'),
(7,  'Historias del mar',           'Pablo Cifuentes',  'book', 1, 2015, 'Colección de relatos inspirados en los secretos del océano.',                     10.99, 'https://picsum.photos/seed/book7/200/300',  '978-0-1234-5678-9'),
(8,  'Códigos antiguos',            'Ramiro López',     'book', 7, 2017, 'Una carrera contrarreloj por descifrar un manuscrito milenario.',                 19.30, 'https://picsum.photos/seed/book8/200/300',  '978-1-9988-3321-0'),
(9,  'Mentes brillantes',           'Clara Godoy',      'book', 6, 2023, 'Historias de los científicos más influyentes del siglo XXI.',                    24.50, 'https://picsum.photos/seed/book9/200/300',  '978-1-7264-5532-1'),
(10, 'Poemas bajo la luna',         'Sofía Aranda',     'book', 1, 2014, 'Una colección de poemas que exploran la emoción y la naturaleza.',                 8.90, 'https://picsum.photos/seed/book10/200/300', '978-0-4433-2211-7'),

-- Ficción (cat 1)
(11, 'El Jardín de las Letras',     'Isabel Ramírez',    'book', 1, 2020, 'Una novela que explora la vida de un grupo de escritores en un jardín secreto.', 24.00, 'https://picsum.photos/seed/book11/200/300', '978-84-1234-567-8'),
(12, 'Cuentos del Alba',            'Marcelo Fernández', 'book', 1, 2018, 'Cuentos cortos para despertar la imaginación desde el primer rayo de luz.',      32.50, 'https://picsum.photos/seed/book12/200/300', '978-84-9876-543-2'),
(13, 'La ciudad de los espejos',    'Lorena Castillo',   'book', 1, 2021, 'Un thriller urbano de desapariciones en una ciudad plagada de secretos.',        12.40, 'https://picsum.photos/seed/book13/200/300', '978-84-4567-891-0'),

-- No Ficción (cat 2)
(14, 'Inglés Intermedio',           'Emma Johnson',      'book', 2, 2018, 'Mejora la comprensión y expresión oral y escrita en nivel intermedio de inglés.', 22.00, 'https://picsum.photos/seed/book14/200/300', '978-84-8888-111-0'),
(15, 'Francés para Viajeros',       'Pierre Dubois',     'book', 2, 2019, 'Guía práctica de francés básico y expresiones útiles para viajeros.',            21.00, 'https://picsum.photos/seed/book15/200/300', '978-84-8888-222-7'),
(16, 'Gramática Española Moderna',  'Laura Martínez',    'book', 2, 2020, 'Manual completo de gramática española con ejercicios para nivel avanzado.',       12.00, 'https://picsum.photos/seed/book16/200/300', '978-84-8888-333-4'),

-- Ciencia (cat 3)
(17, 'Física Cuántica para Principiantes', 'Carlos Méndez',   'book', 3, 2021, 'Guía introductoria a los conceptos fundamentales de la física cuántica.',    33.00, 'https://picsum.photos/seed/book17/200/300', '978-84-1111-222-3'),
(18, 'Biología Molecular Moderna',         'Ana Torres',       'book', 3, 2020, 'Manual sobre biología molecular con avances recientes y técnicas de laboratorio.', 33.10, 'https://picsum.photos/seed/book18/200/300', '978-84-1111-333-4'),
(19, 'Introducción a la Astrofísica',      'Miguel Hernández', 'book', 3, 2019, 'Conceptos básicos de astrofísica y cosmología para estudiantes y aficionados.', 30.00, 'https://picsum.photos/seed/book19/200/300', '978-84-1111-444-5'),

-- Historia (cat 4)
(20, 'Historia de la Antigüedad',   'Luis Fernández',  'book', 4, 2018, 'Un recorrido completo por las civilizaciones antiguas y su legado.',              25.00, 'https://picsum.photos/seed/book20/200/300', '978-84-4444-501-0'),
(21, 'La Edad Media Europea',       'Ana Torres',      'book', 4, 2020, 'Exploración de la política, sociedad y cultura medieval en Europa.',              28.50, 'https://picsum.photos/seed/book21/200/300', '978-84-4444-502-7'),
(22, 'Revoluciones del Siglo XX',   'Carlos Jiménez',  'book', 4, 2019, 'Análisis de los principales cambios sociales y políticos del siglo XX.',          30.00, 'https://picsum.photos/seed/book22/200/300', '978-84-4444-503-4'),

-- Infantil (cat 5)
(23, 'Cuentos para dormir',         'Lucía Morales',  'book', 5, 2021, 'Pequeñas historias para fomentar la imaginación de los niños antes de dormir.',   15.00, 'https://picsum.photos/seed/book23/200/300', '978-84-5555-504-0'),
(24, 'El bosque encantado',         'Pedro Sánchez',  'book', 5, 2020, 'Aventura mágica de un grupo de amigos en un bosque misterioso.',                  18.50, 'https://picsum.photos/seed/book24/200/300', '978-84-5555-505-7'),
(25, 'Animales divertidos',         'Marta Ruiz',     'book', 5, 2019, 'Libro educativo con ilustraciones de animales para los más pequeños.',            14.50, 'https://picsum.photos/seed/book25/200/300', '978-84-5555-506-4'),

-- Biografías (cat 6)
(26, 'Vida de grandes inventores',       'Javier Blanco', 'book', 6, 2018, 'Relatos de las vidas y logros de los inventores más importantes de la historia.', 22.00, 'https://picsum.photos/seed/book26/200/300', '978-84-6666-507-0'),
(27, 'Mujeres que cambiaron el mundo',   'Clara Gómez',   'book', 6, 2020, 'Biografías inspiradoras de mujeres que dejaron huella en la historia.',          24.50, 'https://picsum.photos/seed/book27/200/300', '978-84-6666-508-7'),
(28, 'Exploradores legendarios',         'Ramiro López',  'book', 6, 2019, 'Historias de aventureros y exploradores que marcaron su época.',                 21.00, 'https://picsum.photos/seed/book28/200/300', '978-84-6666-509-4'),

-- Misterio (cat 7)
(29, 'El misterio de la mansión',   'Andrés Martínez', 'book', 7, 2021, 'Un detective enfrenta enigmas en una antigua mansión con secretos oscuros.',      19.50, 'https://picsum.photos/seed/book29/200/300', '978-84-7777-510-0'),
(30, 'El crimen de la biblioteca',  'Laura Méndez',    'book', 7, 2020, 'Serie de crímenes inexplicables que un investigador debe resolver.',              18.00, 'https://picsum.photos/seed/book30/200/300', '978-84-7777-511-7'),
(31, 'El reloj perdido',            'Pablo Rivera',    'book', 7, 2019, 'Una intriga que gira alrededor de un misterioso reloj antiguo.',                  17.50, 'https://picsum.photos/seed/book31/200/300', '978-84-7777-512-4'),

-- Romance (cat 8)
(32, 'Amor en París',               'Sofía Aranda', 'book', 8, 2021, 'Historia romántica entre dos jóvenes que se conocen en la ciudad del amor.',      16.00, 'https://picsum.photos/seed/book32/200/300', '978-84-8888-513-0'),
(33, 'Cartas desde el corazón',     'Marta Salas',  'book', 8, 2020, 'Novela epistolar que narra una relación a distancia y sus desafíos.',              15.50, 'https://picsum.photos/seed/book33/200/300', '978-84-8888-514-7'),
(34, 'Un verano inolvidable',       'Clara Gómez',  'book', 8, 2019, 'Una historia de amor que florece durante unas vacaciones de verano.',              14.50, 'https://picsum.photos/seed/book34/200/300', '978-84-8888-515-4'),

-- Autoayuda (cat 9)
(35, 'El poder de la mente',        'Juan Torres',    'book', 9, 2021, 'Técnicas y consejos para mejorar la autoestima y la productividad personal.',    20.00, 'https://picsum.photos/seed/book35/200/300', '978-84-9999-516-0'),
(36, 'Hábitos exitosos',            'Laura Peña',     'book', 9, 2020, 'Guía práctica para desarrollar hábitos que transformen tu vida.',                18.50, 'https://picsum.photos/seed/book36/200/300', '978-84-9999-517-7'),
(37, 'Vivir con propósito',         'Claudio Ríos',   'book', 9, 2019, 'Consejos para encontrar motivación y sentido en la vida diaria.',                19.00, 'https://picsum.photos/seed/book37/200/300', '978-84-9999-518-4'),

-- Viajes (cat 10)
(38, 'Viaje a Japón',               'María Villalobos', 'book', 10, 2021, 'Guía completa para recorrer Japón y conocer su cultura y gastronomía.',        23.00, 'https://picsum.photos/seed/book38/200/300', '978-84-1010-519-0'),
(39, 'Rutas por Sudamérica',        'Carlos Méndez',    'book', 10, 2020, 'Consejos y rutas para explorar los países de Sudamérica en profundidad.',      21.50, 'https://picsum.photos/seed/book39/200/300', '978-84-1010-520-6'),
(40, 'Europa en 30 días',           'Elena Torres',     'book', 10, 2019, 'Planificación de un viaje por Europa visitando las ciudades más emblemáticas.', 24.00, 'https://picsum.photos/seed/book40/200/300', '978-84-1010-521-3');

SELECT setval('items_id_seq', 40);


-- =========================
-- USERS
-- =========================

INSERT INTO users (id, name, email) OVERRIDING SYSTEM VALUE VALUES
(1, 'Juan Pérez',    'juan@uni.com'),
(2, 'Ana García',    'ana@uni.com'),
(3, 'Carlos López',  'carlos@uni.com');

SELECT setval('users_id_seq', 3);


-- =========================
-- COWORKING SPACES
-- =========================

INSERT INTO coworking_spaces (id, name, floor, capacity, description) OVERRIDING SYSTEM VALUE VALUES
(1, 'Sala Alpha', 1, 4,  'Sala pequeña para reuniones'),
(2, 'Sala Beta',  1, 6,  'Sala media con pantalla'),
(3, 'Sala Gamma', 2, 10, 'Sala grande para grupos');

SELECT setval('coworking_spaces_id_seq', 3);


-- =========================
-- PURCHASES (para el ranking del top 10)
-- =========================

INSERT INTO purchases (id, user_id) OVERRIDING SYSTEM VALUE VALUES
(1, 1),
(2, 2),
(3, 3);

SELECT setval('purchases_id_seq', 3);

-- Ventas decrecientes: libro 1 → qty 10, libro 2 → qty 9 … libro 10 → qty 1
INSERT INTO purchase_items (purchase_id, item_id, quantity, price_at_time) VALUES
(1, 1,  10, 14.99),
(1, 2,   9, 18.50),
(1, 3,   8, 12.75),
(2, 4,   7, 22.00),
(2, 5,   6, 27.40),
(2, 6,   5, 16.90),
(3, 7,   4, 10.99),
(3, 8,   3, 19.30),
(3, 9,   2, 24.50),
(3, 10,  1,  8.90);
