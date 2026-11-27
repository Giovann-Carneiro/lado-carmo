DROP DATABASE IF EXISTS carmo;
CREATE DATABASE carmo;
USE carmo;

CREATE TABLE genero (
    id INT PRIMARY KEY AUTO_INCREMENT,
    codigo VARCHAR(40) NOT NULL UNIQUE,
    nome VARCHAR(40) NOT NULL
);

CREATE TABLE artista (
    id INT PRIMARY KEY AUTO_INCREMENT,
    codigo VARCHAR(40) NOT NULL UNIQUE,
    nome VARCHAR(60) NOT NULL
);

CREATE TABLE artista_genero (
    fk_artista INT NOT NULL,
    fk_genero INT NOT NULL,
    PRIMARY KEY (fk_artista, fk_genero),
    CONSTRAINT fk_ag_artista FOREIGN KEY (fk_artista) REFERENCES artista (id),
    CONSTRAINT fk_ag_genero FOREIGN KEY (fk_genero) REFERENCES genero (id)
);

CREATE TABLE usuario (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nome VARCHAR(80) NOT NULL,
    email VARCHAR(120) NOT NULL UNIQUE,
    senha CHAR(64) NOT NULL,
    data_cadastro DATETIME DEFAULT CURRENT_TIMESTAMP
);
