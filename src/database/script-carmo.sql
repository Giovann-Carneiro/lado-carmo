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

CREATE TABLE partida (
    id INT PRIMARY KEY AUTO_INCREMENT,
    fk_usuario INT NOT NULL,
    data DATETIME DEFAULT CURRENT_TIMESTAMP,
    pontos INT NOT NULL,
    acertos INT NOT NULL,
    maior_sequencia INT NOT NULL,
    titulo VARCHAR(40) NOT NULL,
    CONSTRAINT fk_partida_usuario FOREIGN KEY (fk_usuario) REFERENCES usuario (id),
    CONSTRAINT chk_acertos CHECK (acertos BETWEEN 0 AND 10)
);

CREATE TABLE pergunta (
    id INT PRIMARY KEY AUTO_INCREMENT,
    tipo VARCHAR(10) NOT NULL,
    enunciado VARCHAR(200) NOT NULL,
    fk_artista INT NOT NULL,
    CONSTRAINT fk_pergunta_artista FOREIGN KEY (fk_artista) REFERENCES artista (id),
    CONSTRAINT chk_tipo CHECK (tipo IN ('letra', 'artista'))
);

CREATE TABLE resposta (
    id INT PRIMARY KEY AUTO_INCREMENT,
    fk_partida INT NOT NULL,
    fk_pergunta INT NOT NULL,
    acertou TINYINT NOT NULL,
    tempo_resposta DECIMAL(4,1) NOT NULL,
    CONSTRAINT fk_resposta_partida FOREIGN KEY (fk_partida) REFERENCES partida (id),
    CONSTRAINT fk_resposta_pergunta FOREIGN KEY (fk_pergunta) REFERENCES pergunta (id),
    CONSTRAINT chk_acertou CHECK (acertou IN (0, 1))
);
