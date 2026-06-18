Eres un experto en PostgreSQL.
Genera el archivo schema.sql para una aplicación llamada Nexus con dos módulos: librería y coworking.

Debes crear exactamente estas definiciones:

Tipo ENUM:

- item_type con valores: book, magazine

Tablas y columnas:

users
- id SERIAL PRIMARY KEY
- name VARCHAR(255) NOT NULL
- email VARCHAR(255) UNIQUE NOT NULL
categories
- id SERIAL PRIMARY KEY
- name VARCHAR(100) NOT NULL UNIQUE
items
- id SERIAL PRIMARY KEY
- title VARCHAR(255) NOT NULL
- author VARCHAR(255) NOT NULL
- type item_type NOT NULL
- category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL
- year INTEGER
- description TEXT
- price NUMERIC(10,2) NOT NULL CHECK (price >= 0)
- cover TEXT
- isbn VARCHAR(50) UNIQUE
purchases
- id SERIAL PRIMARY KEY
- user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE
- created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
purchase_items
- id SERIAL PRIMARY KEY
- purchase_id INTEGER NOT NULL REFERENCES purchases(id) ON DELETE CASCADE
- item_id INTEGER NOT NULL REFERENCES items(id)
- quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0)
- price_at_time NUMERIC(10,2) NOT NULL
coworking_spaces
- id SERIAL PRIMARY KEY
- name VARCHAR(100) NOT NULL
- floor INT NOT NULL CHECK (floor >= 0)
- capacity INT NOT NULL CHECK (capacity > 0)
- description TEXT
reservations
- id SERIAL PRIMARY KEY
- user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE
- space_id INTEGER NOT NULL REFERENCES coworking_spaces(id) ON DELETE CASCADE
- start_time TIMESTAMP NOT NULL
- end_time TIMESTAMP NOT NULL
- CHECK (end_time > start_time)
Formato de salida:

Solo SQL PostgreSQL ejecutable.
- Organiza el script por bloques con comentarios (ENUMS, USERS, CATEGORIES, etc.).
- No añadas tablas ni columnas extra.
- No añadas explicaciones fuera del SQL.
- PROMPT SEEDS (alineado con tu estructura actual)

A partir del DDL anterior, genera el archivo seed.sql para meter datos de prueba para estas tablas:
users, categories, items, coworking_spaces, purchases, purchase_items, reservations.

Reglas obligatorias:

- Respeta íntegramente las claves foráneas y restricciones CHECK/UNIQUE.
- No inventes columnas ni tablas.
- Usa valores realistas.
- En items, usa price con dos decimales.
- En reservations, asegura siempre end_time > start_time.
- Mantén coherencia entre purchases y purchase_items.
Formato de salida:

- Solo sentencias INSERT en SQL PostgreSQL.
 -Sin explicaciones fuera del SQL.