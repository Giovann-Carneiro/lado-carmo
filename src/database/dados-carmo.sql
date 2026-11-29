USE carmo;

INSERT INTO genero (id, codigo, nome) VALUES
    (1, 'mpb',             'MPB'),
    (2, 'tropicalia',      'Tropicália'),
    (3, 'rock-brasileiro', 'Rock brasileiro'),
    (4, 'samba',           'Samba'),
    (5, 'soul-brasileiro', 'Soul brasileiro'),
    (6, 'forro',           'Forró');

INSERT INTO artista (id, codigo, nome) VALUES
    (1,  'roberto-carlos',     'Roberto Carlos'),
    (2,  'luiz-gonzaga',       'Luiz Gonzaga'),
    (3,  'jorge-ben-jor',      'Jorge Ben Jor'),
    (4,  'gilberto-gil',       'Gilberto Gil'),
    (5,  'rita-lee',           'Rita Lee'),
    (6,  'tim-maia',           'Tim Maia'),
    (7,  'djavan',             'Djavan'),
    (8,  'charlie-brown-jr',   'Charlie Brown Jr.'),
    (9,  'cazuza',             'Cazuza'),
    (10, 'legiao-urbana',      'Legião Urbana'),
    (11, 'chico-buarque',      'Chico Buarque'),
    (12, 'ritchie',            'Ritchie'),
    (13, 'skank',              'Skank'),
    (14, 'jorge-vercillo',     'Jorge Vercillo'),
    (15, 'gal-costa',          'Gal Costa'),
    (16, 'calcinha-preta',     'Calcinha Preta'),
    (17, 'avioes-do-forro',    'Aviões do Forró'),
    (18, 'mamonas-assassinas', 'Mamonas Assassinas');

INSERT INTO artista_genero (fk_artista, fk_genero) VALUES
    (1, 3),
    (2, 6),
    (3, 4), 
    (3, 1),
    (4, 2), 
    (4, 1),
    (5, 3), 
    (5, 2),
    (6, 5),
    (7, 1),
    (8, 3),
    (9, 3),
    (10, 3),
    (11, 1),
    (12, 3),
    (13, 3),
    (14, 1),
    (15, 2), 
    (15, 1),
    (16, 6),
    (17, 6),
    (18, 3);

-- Artistas novos
INSERT INTO artista (id, codigo, nome) VALUES
    (19, 'o-rappa', 'O Rappa'),
    (20, 'rubel', 'Rubel'),
    (21, 'titas', 'Titãs'),
    (22, 'alceu-valenca', 'Alceu Valença'),
    (23, 'raul-seixas', 'Raul Seixas'),
    (24, 'marisa-monte', 'Marisa Monte'),
    (25, 'vanessa-da-mata', 'Vanessa da Mata'),
    (26, 'capital-inicial', 'Capital Inicial'),
    (27, 'marina-lima', 'Marina Lima'),
    (28, 'gonzaguinha', 'Gonzaguinha'),
    (29, 'barao-vermelho', 'Barão Vermelho'),
    (30, 'lulu-santos', 'Lulu Santos');

INSERT INTO artista_genero (fk_artista, fk_genero) VALUES
    (19, 3),
    (20, 1),
    (21, 3),
    (22, 1),
    (22, 6),
    (23, 3),
    (24, 1),
    (25, 1),
    (26, 3),
    (27, 1),
    (27, 3),
    (28, 1),
    (28, 4),
    (29, 3),
    (30, 3),
    (30, 1);

-- Belchior
INSERT INTO artista (id, codigo, nome) VALUES
    (31, 'belchior', 'Belchior');

INSERT INTO artista_genero (fk_artista, fk_genero) VALUES
    (31, 1);
