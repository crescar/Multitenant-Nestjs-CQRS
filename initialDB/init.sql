
ALTER USER admin WITH SUPERUSER;

\c main_db;

-- creamos el schema tennants
CREATE SCHEMA IF NOT EXISTS tennants;

--- creamos la tabla tennant_connections
CREATE TABLE IF NOT EXISTS tennants.tennant_connections (
    id SERIAL PRIMARY KEY,
    tennant_id INT NOT NULL,
    host VARCHAR(255) NOT NULL,
    port VARCHAR(255) NOT NULL,
    database VARCHAR(255) NOT NULL,
    username VARCHAR(255) NOT NULL,
    password VARCHAR(255) NOT NULL
);

-- Insertamos datos de ejemplo en la tabla tennant_connections
INSERT INTO tennants.tennant_connections (tennant_id, host, port, database, username, password) VALUES
(1, '9LpRgKV0iyQavQpB0+Xsfg==', 'tY57zvGTtnpIozi34RsUHA==', 'uu0vmLP1CyeLhnojDYkQmQ==', 'hcv8EDGjGo5hhJXVyV/8Sw==', 'FP7w99mtV9XrhEVuuDa0tg==');

-- nos desconectamos de la base de datos main_db
\c main_db;

-- creamos la database tennant_db_1
CREATE DATABASE tennant_db_1;

-- creamos un usuario para la base de datos tennant_db_1
CREATE USER user1 WITH ENCRYPTED PASSWORD 'password1';

-- otorgamos permisos al usuario user1 sobre la base de datos tennant_db_1
GRANT ALL PRIVILEGES ON DATABASE tennant_db_1 TO user1;

-- le damos permisos de conexión al usuario user1
GRANT CONNECT ON DATABASE tennant_db_1 TO user1;

\c tennant_db_1;
-- creamos el schema public
CREATE SCHEMA IF NOT EXISTS public;
-- otorgamos permisos al usuario user1 sobre el schema public
GRANT USAGE ON SCHEMA public TO user1;
GRANT CREATE ON SCHEMA public TO user1;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO user1;
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT ALL ON TABLES TO user1;
-- creamos la tabla users
CREATE TABLE IF NOT EXISTS public.users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE
);
INSERT INTO public.users (name, email) VALUES
('Alice', 'alice@example.com'),
('Bob', 'bob@example.com');
-- Cambiamos el propietario de la tabla users a user1
ALTER TABLE public.users OWNER TO user1;
