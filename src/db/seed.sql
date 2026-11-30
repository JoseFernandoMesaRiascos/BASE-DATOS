INSERT INTO authors(name,email,country)
VALUES ('Camila Restrepo', 'camila.restrepo@example.com', 'CO'),
('Mateo Vargas', 'mateo.vargas@example.com', 'MX'),
('Valeria Gómez', 'valeria.gomez@example.com', 'AR'),
('Santiago Morales', 'santiago.morales@example.com', 'ES'),
('Sofía Mendoza', 'sofia.mendoza@example.com', 'CL'),
('Sebastián Rojas', 'sebastian.rojas@example.com', 'PE'),
('Mariana Castro', 'mariana.castro@example.com', 'CO'),
('Alejandro Silva', 'alejandro.silva@example.com', 'UY'),
('Lucía Herrera', 'lucia.herrera@example.com', 'EC'),
('Daniel Ortiz', 'daniel.ortiz@example.com', 'US');

SELECT * FROM authors;

INSERT INTO authors(name,email,country)
VALUES ('Natalia Paredes', 'natalia.paredes@example.com', 'CR'),
('Gabriel Navarro', 'gabriel.navarro@example.com', 'PA'),
('Isabella Duarte', 'isabella.duarte@example.com', 'VE');
RETURNING id,name;
-- RETURNING *

INSERT INTO posts(title,content,authors_id,published)
VALUES ('Introducción a PostgreSQL', 'Guía básica para instalar y configurar tu primera base de datos relacional.', 1, TRUE),
('Diferencias entre INNER y LEFT JOIN', 'Explicación práctica con ejemplos de cómo cruzar datos entre varias tablas.', 2, TRUE),
('Cómo diseñar tablas escalables', 'Buenas prácticas para elegir tipos de datos y restricciones en SQL.', 3, FALSE),
('¿Qué son las llaves foráneas?', 'Aprende a mantener la integridad referencial en tus proyectos backend.', 4, TRUE),
('Optimización de consultas lentas', 'Uso de índices y análisis de planes de ejecución con EXPLAIN.', 5, TRUE),
('Seguridad básica en bases de datos', 'Consejos para proteger credenciales y evitar inyecciones SQL.', 6, FALSE),
('Modelado de datos para principiantes', 'Pasos para pasar de un diagrama entidad-relación a código SQL.', 7, TRUE),
('Respaldos automáticos en Linux', 'Cómo programar copias de seguridad diarias usando pg_dump y cron.', 8, TRUE),
('Uso correcto de transacciones', 'Cuándo y por qué utilizar BEGIN, COMMIT y ROLLBACK en tus operaciones.', 9, FALSE),
('Tipos de datos avanzados en Postgres', 'Explorando JSONB, arreglos y marcas de tiempo con zona horaria.', 10, TRUE),
('Normalización de bases de datos', 'Entendiendo las tres primeras formas normales sin complicarse.', 11, TRUE),
('Errores comunes al usar NULL', 'Por qué el igual no funciona con valores nulos y cómo filtrarlos bien.', 12, TRUE),
('Migraciones de esquemas sin caídas', 'Estrategias para actualizar tablas en producción de forma segura.', 13, FALSE);


-- muestra todas las columnas 
SELECT * FROM posts;
-- muestra columnas mas especificas
SELECT title,content  FROM posts;
-- renombra los nombres de las columnas
SELECT title AS titulo, content AS contenido, authors_id AS autores_id FROM posts; 

-- operadores basicos 
SELECT * FROM posts WHERE published = TRUE;
SELECT * FROM posts WHERE authors_id = 2;
SELECT * FROM authors WHERE country = 'CO';

-- AND y OR
SELECT * FROM authors WHERE country = 'CO' OR country = 'AR';
SELECT * FROM posts WHERE published = FALSE AND authors_id = 6;

-- si necesitamos que incluya varios elementos 
SELECT * FROM authors WHERE country IN ('CO','MX','PE');

-- like es para buscar la palabra solo en minusculas ilike es para encontrarla asi este en mayusculas o minusculas, los %% sirven para que empiezen con cualquier palabra
SELECT * FROM posts WHERE title like '%lenguaje%';
SELECT * FROM posts WHERE title ilike '%cien%';

-- los que tienen ausencia de valor y los que IS NULL o IS NOT NULL
SELECT * FROM authors WHERE country IS NULL;
SELECT * FROM authors WHERE country IS NOT NULL;

-- ordenarlos de acendente o desendente 
SELECT name, country FROM authors ORDER BY name ASC;
SELECT title FROM posts ORDER BY created_at DESC;

SELECT * FROM posts ORDER BY published DESC, created_at ASC;

SELECT * FROM posts ORDER BY created_at DESC LIMIT 3;
-- ofset paginacion 
-- pagina 1 (posts 1-3)
SELECT * FROM posts ORDER BY id LIMIT 3 OFFSET 0;
SELECT * FROM posts ORDER BY id LIMIT 3 OFFSET 3;
-- actualiza o modifica datos
UPDATE posts
SET published = TRUE
WHERE authors_id = 2 AND published = FALSE
RETURNING id, title, published;

SELECT * FROM posts WHERE published = FALSE;
SELECT COUNT(*) FROM posts WHERE published = FALSE;
-- para eliminar
-- DELETE FROM posts WHERE published = FALSE 
-- RETURNING id, title;

SELECT 
posts.title,
authors.name,
authors.country
FROM posts 
INNER JOIN authors ON posts.authors_id = authors.id;

SELECT
P.title,
P.published,
a.name AS autor,
a.country
FROM posts P
INNER JOIN authors a ON p.authors_id = a.id;

-- autore sin posts relacionados 
INSERT INTO authors (name, email, country) VALUES
('Andrés Mejía', 'andres.mejia@example.com', 'CO'),
('Paula Cárdenas', 'paula.cardenas@example.com', 'MX'),
('Diego Salazar', 'diego.salazar@example.com', 'PE');


SELECT
a.name,
p.title
FROM authors a 
LEFT JOIN posts p ON a.id = p.authors_id;