CREATE DATABASE bitacoras_db;
CREATE USER bitacoras_user WITH PASSWORD 'wilo50';
ALTER ROLE bitacoras_user SET client_encoding TO 'utf8';
ALTER ROLE bitacoras_user SET default_transaction_isolation TO 'read committed';
ALTER ROLE bitacoras_user SET timezone TO 'UTC';
GRANT ALL PRIVILEGES ON DATABASE bitacoras_db TO bitacoras_user;
ALTER DATABASE bitacoras_db OWNER TO bitacoras_user;
