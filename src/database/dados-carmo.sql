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
