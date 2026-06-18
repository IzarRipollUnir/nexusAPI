-- =========================
-- ENUMS
-- =========================

CREATE TYPE item_type AS ENUM ('book', 'magazine');

-- =========================
-- USERS
-- =========================

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL
);


-- =========================
-- CATEGORIES
-- =========================

CREATE TABLE categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE
);


-- =========================
-- ITEMS (BOOKS + MAGAZINES)
-- =========================

CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,

    type item_type NOT NULL,

    category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,

    year INTEGER,
    description TEXT,

    price NUMERIC(10,2) NOT NULL CHECK (price >= 0),

    cover TEXT,

    isbn VARCHAR(50) UNIQUE
);


-- =========================
-- PURCHASES (HEADER)
-- =========================

CREATE TABLE purchases (
    id SERIAL PRIMARY KEY,

    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


-- =========================
-- PURCHASE ITEMS (DETAIL)
-- =========================

CREATE TABLE purchase_items (
    id SERIAL PRIMARY KEY,

    purchase_id INTEGER NOT NULL REFERENCES purchases(id) ON DELETE CASCADE,

    item_id INTEGER NOT NULL REFERENCES items(id),

    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),

    price_at_time NUMERIC(10,2) NOT NULL
);


-- =========================
-- COWORKING SPACES
-- =========================

CREATE TABLE coworking_spaces (
    id SERIAL PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    floor INT NOT NULL CHECK (floor >= 0),

    capacity INT NOT NULL CHECK (capacity > 0),

    description TEXT
);


-- =========================
-- RESERVATIONS
-- =========================

CREATE TABLE reservations (
    id SERIAL PRIMARY KEY,

    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,

    space_id INTEGER NOT NULL REFERENCES coworking_spaces(id) ON DELETE CASCADE,

    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP NOT NULL,

    CHECK (end_time > start_time)
);