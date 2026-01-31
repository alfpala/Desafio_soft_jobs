
CREATE DATABASE softjobs
    WITH
    OWNER = postgres
    ENCODING = 'UTF8'
    LC_COLLATE = 'Spanish_Colombia.1252'
    LC_CTYPE = 'Spanish_Colombia.1252'
    LOCALE_PROVIDER = 'libc'
    TABLESPACE = pg_default
    CONNECTION LIMIT = -1
    IS_TEMPLATE = False;

COMMENT ON DATABASE softjobs IS 'Servicio para back end'; 

CREATE TABLE usuarios ( id SERIAL PRIMARY KEY (id),
            email VARCHAR(50) NOT NULL, 
            password VARCHAR(60) NOT NULL, 
            rol VARCHAR(25), 
            lenguage VARCHAR(20) DEFAULT 'español'           
);


INSERT INTO usuarios (email, password, rol, lenguage) VALUES
('admin@softjobs.com', '$2a$10$UKqCFJ3iFjXGHZOJqx7I7.qdHQMhR3I5mCPQQjbU9T2aPU9VhBQ7y', 'administrador', 'español'),
('usuario@softjobs.com', '$2a$10$T1rI8x9f8Qqz7K2v9L5P8.uZ3d5B2f9C8mX1j4H7n6K9p2T5e8R', 'usuario', 'español');