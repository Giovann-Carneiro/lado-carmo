let artistas = [
    {
        id: "roberto-carlos",
        nome: "Roberto Carlos",
        iniciais: "RC",
        generos: ["rock-brasileiro"],
        cor: "lirio",
        imagem: "img/artistas/roberto-carlos-capa.jpg",
        origem: "Cachoeiro de Itapemirim, ES",
        atividade: "1959 – hoje",
        paleta: { escuro: "#12102B", medio: "#2A2561", realce: "#8C86E8" },
        fotos: ["img/artistas/roberto-carlos-1.jpg", "img/artistas/roberto-carlos-2.jpg"],
        bio: [
            "Do rock da Jovem Guarda às canções românticas, Roberto Carlos é um dos artistas que mais venderam discos no Brasil.",
            "Nascido em Cachoeiro de Itapemirim, no Espírito Santo, chegou ao Rio nos anos 50 querendo cantar bossa nova. Foi com o rock que estourou: em 1965, ao lado de Erasmo Carlos e Wanderléa, apresentou o programa Jovem Guarda, na TV Record.",
            "No começo dos anos 70, trocou as guitarras pela canção romântica e virou o Rei. Desde 1974, o especial de fim de ano na TV é tradição em milhões de casas."
        ],
        marcos: [
            { ano: 1961, titulo: "Grava o primeiro LP", texto: "Ainda jovem, tenta seguir o caminho da bossa nova." },
            { ano: 1965, titulo: "Estreia o programa Jovem Guarda", texto: "Com Erasmo e Wanderléa, o rock vira febre entre os jovens." },
            { ano: 1971, titulo: "Lança \"Detalhes\"", texto: "Parceria com Erasmo Carlos e um clássico romântico." },
            { ano: 1974, titulo: "Começa o especial de fim de ano", texto: "Vira tradição nas casas brasileiras." }
        ],
        albuns: [
            { id: "rc-jovem-guarda", titulo: "Jovem Guarda", ano: 1965, cor: "sol", forma: "listras", imagem: "img/discos/rc-jovem-guarda.jpg",
              faixas: ["Quero que Vá Tudo pro Inferno", "Lobo Mau", "Mexerico da Candinha"] },
            { id: "rc-1969", titulo: "Roberto Carlos", ano: 1969, cor: "anil", forma: "onda", imagem: "img/discos/rc-1969.jpg",
              faixas: ["As Curvas da Estrada de Santos", "Sua Estupidez", "As Flores do Jardim da Nossa Casa"] },
            { id: "rc-1971", titulo: "Roberto Carlos (Detalhes)", ano: 1971, cor: "lirio", forma: "circulo", imagem: "img/discos/rc-1971.jpg",
              faixas: ["Detalhes", "Como Dois e Dois", "Debaixo dos Caracóis dos Seus Cabelos", "Amada Amante"] }
        ],
        musicas: [
            { titulo: "Quero que Vá Tudo pro Inferno", ano: 1965, relevancia: "O grito da Jovem Guarda: o rock de Roberto virou o som da juventude da época." },
            { titulo: "Detalhes", ano: 1971, relevancia: "Parceria com Erasmo Carlos e um dos maiores clássicos românticos dele." },
            { titulo: "Como Dois e Dois", ano: 1971, relevancia: "Música de Caetano Veloso, gravada por Roberto no mesmo disco de \"Detalhes\"." },
            { titulo: "Debaixo dos Caracóis dos Seus Cabelos", ano: 1971, relevancia: "Caetano escreveu a canção no exílio, em Londres, pensando em Roberto." }
        ]
    },
    {
        id: "luiz-gonzaga",
        nome: "Luiz Gonzaga",
        iniciais: "LG",
        generos: ["forro"],
        cor: "sol",
        imagem: "img/artistas/luiz-gonzaga-capa.jpg",
        origem: "Exu, PE",
        atividade: "1941 – 1989",
        paleta: { escuro: "#1F0F0A", medio: "#4A2014", realce: "#D2694B" },
        fotos: ["img/artistas/luiz-gonzaga-1.jpg", "img/artistas/luiz-gonzaga-2.jpg"],
        bio: [
            "O Rei do Baião levou a música do sertão nordestino para o rádio e para o resto do Brasil.",
            "Filho de um sanfoneiro de Exu, em Pernambuco, saiu de casa jovem, serviu no Exército e foi tocar nos bares do Rio de Janeiro. Lá percebeu que o público queria ouvir a música da sua terra.",
            "De chapéu de couro e sanfona, popularizou o baião nos anos 40. Canções como \"Asa Branca\" contam a seca, a migração e a saudade do Nordeste."
        ],
        marcos: [
            { ano: 1941, titulo: "Primeiras gravações", texto: "Grava como sanfoneiro, ainda sem cantar." },
            { ano: 1946, titulo: "Grava \"Baião\"", texto: "Com Humberto Teixeira, dá nome ao ritmo e o leva ao rádio." },
            { ano: 1947, titulo: "Grava \"Asa Branca\"", texto: "Vira o grande hino do sertão." },
            { ano: 1964, titulo: "Lança \"A Triste Partida\"", texto: "Retrato da migração nordestina, com versos de Patativa do Assaré." }
        ],
        albuns: [
            { id: "lg-baiao", titulo: "Baião (78 rpm)", ano: 1946, cor: "ferrugem", forma: "sol", imagem: "",
              faixas: ["Baião"] },
            { id: "lg-asa-branca", titulo: "Asa Branca (78 rpm)", ano: 1947, cor: "sol", forma: "sol", imagem: "",
              faixas: ["Asa Branca"] },
            { id: "lg-triste-partida", titulo: "A Triste Partida", ano: 1964, cor: "papel", forma: "onda", imagem: "",
              faixas: ["A Triste Partida", "Assum Preto", "Xote das Meninas"] }
        ],
        musicas: [
            { titulo: "Baião", ano: 1946, relevancia: "Parceria com Humberto Teixeira que deu nome ao ritmo e abriu o caminho do Nordeste no rádio." },
            { titulo: "Asa Branca", ano: 1947, relevancia: "Conta a seca e a saudade do sertão. Virou o grande hino nordestino." },
            { titulo: "A Triste Partida", ano: 1964, relevancia: "Poema de Patativa do Assaré sobre a migração do sertanejo, no disco de mesmo nome." },
            { titulo: "Assum Preto", relevancia: "Outra parceria com Humberto Teixeira, sobre o pássaro que canta cego, de saudade." }
        ]
    },
    {
        id: "jorge-ben-jor",
        nome: "Jorge Ben Jor",
        iniciais: "JB",
        generos: ["samba", "mpb"],
        cor: "ferrugem",
        imagem: "img/artistas/jorge-ben-jor-capa.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1963 – hoje",
        paleta: { escuro: "#1F0A18", medio: "#4A1738", realce: "#E0629F" },
        fotos: ["img/artistas/jorge-ben-jor-1.jpg", "img/artistas/jorge-ben-jor-2.jpg"],
        bio: [
            "Criou o samba-rock: o violão do samba com a energia do rock e do soul.",
            "Apareceu em 1963 com \"Mas que Nada\" e um jeito único de tocar violão, que juntou a batida do samba com o peso do rock e do soul.",
            "Nos anos 70, lançou discos cheios de futebol, alquimia e história africana. Em 1989, passou a assinar Jorge Ben Jor."
        ],
        marcos: [
            { ano: 1963, titulo: "Estreia com \"Samba Esquema Novo\"", texto: "O primeiro disco traz \"Mas que Nada\" e o violão do samba-rock." },
            { ano: 1969, titulo: "Lança \"País Tropical\"", texto: "Um dos grandes sucessos da música brasileira." },
            { ano: 1974, titulo: "Lança \"A Tábua de Esmeralda\"", texto: "Disco sobre alquimia e mitologia, hoje visto como obra-prima." },
            { ano: 1976, titulo: "Lança \"África Brasil\"", texto: "Mistura samba, funk e raízes africanas." }
        ],
        albuns: [
            { id: "jb-samba-esquema", titulo: "Samba Esquema Novo", ano: 1963, cor: "sol", forma: "listras", imagem: "img/discos/jb-samba-esquema.jpg",
              faixas: ["Mas que Nada", "Chove Chuva", "Por Causa de Você Menina"] },
            { id: "jb-1969", titulo: "Jorge Ben", ano: 1969, cor: "lirio", forma: "sol", imagem: "img/discos/jb-1969.jpg",
              faixas: ["País Tropical", "Charles, Anjo 45", "Que Pena", "Cadê Tereza"] },
            { id: "jb-ben", titulo: "Ben", ano: 1972, cor: "papel", forma: "circulo", imagem: "img/discos/jb-ben.jpg",
              faixas: ["Fio Maravilha", "Taj Mahal"] },
            { id: "jb-tabua", titulo: "A Tábua de Esmeralda", ano: 1974, cor: "anil", forma: "onda", imagem: "img/discos/jb-tabua.jpg",
              faixas: ["Os Alquimistas Estão Chegando os Alquimistas", "Zumbi", "Errare Humanum Est"] },
            { id: "jb-africa", titulo: "África Brasil", ano: 1976, cor: "ferrugem", forma: "sol", imagem: "img/discos/jb-africa.jpg",
              faixas: ["Ponta de Lança Africano (Umbabarauma)", "Xica da Silva"] }
        ],
        musicas: [
            { titulo: "Mas que Nada", ano: 1963, relevancia: "O primeiro grande sucesso. Anos depois, a gravação de Sérgio Mendes levou a música ao mundo." },
            { titulo: "País Tropical", ano: 1969, relevancia: "Samba de orgulho do Brasil que virou um clássico." },
            { titulo: "Fio Maravilha", ano: 1972, relevancia: "Homenagem ao jogador Fio, com a batida do samba-rock." },
            { titulo: "Taj Mahal", ano: 1972, relevancia: "A melodia apareceu num hit mundial de Rod Stewart, e os direitos da música foram para a UNICEF." }
        ]
    },
    {
        id: "gilberto-gil",
        nome: "Gilberto Gil",
        iniciais: "GG",
        generos: ["tropicalia", "mpb"],
        cor: "veludo",
        imagem: "img/artistas/gilberto-gil-capa.jpg",
        origem: "Salvador, BA",
        atividade: "1962 – hoje",
        paleta: { escuro: "#1F1306", medio: "#4A2D0E", realce: "#E39A3B" },
        fotos: ["img/artistas/gilberto-gil-1.jpg", "img/artistas/gilberto-gil-2.jpg"],
        bio: [
            "Da Tropicália ao Ministério da Cultura, Gilberto Gil mistura ritmos e ideias há mais de 60 anos.",
            "Cresceu ouvindo Luiz Gonzaga no interior da Bahia. Ao lado de Caetano Veloso, liderou a Tropicália, em 1967 e 1968, juntando guitarra elétrica e ritmos nordestinos.",
            "Foi preso e exilado em Londres em 1969. Na volta, misturou reggae, afoxé e pop nos discos, e foi ministro da Cultura entre 2003 e 2008."
        ],
        marcos: [
            { ano: 1967, titulo: "Apresenta \"Domingo no Parque\"", texto: "Leva guitarras elétricas a um festival da TV, com Os Mutantes." },
            { ano: 1968, titulo: "Disco-manifesto da Tropicália", texto: "Reúne Gil, Caetano, Gal, Os Mutantes e Tom Zé." },
            { ano: 1969, titulo: "Parte para o exílio", texto: "Preso pela ditadura, vai para Londres com Caetano." },
            { ano: 1975, titulo: "Lança \"Refazenda\"", texto: "Volta ao sertão e à sanfona, com sons nordestinos." }
        ],
        albuns: [
            { id: "gg-1968", titulo: "Gilberto Gil", ano: 1968, cor: "sol", forma: "circulo", imagem: "img/discos/gg-1968.jpg",
              faixas: ["Domingo no Parque", "Marginália II"] },
            { id: "gg-tropicalia", titulo: "Tropicália ou Panis et Circencis", ano: 1968, cor: "anil", forma: "listras", imagem: "",
              faixas: ["Geléia Geral", "Panis et Circenses", "Miserere Nobis", "Baby"] },
            { id: "gg-refazenda", titulo: "Refazenda", ano: 1975, cor: "papel", forma: "sol", imagem: "img/discos/gg-refazenda.jpg",
              faixas: ["Refazenda", "Tenho Sede", "Lamento Sertanejo"] },
            { id: "gg-realce", titulo: "Realce", ano: 1979, cor: "lirio", forma: "onda", imagem: "img/discos/gg-realce.jpg",
              faixas: ["Realce", "Toda Menina Baiana", "Não Chore Mais"] }
        ],
        musicas: [
            { titulo: "Domingo no Parque", ano: 1967, relevancia: "Apresentada num festival com Os Mutantes e guitarras elétricas, algo novo para a época." },
            { titulo: "Aquele Abraço", ano: 1969, relevancia: "Escrita antes do exílio, virou despedida e hino de carnaval." },
            { titulo: "Refazenda", ano: 1975, relevancia: "Faixa-título do disco em que Gil volta às raízes do sertão e da sanfona." },
            { titulo: "Não Chore Mais", ano: 1979, relevancia: "Versão em português de \"No Woman, No Cry\", de Bob Marley, no disco Realce." }
        ]
    },
    {
        id: "rita-lee",
        nome: "Rita Lee",
        iniciais: "RL",
        generos: ["rock-brasileiro", "tropicalia"],
        cor: "lirio",
        imagem: "img/artistas/rita-lee-capa.jpg",
        origem: "São Paulo, SP",
        atividade: "1966 – 2023",
        paleta: { escuro: "#160B07", medio: "#4A1E1A", realce: "#B5584A" },
        fotos: ["img/artistas/rita-lee-1.jpg", "img/artistas/rita-lee-2.jpg"],
        porque: "Essa música me emociona muito e me faz refletir e olhar para a vida e para o futuro.",
        favorita: "Minha Vida",
        bio: [
            "Rita Lee fez do rock brasileiro algo irreverente, cheio de humor e liberdade.",
            "Começou nos Mutantes, a banda mais inventiva da Tropicália. Em 1972 seguiu sozinha e, com a banda Tutti Frutti, firmou o rock brasileiro com guitarra e deboche.",
            "No fim dos anos 70, ao lado de Roberto de Carvalho, emplacou um sucesso atrás do outro e ganhou o título de Rainha do Rock brasileiro. Morreu em 2023."
        ],
        marcos: [
            { ano: 1966, titulo: "Forma Os Mutantes", texto: "Com Arnaldo Baptista e Sérgio Dias, cria a banda mais inventiva da Tropicália." },
            { ano: 1975, titulo: "Lança \"Fruto Proibido\"", texto: "Com a Tutti Frutti, dá ao rock brasileiro uma cara própria." },
            { ano: 1979, titulo: "Lança \"Mania de Você\"", texto: "Começa a fase ao lado de Roberto de Carvalho." },
            { ano: 1980, titulo: "Lança \"Lança Perfume\"", texto: "Disco de grandes sucessos, com \"Lança Perfume\" e \"Baila Comigo\"." }
        ],
        albuns: [
            { id: "rl-fruto", titulo: "Fruto Proibido", ano: 1975, cor: "ferrugem", forma: "circulo", imagem: "img/discos/rl-fruto.jpg",
              faixas: ["Ovelha Negra", "Agora Só Falta Você", "Esse Tal de Roque Enrow", "Fruto Proibido"] },
            { id: "rl-1979", titulo: "Rita Lee", ano: 1979, cor: "sol", forma: "onda", imagem: "img/discos/rl-1979.jpg",
              faixas: ["Mania de Você", "Doce Vampiro", "Chega Mais"] },
            { id: "rl-1980", titulo: "Rita Lee (Lança Perfume)", ano: 1980, cor: "lirio", forma: "listras", imagem: "img/discos/rl-1980.jpg",
              faixas: ["Lança Perfume", "Baila Comigo", "Caso Sério"] }
        ],
        musicas: [
            { titulo: "Ovelha Negra", ano: 1975, relevancia: "Um dos maiores clássicos dela, do disco Fruto Proibido." },
            { titulo: "Mania de Você", ano: 1979, relevancia: "Parceria com Roberto de Carvalho que abriu a fase de maior sucesso." },
            { titulo: "Lança Perfume", ano: 1980, relevancia: "Um dos maiores sucessos do pop brasileiro dos anos 80." },
            { titulo: "Baila Comigo", ano: 1980, relevancia: "Outro hit do disco Lança Perfume, assinado por Rita e Roberto." }
        ]
    },
    {
        id: "tim-maia",
        nome: "Tim Maia",
        iniciais: "TM",
        generos: ["soul-brasileiro"],
        cor: "sol",
        imagem: "img/artistas/timmaia.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1970 – 1998",
        paleta: { escuro: "#0B1D18", medio: "#14473A", realce: "#4FC3A1" },
        fotos: ["img/artistas/timmaia1.jpg", "img/artistas/timmaia2.jpg"],
        bio: [
            "Tim Maia trouxe o soul para o Brasil e o misturou com baião, samba e funk.",
            "Morou nos Estados Unidos no começo dos anos 60 e voltou trazendo o soul na bagagem. Em 1970, seu primeiro LP mostrou um som que o Brasil ainda não conhecia.",
            "Dono de uma voz enorme e de um humor famoso, passou pela fase Racional e depois gravou clássicos dançantes e românticos."
        ],
        marcos: [
            { ano: 1970, titulo: "Lança o primeiro LP", texto: "Traz \"Primavera (Vai Chuva)\" e \"Azul da Cor do Mar\"." },
            { ano: 1973, titulo: "Grava \"Gostava Tanto de Você\"", texto: "Um dos maiores clássicos românticos do soul brasileiro." },
            { ano: 1975, titulo: "Lança \"Racional Vol. 1\"", texto: "Disco da fase em que seguiu a doutrina Racional Superior." },
            { ano: 1978, titulo: "Lança \"Disco Club\"", texto: "Aposta na pista de dança, com ritmo de discoteca." }
        ],
        albuns: [
            { id: "tm-1970", titulo: "Tim Maia", ano: 1970, cor: "sol", forma: "sol", imagem: "",
              faixas: ["Primavera (Vai Chuva)", "Azul da Cor do Mar", "Coroné Antonio Bento", "Eu Amo Você"] },
            { id: "tm-1973", titulo: "Tim Maia", ano: 1973, cor: "anil", forma: "circulo", imagem: "img/discos/tm-1973.jpg",
              faixas: ["Gostava Tanto de Você"] },
            { id: "tm-racional", titulo: "Racional Vol. 1", ano: 1975, cor: "papel", forma: "onda", imagem: "img/discos/tm-racional.jpg",
              faixas: ["Imunização Racional (Que Beleza)", "Bom Senso", "Contato com o Mundo Racional"] },
            { id: "tm-disco-club", titulo: "Disco Club", ano: 1978, cor: "lirio", forma: "listras", imagem: "img/discos/tm-disco-club.jpg",
              faixas: ["Acenda o Farol", "Sossego"] }
        ],
        musicas: [
            { titulo: "Primavera (Vai Chuva)", ano: 1970, relevancia: "Do primeiro LP, que apresentou o soul de Tim ao país." },
            { titulo: "Azul da Cor do Mar", ano: 1970, relevancia: "Também do primeiro LP, virou um dos clássicos românticos dele." },
            { titulo: "Gostava Tanto de Você", ano: 1973, relevancia: "Balada que ficou ligada à voz grave e ao jeito dele de cantar." },
            { titulo: "Sossego", ano: 1978, relevancia: "Clássico do disco Disco Club." }
        ]
    },
    {
        id: "djavan",
        nome: "Djavan",
        iniciais: "D",
        generos: ["mpb"],
        cor: "anil",
        imagem: "img/artistas/djavan-capa.jpg",
        origem: "Maceió, AL",
        atividade: "1976 – hoje",
        paleta: { escuro: "#2A1A16", medio: "#5A3A2C", realce: "#C9A27A" },
        fotos: ["img/artistas/djavan-1.jpg"],
        bio: [
            "Djavan inventou um jeito próprio de compor, com melodias cheias de curvas e palavras inventadas.",
            "Aprendeu violão sozinho em Maceió e foi para o Rio cantar na noite. Em 1976, lançou o primeiro álbum, com \"Flor de Lis\".",
            "Misturou MPB, jazz, samba e ritmos africanos. Muitas de suas músicas viraram clássicos cantados de cor."
        ],
        marcos: [
            { ano: 1976, titulo: "Lança o primeiro álbum", texto: "Traz \"Flor de Lis\", que o apresenta ao Brasil." },
            { ano: 1982, titulo: "Grava \"Luz\" em Los Angeles", texto: "Disco gravado nos Estados Unidos, com \"Samurai\" e \"Sina\"." },
            { ano: 1984, titulo: "Lança \"Lilás\"", texto: "Consolida o estilo, com melodias e letras únicas." },
            { ano: 1989, titulo: "Lança \"Oceano\"", texto: "Traz \"Oceano\", um de seus maiores sucessos." }
        ],
        albuns: [
            { id: "dj-1976", titulo: "A Voz, o Violão, a Música de Djavan", ano: 1976, cor: "papel", forma: "sol", imagem: "img/discos/dj-1976.jpg",
              faixas: ["Flor de Lis"] },
            { id: "dj-luz", titulo: "Luz", ano: 1982, cor: "sol", forma: "circulo", imagem: "img/discos/dj-luz.jpg",
              faixas: ["Samurai", "Sina", "Açaí", "Pétala"] },
            { id: "dj-lilas", titulo: "Lilás", ano: 1984, cor: "veludo", forma: "onda", imagem: "img/discos/dj-lilas.jpg",
              faixas: ["Lilás", "Esquinas"] },
            { id: "dj-oceano", titulo: "Oceano", ano: 1989, cor: "anil", forma: "onda", imagem: "",
              faixas: ["Oceano"] }
        ],
        musicas: [
            { titulo: "Flor de Lis", ano: 1976, relevancia: "A música que abre a carreira dele, no primeiro álbum." },
            { titulo: "Samurai", ano: 1982, relevancia: "Do disco Luz, gravado em Los Angeles." },
            { titulo: "Sina", ano: 1982, relevancia: "Também do disco Luz, virou um dos clássicos mais cantados dele." },
            { titulo: "Oceano", ano: 1989, relevancia: "Faixa-título do disco de 1989, uma das canções mais conhecidas da carreira." }
        ]
    },
    {
        id: "charlie-brown-jr",
        nome: "Charlie Brown Jr.",
        iniciais: "CB",
        generos: ["rock-brasileiro"],
        cor: "ferrugem",
        imagem: "img/artistas/charlie-brown-jr-capa.jpg",
        origem: "Santos, SP",
        atividade: "1992 – 2013",
        paleta: { escuro: "#14100E", medio: "#3A2A24", realce: "#C9B8A6" },
        fotos: ["img/artistas/charlie-brown-jr-1.jpg"],
        porque: "Um dos meus cantores favoritos da vida. As músicas dele me emocionam e me fazem refletir. Só o instrumental da minha favorita já me emociona.",
        favorita: "Como Tudo Deve Ser",
        bio: [
            "A banda de Santos que juntou rock, rap, reggae e hardcore e virou trilha de várias gerações.",
            "O Charlie Brown Jr. nasceu em Santos, em 1992, no meio da cultura do skate e do surfe. Liderada pelo vocalista Chorão, a banda misturou rock, rap, reggae e hardcore.",
            "O primeiro álbum, de 1997, levou o som da praia para as rádios do país. As letras falam de juventude, amor, rua e vontade de vencer. A banda terminou em 2013, depois da morte de Chorão."
        ],
        marcos: [
            { ano: 1992, titulo: "A banda se forma em Santos", texto: "Nasce no meio da cultura do skate e do surfe." },
            { ano: 1997, titulo: "Lança \"Transpiração Contínua Prolongada\"", texto: "O primeiro disco leva a banda às rádios." },
            { ano: 2005, titulo: "Lança \"Imunidade Musical\"", texto: "Mantém a banda entre as mais ouvidas do rock nacional." },
            { ano: 2009, titulo: "Lança \"Camisa 10 Joga Bola Até na Chuva\"", texto: "Um dos últimos discos de estúdio com Chorão." }
        ],
        albuns: [
            { id: "cbj-transpiracao", titulo: "Transpiração Contínua Prolongada", ano: 1997, cor: "sol", forma: "listras", imagem: "img/discos/cbj-transpiracao.jpg",
              faixas: ["Proibida pra Mim (Grazon)", "O Coro Vai Comê!"] },
            { id: "cbj-preco-curto", titulo: "Preço Curto... Prazo Longo", ano: 1999, cor: "anil", forma: "onda", imagem: "img/discos/cbj-preco-curto.jpg",
              faixas: ["Zóio de Lula", "Não Deixe o Mar Te Engolir"] },
            { id: "cbj-imunidade", titulo: "Imunidade Musical", ano: 2005, cor: "lirio", forma: "circulo", imagem: "img/discos/cbj-imunidade.jpg",
              faixas: ["Dias de Luta, Dias de Glória", "Lutar pelo que É Meu"] },
            { id: "cbj-camisa-10", titulo: "Camisa 10 Joga Bola Até na Chuva", ano: 2009, cor: "papel", forma: "sol", imagem: "img/discos/cbj-camisa-10.jpg",
              faixas: ["Só os Loucos Sabem", "Me Encontra"] }
        ]
    },
    {
        id: "cazuza",
        nome: "Cazuza",
        iniciais: "C",
        generos: ["rock-brasileiro"],
        cor: "lirio",
        imagem: "img/artistas/cazuza-capa.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1981 – 1990",
        paleta: { escuro: "#0F0807", medio: "#3A1D22", realce: "#B88AA6" },
        porque: "Eu ouvia muito na infância e dedicava para a minha prima. Acho a letra muito bonita.",
        favorita: "Exagerado",
        bio: [
            "O poeta do rock brasileiro: letras diretas sobre amor, excesso e o país.",
            "Começou no Barão Vermelho, banda carioca formada em 1981, e saiu em 1985 para seguir carreira solo. Suas letras falavam de amor, excesso e do Brasil sem rodeios.",
            "Doente de aids, continuou gravando e subindo ao palco até morrer, em 1990, aos 32 anos."
        ],
        marcos: [
            { ano: 1982, titulo: "Primeiro disco com o Barão Vermelho", texto: "A banda carioca estreia em disco." },
            { ano: 1985, titulo: "Carreira solo com \"Exagerado\"", texto: "Sai do Barão Vermelho e lança o primeiro disco solo." },
            { ano: 1988, titulo: "Lança \"Ideologia\"", texto: "Disco de letras sobre o país, com \"Brasil\"." },
            { ano: 1990, titulo: "Morre aos 32 anos", texto: "Em 7 de julho, no Rio de Janeiro." }
        ],
        albuns: [
            { id: "cz-exagerado", titulo: "Exagerado", ano: 1985, cor: "sol", forma: "sol", imagem: "img/discos/cz-exagerado.jpg",
              faixas: ["Exagerado"] },
            { id: "cz-ideologia", titulo: "Ideologia", ano: 1988, cor: "ferrugem", forma: "listras", imagem: "img/discos/cz-ideologia.jpg",
              faixas: ["Ideologia", "Brasil", "Faz Parte do Meu Show"] },
            { id: "cz-burguesia", titulo: "Burguesia", ano: 1989, cor: "papel", forma: "onda", imagem: "img/discos/cz-burguesia.jpg",
              faixas: ["Burguesia", "Garota de Bauru"] }
        ],
        musicas: [
            { titulo: "Exagerado", ano: 1985, relevancia: "Faixa-título do primeiro disco solo e cartão de visitas de Cazuza." },
            { titulo: "Ideologia", ano: 1988, relevancia: "Faixa-título do disco que misturou rock e crítica ao Brasil." },
            { titulo: "Brasil", ano: 1988, relevancia: "Abertura da novela Vale Tudo, na voz de Gal Costa, e também gravada por Cazuza em Ideologia." },
            { titulo: "Faz Parte do Meu Show", ano: 1988, relevancia: "Um dos clássicos do disco Ideologia." }
        ]
    },
    {
        id: "legiao-urbana",
        nome: "Legião Urbana",
        iniciais: "LU",
        generos: ["rock-brasileiro"],
        cor: "veludo",
        imagem: "img/artistas/legiao-urbana-capa.jpg",
        origem: "Brasília, DF",
        atividade: "1982 – 1996",
        paleta: { escuro: "#0E1218", medio: "#232C3A", realce: "#8FA8C8" },
        fotos: ["img/artistas/legiao-urbana-1.jpg"],
        bio: [
            "Do punk de Brasília a hinos de várias gerações, com as letras longas de Renato Russo.",
            "A Legião Urbana nasceu em Brasília, em 1982, com Renato Russo, Dado Villa-Lobos e Marcelo Bonfá. O som veio do punk, mas as letras eram longas e falavam de amor, política e juventude.",
            "Os discos venderam muito e várias músicas viraram hinos. A banda acabou em 1996, com a morte de Renato Russo."
        ],
        marcos: [
            { ano: 1982, titulo: "A banda se forma em Brasília", texto: "Renato Russo, Dado Villa-Lobos e Marcelo Bonfá." },
            { ano: 1985, titulo: "Lança o primeiro disco", texto: "Estreia com \"Será\" e o som herdado do punk." },
            { ano: 1986, titulo: "Lança \"Dois\"", texto: "Traz \"Eduardo e Mônica\", que virou clássico." },
            { ano: 1996, titulo: "Morre Renato Russo", texto: "Em 11 de outubro, e a banda chega ao fim." }
        ],
        albuns: [
            { id: "lu-1985", titulo: "Legião Urbana", ano: 1985, cor: "lirio", forma: "circulo", imagem: "img/discos/lu-1985.jpg",
              faixas: ["Será", "Ainda É Cedo", "Geração Coca-Cola"] },
            { id: "lu-dois", titulo: "Dois", ano: 1986, cor: "anil", forma: "onda", imagem: "img/discos/lu-dois.jpg",
              faixas: ["Eduardo e Mônica", "Tempo Perdido", "Índios"] },
            { id: "lu-pais-este", titulo: "Que País É Este 1978/1987", ano: 1987, cor: "ferrugem", forma: "listras", imagem: "",
              faixas: ["Que País É Este", "Faroeste Caboclo"] },
            { id: "lu-quatro-estacoes", titulo: "As Quatro Estações", ano: 1989, cor: "sol", forma: "sol", imagem: "img/discos/lu-quatro-estacoes.jpg",
              faixas: ["Pais e Filhos", "Meninos e Meninas", "Há Tempos"] }
        ],
        musicas: [
            { titulo: "Será", ano: 1985, relevancia: "Do primeiro disco, mostrou ao país a voz e as letras de Renato Russo." },
            { titulo: "Eduardo e Mônica", ano: 1986, relevancia: "A história de amor de dois jovens muito diferentes, do disco Dois." },
            { titulo: "Faroeste Caboclo", ano: 1987, relevancia: "Música de cerca de nove minutos que conta a vida de João de Santo Cristo." },
            { titulo: "Pais e Filhos", ano: 1989, relevancia: "Sobre família e conversa entre gerações, do disco As Quatro Estações." }
        ]
    },
    {
        id: "chico-buarque",
        nome: "Chico Buarque",
        iniciais: "CH",
        generos: ["mpb"],
        cor: "sol",
        imagem: "img/artistas/chico-buarque-capa.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1966 – hoje",
        paleta: { escuro: "#1E1223", medio: "#3C2540", realce: "#BF7F6A" },
        fotos: ["img/artistas/chico-buarque-1.jpg", "img/artistas/chico-buarque-2.jpg"],
        porque: "Pelo contexto da ditadura, o Chico foi muito relevante e teve um grande impacto naquela época. Eu amo as músicas dele e a luta e a resistência que ele teve.",
        bio: [
            "Compositor, cantor e escritor, Chico Buarque transformou a canção brasileira em poesia e, durante a ditadura militar, usou essa poesia para driblar a censura.",
            "Filho do historiador Sérgio Buarque de Holanda, ficou famoso em 1966, aos 22 anos, com \"A Banda\". Quando a ditadura endureceu a censura, passou a esconder o protesto em letras de duplo sentido, como \"Apesar de Você\" e \"Cálice\".",
            "Foi vigiado, chamado a depor e viveu um tempo na Itália, mas seguiu criando. Chegou a assinar músicas com um nome inventado, Julinho da Adelaide, para escapar do veto, e mais tarde também conquistou a literatura, com o Prêmio Camões."
        ],
        marcos: [
            { ano: 1966, titulo: "Estoura com \"A Banda\"", texto: "Vence o festival da TV Record e vira conhecido no país inteiro." },
            { ano: 1970, titulo: "Lança \"Apesar de Você\"", texto: "Parece uma briga de casal, mas vira hino contra a ditadura." },
            { ano: 1971, titulo: "Lança \"Construção\"", texto: "Um dos discos mais importantes da música brasileira." },
            { ano: 1973, titulo: "Compõe \"Cálice\"", texto: "Com Gilberto Gil, usa o som de \"cale-se\" para falar da censura." },
            { ano: 2019, titulo: "Recebe o Prêmio Camões", texto: "O maior prêmio da literatura em língua portuguesa." }
        ],
        albuns: [
            { id: "cb-1966", titulo: "Chico Buarque de Hollanda", ano: 1966, cor: "papel", forma: "sol", imagem: "img/discos/cb-1966.jpg",
              faixas: ["A Banda", "Pedro Pedreiro"] },
            { id: "cb-construcao", titulo: "Construção", ano: 1971, cor: "veludo", forma: "listras", imagem: "img/discos/cb-construcao.jpg",
              faixas: ["Construção", "Cotidiano", "Deus Lhe Pague"] },
            { id: "cb-1978", titulo: "Chico Buarque", ano: 1978, cor: "lirio", forma: "circulo", imagem: "img/discos/cb-1978.jpg",
              faixas: ["Cálice", "Feijoada Completa"] }
        ],
        musicas: [
            { titulo: "A Banda", ano: 1966, relevancia: "Venceu o festival da TV Record e fez de um rapaz de 22 anos um fenômeno nacional, numa canção sobre uma banda que faz a cidade esquecer a tristeza." },
            { titulo: "Apesar de Você", ano: 1970, relevancia: "Parecia uma briga de casal e foi liberada pelos censores. Quando virou sucesso, o recado ao governo ficou claro, e ela foi proibida." },
            { titulo: "Construção", ano: 1971, relevancia: "Conta o último dia de um operário. As palavras que fecham os versos trocam de lugar e mudam o sentido a cada repetição." },
            { titulo: "Cálice", ano: 1978, relevancia: "Escrita com Gilberto Gil em 1973, brinca com a palavra do título, que soa como \"cale-se\". Só foi gravada em 1978, com Milton Nascimento." }
        ]
    },
    {
        id: "ritchie",
        nome: "Ritchie",
        iniciais: "R",
        generos: ["rock-brasileiro"],
        cor: "anil",
        imagem: "img/artistas/ritchie.jpg",
        origem: "Beckenham, Inglaterra",
        atividade: "1983 – hoje",
        paleta: { escuro: "#08191E", medio: "#123F4D", realce: "#3FC1D9" },
        fotos: ["img/artistas/ritchie2.jpg", "img/artistas/ritchie3.jpg"],
        bio: [
            "O inglês que virou clássico do pop rock brasileiro com \"Menina Veneno\".",
            "Richard David Court nasceu na Inglaterra, em 1952, e fez carreira no Brasil, em bandas como A Barca do Sol, Soma e Vímana, antes de seguir sozinho.",
            "Em 1983, o primeiro disco solo trouxe \"Menina Veneno\", sucesso imediato. A música ganhou nova vida em 1995, na voz de Zezé Di Camargo & Luciano."
        ],
        marcos: [
            { ano: 1983, titulo: "Lança \"Menina Veneno\"", texto: "O primeiro disco solo, \"Vôo de Coração\", estoura nas rádios." },
            { ano: 1995, titulo: "Regravação de Zezé Di Camargo & Luciano", texto: "A música volta às paradas na voz da dupla sertaneja." }
        ],
        albuns: [
            { id: "ri-voo", titulo: "Vôo de Coração", ano: 1983, cor: "sol", forma: "onda", imagem: "img/discos/ri-voo.jpg",
              faixas: ["Menina Veneno", "Vôo de Coração"] }
        ],
        musicas: [
            { titulo: "Menina Veneno", ano: 1983, relevancia: "O primeiro grande sucesso. Foi regravada em 1995 por Zezé Di Camargo & Luciano." },
            { titulo: "Vôo de Coração", ano: 1983, relevancia: "Faixa-título do primeiro disco solo, com Steve Hackett, ex-Genesis, na guitarra." }
        ]
    },
    {
        id: "skank",
        nome: "Skank",
        iniciais: "S",
        generos: ["rock-brasileiro"],
        cor: "sol",
        imagem: "img/artistas/skank-capa.jpg",
        origem: "Belo Horizonte, MG",
        atividade: "1991 – 2023",
        paleta: { escuro: "#200C0C", medio: "#4F1717", realce: "#E5574B" },
        fotos: ["img/artistas/skank-1.jpg", "img/artistas/skank-2.jpg"],
        bio: [
            "A banda mineira que misturou pop, rock e reggae e tocou em todo o Brasil nos anos 90.",
            "O Skank surgiu em Belo Horizonte, em 1991, liderado por Samuel Rosa. Misturou pop, rock e reggae e emplacou sucessos que tocaram em todo o país.",
            "Anunciou o fim em 2019 e se despediu em 26 de março de 2023, no Mineirão, com \"Resposta\" cantada ao lado de Milton Nascimento."
        ],
        marcos: [
            { ano: 1991, titulo: "A banda se forma em Belo Horizonte", texto: "Liderada por Samuel Rosa." },
            { ano: 1994, titulo: "Lança \"Calango\"", texto: "Disco que projeta a banda no país, com \"Pacato Cidadão\"." },
            { ano: 1996, titulo: "Lança \"O Samba Poconé\"", texto: "Traz \"Garota Nacional\" e \"Uma Partida de Futebol\"." },
            { ano: 2023, titulo: "Faz o último show", texto: "Despedida no Mineirão, com Milton Nascimento." }
        ],
        albuns: [
            { id: "sk-calango", titulo: "Calango", ano: 1994, cor: "lirio", forma: "sol", imagem: "img/discos/sk-calango.jpg",
              faixas: ["Pacato Cidadão", "Esmola", "Jackie Tequila"] },
            { id: "sk-pocone", titulo: "O Samba Poconé", ano: 1996, cor: "anil", forma: "listras", imagem: "img/discos/sk-pocone.jpg",
              faixas: ["Garota Nacional", "Uma Partida de Futebol"] },
            { id: "sk-siderado", titulo: "Siderado", ano: 1998, cor: "veludo", forma: "circulo", imagem: "img/discos/sk-siderado.jpg",
              faixas: ["Resposta"] }
        ],
        musicas: [
            { titulo: "Pacato Cidadão", ano: 1994, relevancia: "Um dos sucessos do disco Calango, que vendeu cerca de 1,2 milhão de cópias." },
            { titulo: "Garota Nacional", ano: 1996, relevancia: "O sucesso internacional da banda, do disco O Samba Poconé." },
            { titulo: "Uma Partida de Futebol", ano: 1996, relevancia: "Música de torcida, do disco O Samba Poconé." },
            { titulo: "Resposta", ano: 1998, relevancia: "Do disco Siderado. Foi a última música do último show da banda, cantada com Milton Nascimento." }
        ]
    },
    {
        id: "jorge-vercillo",
        nome: "Jorge Vercillo",
        iniciais: "JV",
        generos: ["mpb"],
        cor: "lirio",
        imagem: "img/artistas/jorge-vercillo-capa.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1993 – hoje",
        paleta: { escuro: "#0B1226", medio: "#182A5C", realce: "#4F83F0" },
        fotos: ["img/artistas/jorge-vercillo-1.jpg"],
        porque: "Ouvi muito o Jorge Vercillo na adolescência. Com as músicas dele eu conseguia me expressar e me entender. Era muito bom, e continua sendo.",
        bio: [
            "Cantor e compositor carioca que misturou MPB e pop em canções românticas e fáceis de cantar.",
            "Lançou o primeiro disco, \"Encontro das Águas\", em 1993, mas só virou nome nacional com \"Leve\", o terceiro álbum.",
            "Sua música junta MPB e pop, com melodias fáceis de cantar e letras românticas. \"Monalisa\", de 2003, é um de seus maiores sucessos."
        ],
        marcos: [
            { ano: 1993, titulo: "Lança \"Encontro das Águas\"", texto: "O primeiro álbum de Jorge Vercillo." },
            { ano: 1999, titulo: "Lança \"Leve\"", texto: "O disco que o consagra para o grande público." },
            { ano: 2003, titulo: "Lança \"Livre\"", texto: "Traz \"Monalisa\", um de seus maiores sucessos." }
        ],
        albuns: [
            { id: "jv-leve", titulo: "Leve", ano: 1999, cor: "papel", forma: "onda", imagem: "img/discos/jv-leve.jpg",
              faixas: ["Leve", "Avesso", "Em Órbita"] },
            { id: "jv-livre", titulo: "Livre", ano: 2003, cor: "sol", forma: "sol", imagem: "img/discos/jv-livre.jpg",
              faixas: ["Monalisa"] }
        ],
        musicas: [
            { titulo: "Leve", ano: 1999, relevancia: "Faixa-título do disco que o fez estourar no país." },
            { titulo: "Avesso", ano: 1999, relevancia: "Um dos hits do disco Leve." },
            { titulo: "Em Órbita", ano: 1999, relevancia: "Outro sucesso do disco Leve." },
            { titulo: "Monalisa", ano: 2003, relevancia: "Abriu o disco Livre e virou um dos maiores sucessos dele." }
        ]
    },
    {
        id: "gal-costa",
        nome: "Gal Costa",
        iniciais: "GC",
        generos: ["tropicalia", "mpb"],
        cor: "anil",
        imagem: "img/artistas/galcosta.jpg",
        origem: "Salvador, BA",
        atividade: "1964 – 2022",
        paleta: { escuro: "#121C0A", medio: "#2E4A14", realce: "#9CD04A" },
        fotos: ["img/artistas/galcosta2.jpg", "img/artistas/galcosta3.jpg"],
        bio: [
            "Uma das vozes mais admiradas do Brasil, da Tropicália ao pop, por quase 60 anos.",
            "Começou a cantar em Salvador, no grupo de amigos de Caetano Veloso, Gilberto Gil e Maria Bethânia. O primeiro LP, dividido com Caetano, saiu em 1967.",
            "Foi uma das vozes da Tropicália e, quando Gil e Caetano foram exilados, seguiu cantando no Brasil. Passou do canto suave da bossa nova ao rock, ao carnaval e ao pop."
        ],
        marcos: [
            { ano: 1967, titulo: "Lança \"Domingo\"", texto: "O primeiro LP, dividido com Caetano Veloso." },
            { ano: 1968, titulo: "Disco-manifesto da Tropicália", texto: "Participa do disco que reúne os tropicalistas." },
            { ano: 1971, titulo: "Lança \"Fa-Tal – Gal a Todo Vapor\"", texto: "Show e disco que marcam sua fase mais ousada." },
            { ano: 1981, titulo: "Lança \"Fantasia\"", texto: "Traz \"Meu Bem, Meu Mal\" e \"Festa do Interior\"." },
            { ano: 2022, titulo: "Morre em São Paulo", texto: "Em 9 de novembro, aos 77 anos." }
        ],
        albuns: [
            { id: "gc-domingo", titulo: "Domingo", ano: 1967, cor: "papel", forma: "sol", imagem: "img/discos/gc-domingo.jpg",
              faixas: ["Coração Vagabundo", "Candeias", "Avarandado"] },
            { id: "gc-fatal", titulo: "Fa-Tal – Gal a Todo Vapor", ano: 1971, cor: "lirio", forma: "listras", imagem: "",
              faixas: ["Vapor Barato", "Pérola Negra", "Mal Secreto"] },
            { id: "gc-fantasia", titulo: "Fantasia", ano: 1981, cor: "sol", forma: "circulo", imagem: "img/discos/gc-fantasia.jpg",
              faixas: ["Meu Bem, Meu Mal", "Festa do Interior", "Canta Brasil"] }
        ],
        musicas: [
            { titulo: "Divino, Maravilhoso", ano: 1968, relevancia: "Música de Caetano e Gil, cantada por Gal, virou um dos símbolos da Tropicália." },
            { titulo: "Vapor Barato", ano: 1971, relevancia: "Regravação de Gal no show \"Fa-Tal\" que a transformou num clássico." },
            { titulo: "Meu Bem, Meu Mal", ano: 1981, relevancia: "Grande sucesso do disco \"Fantasia\"." },
            { titulo: "Festa do Interior", ano: 1981, relevancia: "Sucesso do mesmo disco, que levou o clima das festas juninas ao pop." }
        ]
    },
    {
        id: "calcinha-preta",
        nome: "Calcinha Preta",
        iniciais: "CP",
        generos: ["forro"],
        cor: "lirio",
        imagem: "img/artistas/calcinhapreta.jpg",
        origem: "Aracaju, SE",
        atividade: "1995 – hoje",
        paleta: { escuro: "#241006", medio: "#5A2A0C", realce: "#FF8F2E" },
        fotos: ["img/artistas/calcinhapreta2.jpg", "img/artistas/calcinhapreta3.jpg"],
        bio: [
            "Uma das grandes bandas do forró eletrônico, dos palcos do São João a todo o Nordeste.",
            "Fundada em Aracaju em 8 de dezembro de 1995, pelo empresário Gilton Andrade. O primeiro disco saiu em 1996, com o nome \"A Banda do Forró Mais Gostosa do Brasil\".",
            "Passaram muitos vocalistas, como Sidney Chuchu, Luciana Linhares e Paulinha Abelha. A banda segue lotando shows no São João."
        ],
        marcos: [
            { ano: 1995, titulo: "A banda é fundada em Aracaju", texto: "Criada pelo empresário Gilton Andrade." },
            { ano: 1996, titulo: "Lança o primeiro disco", texto: "\"A Banda do Forró Mais Gostosa do Brasil\"." },
            { ano: 2022, titulo: "Morre Paulinha Abelha", texto: "Uma das maiores vozes da banda." }
        ],
        albuns: [
            { id: "cp-primeiro", titulo: "A Banda do Forró Mais Gostosa do Brasil", ano: 1996, cor: "lirio", forma: "onda", imagem: "",
              faixas: [] }
        ],
        musicas: [
            { titulo: "Onde o Sonho Mora", relevancia: "Gravada por Sidney Chuchu com Luciana Linhares, é uma das músicas mais lembradas da banda." }
        ]
    },
    {
        id: "avioes-do-forro",
        nome: "Aviões do Forró",
        iniciais: "AF",
        generos: ["forro"],
        cor: "sol",
        imagem: "img/artistas/avioesdoforro.jpg",
        origem: "Fortaleza, CE",
        atividade: "2002 – hoje",
        paleta: { escuro: "#231B05", medio: "#54420F", realce: "#F2C230" },
        fotos: ["img/artistas/avioesdoforro2.jpg"],
        bio: [
            "A banda do forró eletrônico que levou Xand Avião e Solange Almeida aos maiores shows do Nordeste.",
            "Nasceu em 2002, em Fortaleza, criada pelos empresários da A3 Entretenimento. Os vocalistas Xand Avião e Solange Almeida marcaram a fase de maior sucesso.",
            "Em 2017, depois da saída de Solange, o nome passou a ser só Aviões. No ano seguinte, Xand Avião seguiu carreira solo e criou o evento Aviões Fantasy, em Fortaleza."
        ],
        marcos: [
            { ano: 2002, titulo: "A banda surge em Fortaleza", texto: "Criada pela A3 Entretenimento." },
            { ano: 2005, titulo: "Lança o \"Volume 3\"", texto: "Disco da fase de maior sucesso." },
            { ano: 2017, titulo: "Solange Almeida deixa a banda", texto: "O nome passa a ser só Aviões." },
            { ano: 2018, titulo: "Xand Avião segue em carreira solo", texto: "Cria o evento Aviões Fantasy." }
        ],
        albuns: [
            { id: "av-vol3", titulo: "Aviões do Forró – Volume 3", ano: 2005, cor: "sol", forma: "sol", imagem: "",
              faixas: [] },
            { id: "av-vol4", titulo: "Aviões do Forró – Volume 4", ano: 2006, cor: "anil", forma: "listras", imagem: "",
              faixas: [] }
        ]
    },
    {
        id: "mamonas-assassinas",
        nome: "Mamonas Assassinas",
        iniciais: "MA",
        generos: ["rock-brasileiro"],
        cor: "sol",
        imagem: "img/artistas/mamonasassassinas.jpg",
        origem: "Guarulhos, SP",
        atividade: "1995 – 1996",
        paleta: { escuro: "#1F1405", medio: "#4D3409", realce: "#FFC23D" },
        fotos: ["img/artistas/mamonasassassinas2.jpg", "img/artistas/mamonasassassinas3.jpg"],
        bio: [
            "A banda que misturou rock, humor e brega e conquistou o Brasil inteiro em menos de um ano.",
            "Dinho, Bento Hinoto, Júlio Rasec e os irmãos Samuel e Sérgio Reoli tocavam juntos em Guarulhos na banda Utopia. Em 1995, viraram Mamonas Assassinas e lançaram o único disco, que vendeu milhões de cópias.",
            "No auge, em 2 de março de 1996, o avião que trazia a banda de um show em Brasília caiu na Serra da Cantareira, em São Paulo. Nenhum dos cinco sobreviveu."
        ],
        marcos: [
            { ano: 1995, titulo: "Lança o disco \"Mamonas Assassinas\"", texto: "O único disco da banda vira um dos mais vendidos do país." },
            { ano: 1996, titulo: "Acidente na Serra da Cantareira", texto: "Em 2 de março, os cinco integrantes morrem na queda do avião." }
        ],
        albuns: [
            { id: "ma-mamonas", titulo: "Mamonas Assassinas", ano: 1995, cor: "sol", forma: "listras", imagem: "img/discos/ma-mamonas.jpg",
              faixas: ["Pelados em Santos", "Vira-Vira", "Robocop Gay", "1406", "Chopis Centis"] }
        ],
        musicas: [
            { titulo: "Pelados em Santos", ano: 1995, relevancia: "O maior sucesso da banda e a música mais lembrada até hoje." },
            { titulo: "Vira-Vira", ano: 1995, relevancia: "Brincadeira com o vira português que tocou em todas as rádios." }
        ]
    },
    {
        id: "o-rappa",
        nome: "O Rappa",
        iniciais: "OR",
        generos: ["rock-brasileiro"],
        cor: "ferrugem",
        imagem: "img/artistas/orappa2.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1993 – 2018",
        paleta: { escuro: "#12100E", medio: "#33281C", realce: "#D9A15C" },
        fotos: ["img/artistas/o rappa.jpg", "img/artistas/orappa3.jpg"],
        bio: [
            "A banda carioca que misturou rock, reggae e rap para falar da vida nas periferias.",
            "O Rappa se formou no Rio de Janeiro em 1993, com Marcelo Falcão nos vocais e Marcelo Yuka na bateria e em muitas das letras.",
            "Em \"Rappa Mundi\" e \"Lado B Lado A\", a banda juntou grooves pesados e letras sobre violência, desigualdade e fé. As atividades foram encerradas em 2018."
        ],
        marcos: [
            { ano: 1994, titulo: "Lança o primeiro disco", texto: "\"O Rappa\" apresenta a mistura de reggae, rock e rap." },
            { ano: 1996, titulo: "Lança \"Rappa Mundi\"", texto: "Traz \"Pescador de Ilusões\" e leva a banda às rádios." },
            { ano: 1999, titulo: "Lança \"Lado B Lado A\"", texto: "Traz \"Minha Alma\" e \"Me Deixa\"." },
            { ano: 2018, titulo: "Fim das atividades", texto: "A banda faz os últimos shows." }
        ],
        albuns: [
            { id: "rp-1994", titulo: "O Rappa", ano: 1994, cor: "papel", forma: "sol", imagem: "img/discos/rp-1994.jpg",
              faixas: ["Todo Camburão Tem um Pouco de Navio Negreiro", "Candidato Caô Caô"] },
            { id: "rp-mundi", titulo: "Rappa Mundi", ano: 1996, cor: "sol", forma: "listras", imagem: "img/discos/rp-mundi.jpg",
              faixas: ["Pescador de Ilusões", "A Feira", "Miséria S.A."] },
            { id: "rp-lado-b", titulo: "Lado B Lado A", ano: 1999, cor: "lirio", forma: "circulo", imagem: "img/discos/rp-lado-b.jpg",
              faixas: ["Minha Alma (A Paz Que Eu Não Quero)", "Me Deixa", "O Que Sobrou do Céu"] }
        ],
        musicas: [
            { titulo: "Pescador de Ilusões", ano: 1996, relevancia: "Um dos maiores sucessos da banda, sobre não desistir." },
            { titulo: "Minha Alma (A Paz Que Eu Não Quero)", ano: 1999, relevancia: "Questiona a paz que só existe para quem fica calado." },
            { titulo: "Me Deixa", ano: 1999, relevancia: "Outro sucesso do disco Lado B Lado A." }
        ]
    },
    {
        id: "rubel",
        nome: "Rubel",
        iniciais: "R",
        generos: ["mpb"],
        cor: "papel",
        imagem: "img/artistas/rubel.jpg",
        origem: "Volta Redonda, RJ",
        atividade: "2013 – hoje",
        paleta: { escuro: "#0E0A24", medio: "#2A1F6B", realce: "#9C8CFF" },
        fotos: ["img/artistas/rubel3.jpg", "img/artistas/rubel2.jpg"],
        bio: [
            "Cantor e compositor que renovou a canção brasileira com histórias delicadas e arranjos que passam do folk ao forró.",
            "Nascido em Volta Redonda, mudou-se ainda criança para o Rio. Gravou o primeiro disco, \"Pearl\", em casa, quando estudava nos Estados Unidos.",
            "\"Quando Bate Aquela Saudade\" se espalhou pela internet. Depois vieram \"Casas\", mais perto do hip-hop, e \"As Palavras\", um mergulho em ritmos brasileiros."
        ],
        marcos: [
            { ano: 2013, titulo: "Lança \"Pearl\"", texto: "Primeiro disco, gravado em Austin, nos Estados Unidos." },
            { ano: 2018, titulo: "Lança \"Casas\"", texto: "Tem participações de Emicida e Rincon Sapiência." },
            { ano: 2023, titulo: "Lança \"As Palavras\"", texto: "Disco duplo com forró, samba e MPB." }
        ],
        albuns: [
            { id: "rb-pearl", titulo: "Pearl", ano: 2013, cor: "papel", forma: "onda", imagem: "img/discos/rb-pearl.jpg",
              faixas: ["Quando Bate Aquela Saudade", "O Velho e o Mar", "Ben"] },
            { id: "rb-casas", titulo: "Casas", ano: 2018, cor: "anil", forma: "listras", imagem: "img/discos/rb-casas.jpg",
              faixas: ["Partilhar", "Colégio", "Mantra"] },
            { id: "rb-palavras", titulo: "As Palavras, Vol. 1 & 2", ano: 2023, cor: "anil", forma: "circulo", imagem: "img/discos/rb-palavras.jpg",
              faixas: ["Toda Beleza", "Torto Arado", "Forró Violento"] }
        ],
        musicas: [
            { titulo: "Quando Bate Aquela Saudade", ano: 2013, relevancia: "A canção que tornou Rubel conhecido pela internet." },
            { titulo: "Partilhar", ano: 2018, relevancia: "Uma das músicas mais queridas do disco Casas." },
            { titulo: "Mantra", ano: 2018, relevancia: "Parceria com o rapper Emicida." }
        ]
    },
    {
        id: "titas",
        nome: "Titãs",
        iniciais: "T",
        generos: ["rock-brasileiro"],
        cor: "veludo",
        imagem: "img/artistas/titas.jpg",
        origem: "São Paulo, SP",
        atividade: "1982 – hoje",
        paleta: { escuro: "#1E0807", medio: "#5A1C18", realce: "#E8705A" },
        fotos: ["img/artistas/titas2.jpg", "img/artistas/titas3.jpg"],
        bio: [
            "Banda paulistana de muitas vozes, que levou ao rock brasileiro crítica, poesia e peso.",
            "Os Titãs surgiram em São Paulo no começo dos anos 80, com vários integrantes se revezando nos vocais.",
            "\"Cabeça Dinossauro\", de 1986, é um marco do rock nacional. Em 1997, o \"Acústico MTV\" apresentou a banda a um novo público."
        ],
        marcos: [
            { ano: 1984, titulo: "Lança o primeiro disco", texto: "Traz \"Sonífera Ilha\"." },
            { ano: 1986, titulo: "Lança \"Cabeça Dinossauro\"", texto: "Disco pesado e crítico, com \"Polícia\" e \"Família\"." },
            { ano: 1989, titulo: "Lança \"Õ Blésq Blom\"", texto: "Traz \"Flores\" e \"O Pulso\"." },
            { ano: 1997, titulo: "Grava o \"Acústico MTV\"", texto: "Um dos discos de maior sucesso da banda." }
        ],
        albuns: [
            { id: "tt-cabeca", titulo: "Cabeça Dinossauro", ano: 1986, cor: "papel", forma: "sol", imagem: "img/discos/tt-cabeca.jpg",
              faixas: ["Polícia", "Família", "Homem Primata", "Bichos Escrotos"] },
            { id: "tt-jesus", titulo: "Jesus Não Tem Dentes no País dos Banguelas", ano: 1987, cor: "papel", forma: "listras", imagem: "img/discos/tt-jesus.jpg",
              faixas: ["Comida", "Diversão", "Lugar Nenhum"] },
            { id: "tt-blesq", titulo: "Õ Blésq Blom", ano: 1989, cor: "sol", forma: "circulo", imagem: "img/discos/tt-blesq.jpg",
              faixas: ["Flores", "O Pulso", "Miséria"] }
        ],
        musicas: [
            { titulo: "Polícia", ano: 1986, relevancia: "Rock direto que virou símbolo do disco Cabeça Dinossauro." },
            { titulo: "Comida", ano: 1987, relevancia: "\"A gente não quer só comida\": um pedido por arte e diversão." },
            { titulo: "Flores", ano: 1989, relevancia: "Um dos sucessos de Õ Blésq Blom." }
        ]
    },
    {
        id: "alceu-valenca",
        nome: "Alceu Valença",
        iniciais: "AV",
        generos: ["mpb", "forro"],
        cor: "sol",
        imagem: "img/artistas/alceu.jpg",
        origem: "São Bento do Una, PE",
        atividade: "1972 – hoje",
        paleta: { escuro: "#14150A", medio: "#4A3A10", realce: "#E8A93A" },
        fotos: ["img/artistas/alceu2.jpg", "img/artistas/alceu3.jpg"],
        bio: [
            "Voz do Nordeste que mistura frevo, forró, maracatu e rock com poesia.",
            "Nascido em São Bento do Una, no agreste de Pernambuco, cresceu ouvindo cantadores e violeiros.",
            "Nos anos 80, emplacou sucessos como \"Coração Bobo\", \"Tropicana\" e \"Anunciação\", que seguem cantados em todo o país."
        ],
        marcos: [
            { ano: 1974, titulo: "Lança \"Molhado de Suor\"", texto: "Primeiro disco solo." },
            { ano: 1980, titulo: "Lança \"Coração Bobo\"", texto: "A faixa-título faz sucesso no país." },
            { ano: 1982, titulo: "Lança \"Cavalo de Pau\"", texto: "Traz \"Tropicana\" e \"Como Dois Animais\"." },
            { ano: 1983, titulo: "Lança \"Anunciação\"", texto: "Vira um de seus maiores clássicos." }
        ],
        albuns: [
            { id: "av-molhado", titulo: "Molhado de Suor", ano: 1974, cor: "papel", forma: "onda", imagem: "img/discos/av-molhado.jpg",
              faixas: ["Borboleta", "Dia Branco", "Papagaio do Futuro"] },
            { id: "av-coracao", titulo: "Coração Bobo", ano: 1980, cor: "sol", forma: "circulo", imagem: "img/discos/av-coracao.jpg",
              faixas: ["Coração Bobo", "Na Primeira Manhã"] },
            { id: "av-cavalo", titulo: "Cavalo de Pau", ano: 1982, cor: "lirio", forma: "listras", imagem: "img/discos/av-cavalo.jpg",
              faixas: ["Tropicana (Morena Tropicana)", "Como Dois Animais", "Pelas Ruas Que Andei"] }
        ],
        musicas: [
            { titulo: "Coração Bobo", ano: 1980, relevancia: "Um dos primeiros grandes sucessos de Alceu." },
            { titulo: "Tropicana (Morena Tropicana)", ano: 1982, relevancia: "Cheia de frutas e sabores do Nordeste." },
            { titulo: "Anunciação", ano: 1983, relevancia: "Clássico cantado em coro até hoje." }
        ]
    },
    {
        id: "raul-seixas",
        nome: "Raul Seixas",
        iniciais: "RS",
        generos: ["rock-brasileiro"],
        cor: "lirio",
        imagem: "img/artistas/raulseixas.jpg",
        origem: "Salvador, BA",
        atividade: "1968 – 1989",
        paleta: { escuro: "#1F1003", medio: "#5C3208", realce: "#FFC23D" },
        fotos: ["img/artistas/raulseixas2.jpg", "img/artistas/raulseixas3.jpg"],
        bio: [
            "O Maluco Beleza juntou rock, baião e filosofia e virou um dos maiores nomes do rock brasileiro.",
            "Nascido em Salvador, cresceu apaixonado pelo rock de Elvis Presley. Nos anos 70, formou com Paulo Coelho uma das parcerias mais marcantes da época.",
            "Com \"Ouro de Tolo\", \"Gita\" e \"Tente Outra Vez\", falou de liberdade e questionou o jeito certo de viver. Morreu em 1989."
        ],
        marcos: [
            { ano: 1973, titulo: "Lança \"Krig-ha, Bandolo!\"", texto: "Traz \"Ouro de Tolo\" e \"Metamorfose Ambulante\"." },
            { ano: 1974, titulo: "Lança \"Gita\"", texto: "A faixa-título vira um de seus maiores sucessos." },
            { ano: 1975, titulo: "Lança \"Novo Aeon\"", texto: "Traz \"Tente Outra Vez\"." },
            { ano: 1989, titulo: "Morre em São Paulo", texto: "Em 21 de agosto, aos 44 anos." }
        ],
        albuns: [
            { id: "rs-krig", titulo: "Krig-ha, Bandolo!", ano: 1973, cor: "sol", forma: "sol", imagem: "img/discos/rs-krig.jpg",
              faixas: ["Ouro de Tolo", "Metamorfose Ambulante", "Mosca na Sopa", "Al Capone"] },
            { id: "rs-gita", titulo: "Gita", ano: 1974, cor: "lirio", forma: "circulo", imagem: "img/discos/rs-gita.jpg",
              faixas: ["Gita", "Sociedade Alternativa", "Medo da Chuva", "O Trem das 7"] },
            { id: "rs-aeon", titulo: "Novo Aeon", ano: 1975, cor: "sol", forma: "onda", imagem: "img/discos/rs-aeon.jpg",
              faixas: ["Tente Outra Vez", "A Maçã", "Rock do Diabo"] }
        ],
        musicas: [
            { titulo: "Gita", ano: 1974, relevancia: "Parceria com Paulo Coelho, inspirada em um texto sagrado indiano. É a faixa-título do disco." },
            { titulo: "Ouro de Tolo", ano: 1973, relevancia: "Ironiza a ideia de que dinheiro e conforto bastam." },
            { titulo: "Metamorfose Ambulante", ano: 1973, relevancia: "Um hino à liberdade de mudar de ideia." },
            { titulo: "Tente Outra Vez", ano: 1975, relevancia: "Canção de esperança e recomeço." }
        ]
    },
    {
        id: "marisa-monte",
        nome: "Marisa Monte",
        iniciais: "MM",
        generos: ["mpb"],
        cor: "anil",
        imagem: "img/artistas/marisamonte.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1987 – hoje",
        paleta: { escuro: "#1F0C08", medio: "#5A2418", realce: "#E8744F" },
        fotos: ["img/artistas/marisamonte3.jpg", "img/artistas/marisamonte2.jpg"],
        bio: [
            "Uma das grandes vozes da MPB, que une samba, pop e tradição com elegância.",
            "Estudou canto lírico e passou um tempo na Itália antes de voltar ao Rio e conquistar o público nos palcos.",
            "Além dos discos solo, formou os Tribalistas com Arnaldo Antunes e Carlinhos Brown, em 2002."
        ],
        marcos: [
            { ano: 1989, titulo: "Lança \"MM\"", texto: "Primeiro disco, gravado ao vivo, com \"Bem Que Se Quis\"." },
            { ano: 1991, titulo: "Lança \"Mais\"", texto: "Traz \"Beija Eu\" e \"Ainda Lembro\"." },
            { ano: 1994, titulo: "Lança \"Verde, Anil, Amarelo, Cor-de-Rosa e Carvão\"", texto: "Aproxima o pop do samba." },
            { ano: 2002, titulo: "Forma os Tribalistas", texto: "Com Arnaldo Antunes e Carlinhos Brown." }
        ],
        albuns: [
            { id: "mm-mm", titulo: "MM", ano: 1989, cor: "anil", forma: "circulo", imagem: "img/discos/mm-mm.jpg",
              faixas: ["Bem Que Se Quis", "Comida", "Chocolate"] },
            { id: "mm-mais", titulo: "Mais", ano: 1991, cor: "papel", forma: "listras", imagem: "img/discos/mm-mais.jpg",
              faixas: ["Beija Eu", "Ainda Lembro", "Diariamente"] },
            { id: "mm-rosa", titulo: "Verde, Anil, Amarelo, Cor-de-Rosa e Carvão", ano: 1994, cor: "lirio", forma: "onda", imagem: "img/discos/mm-rosa.jpg",
              faixas: ["Segue o Seco", "Na Estrada", "Dança da Solidão"] }
        ],
        musicas: [
            { titulo: "Bem Que Se Quis", ano: 1989, relevancia: "O primeiro grande sucesso de Marisa." },
            { titulo: "Beija Eu", ano: 1991, relevancia: "Um dos clássicos do disco Mais." },
            { titulo: "Segue o Seco", ano: 1994, relevancia: "Fala da seca com força e poesia." }
        ]
    },
    {
        id: "vanessa-da-mata",
        nome: "Vanessa da Mata",
        iniciais: "VM",
        generos: ["mpb"],
        cor: "lirio",
        imagem: "img/artistas/vanessada.jpg",
        origem: "Alto Garças, MT",
        atividade: "2002 – hoje",
        paleta: { escuro: "#150A06", medio: "#4A1E0C", realce: "#F08A3C" },
        fotos: ["img/artistas/vanessada3.jpg", "img/artistas/vanessa2.jpg"],
        bio: [
            "Cantora e compositora de Mato Grosso, de voz suave e canções que misturam MPB, pop e ritmos brasileiros.",
            "Saiu de Alto Garças ainda adolescente e ficou conhecida primeiro como compositora, gravada por outras vozes.",
            "Estreou em disco em 2002. Em 2007, \"Sim\" trouxe \"Boa Sorte\", com Ben Harper, e \"Amado\"."
        ],
        marcos: [
            { ano: 2002, titulo: "Lança o primeiro disco", texto: "Traz \"Não Me Deixe Só\"." },
            { ano: 2004, titulo: "Lança \"Essa Boneca Tem Manual\"", texto: "Traz \"Ai, Ai, Ai...\"." },
            { ano: 2007, titulo: "Lança \"Sim\"", texto: "Com \"Boa Sorte\" e \"Amado\"." }
        ],
        albuns: [
            { id: "vm-2002", titulo: "Vanessa da Mata", ano: 2002, cor: "papel", forma: "sol", imagem: "img/discos/vm-2002.jpg",
              faixas: ["Não Me Deixe Só", "Onde Ir", "Nossa Canção"] },
            { id: "vm-boneca", titulo: "Essa Boneca Tem Manual", ano: 2004, cor: "ferrugem", forma: "circulo", imagem: "img/discos/vm-boneca.jpg",
              faixas: ["Ai, Ai, Ai...", "Ainda Bem", "Eu Sou Neguinha?"] },
            { id: "vm-sim", titulo: "Sim", ano: 2007, cor: "lirio", forma: "onda", imagem: "img/discos/vm-sim.jpg",
              faixas: ["Boa Sorte / Good Luck", "Amado", "Vermelho"] }
        ],
        musicas: [
            { titulo: "Não Me Deixe Só", ano: 2002, relevancia: "Abriu o caminho de Vanessa como cantora." },
            { titulo: "Ai, Ai, Ai...", ano: 2004, relevancia: "Sucesso leve e dançante nas rádios." },
            { titulo: "Boa Sorte / Good Luck", ano: 2007, relevancia: "Dueto em português e inglês com Ben Harper." },
            { titulo: "Amado", ano: 2007, relevancia: "Canção romântica muito conhecida." }
        ]
    },
    {
        id: "capital-inicial",
        nome: "Capital Inicial",
        iniciais: "CI",
        generos: ["rock-brasileiro"],
        cor: "anil",
        imagem: "img/artistas/capitaoini.jpg",
        origem: "Brasília, DF",
        atividade: "1982 – hoje",
        paleta: { escuro: "#0B0B0C", medio: "#232326", realce: "#C9CCD6" },
        fotos: ["img/artistas/capitaoini3.jpg", "img/artistas/capitaoini2.jpg"],
        bio: [
            "Uma das bandas que saíram de Brasília nos anos 80 e marcaram o rock brasileiro.",
            "O Capital Inicial se formou em 1982, na mesma cena que revelou a Legião Urbana. Dinho Ouro Preto é a voz da banda.",
            "Em 2000, o \"Acústico MTV\" levou a banda a uma nova geração."
        ],
        marcos: [
            { ano: 1986, titulo: "Lança o primeiro disco", texto: "Traz \"Música Urbana\", \"Fátima\" e \"Veraneio Vascaína\"." },
            { ano: 2000, titulo: "Grava o \"Acústico MTV\"", texto: "Traz \"Tudo Que Vai\" e \"Natasha\"." },
            { ano: 2002, titulo: "Lança \"Rosas e Vinho Tinto\"", texto: "Traz \"À Sua Maneira\"." }
        ],
        albuns: [
            { id: "ci-1986", titulo: "Capital Inicial", ano: 1986, cor: "papel", forma: "listras", imagem: "img/discos/ci-1986.jpg",
              faixas: ["Música Urbana", "Fátima", "Veraneio Vascaína"] },
            { id: "ci-acustico", titulo: "Acústico MTV", ano: 2000, cor: "sol", forma: "circulo", imagem: "img/discos/ci-acustico.jpg",
              faixas: ["Primeiros Erros", "Natasha", "Tudo Que Vai"] },
            { id: "ci-rosas", titulo: "Rosas e Vinho Tinto", ano: 2002, cor: "ferrugem", forma: "onda", imagem: "img/discos/ci-rosas.jpg",
              faixas: ["À Sua Maneira", "Como Devia Estar", "Olhos Vermelhos"] }
        ],
        musicas: [
            { titulo: "Música Urbana", ano: 1986, relevancia: "Retrato da vida na cidade, do primeiro disco." },
            { titulo: "Primeiros Erros", ano: 2000, relevancia: "Canção de Kiko Zambianchi que ganhou nova vida no Acústico." },
            { titulo: "Natasha", ano: 2000, relevancia: "Um dos sucessos do Acústico." },
            { titulo: "À Sua Maneira", ano: 2002, relevancia: "Versão em português de \"De Música Ligera\", do Soda Stereo." }
        ]
    },
    {
        id: "marina-lima",
        nome: "Marina Lima",
        iniciais: "ML",
        generos: ["mpb", "rock-brasileiro"],
        cor: "veludo",
        imagem: "img/artistas/marinalima.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1979 – hoje",
        paleta: { escuro: "#0E1620", medio: "#2B3F55", realce: "#D9C58F" },
        fotos: ["img/artistas/marinalima3.jpg", "img/artistas/marinalima2.jpg"],
        bio: [
            "Cantora e compositora que deu ao pop brasileiro um som sofisticado e sensual.",
            "Nascida no Rio, passou parte da infância nos Estados Unidos. Compôs muitas músicas com o irmão, o poeta Antonio Cicero.",
            "Nos anos 80, firmou-se com \"Fullgás\". Em 1991, gravou \"Não Sei Dançar\", uma de suas canções mais lembradas."
        ],
        marcos: [
            { ano: 1979, titulo: "Lança o primeiro disco", texto: "\"Simples Como Fogo\"." },
            { ano: 1984, titulo: "Lança \"Fullgás\"", texto: "A faixa-título vira marca da cantora." },
            { ano: 1987, titulo: "Lança \"Virgem\"", texto: "Traz \"Uma Noite e 1/2\"." },
            { ano: 1991, titulo: "Grava \"Não Sei Dançar\"", texto: "No disco \"Marina Lima\"." }
        ],
        albuns: [
            { id: "ml-fullgas", titulo: "Fullgás", ano: 1984, cor: "anil", forma: "onda", imagem: "img/discos/ml-fullgas.jpg",
              faixas: ["Fullgás", "Me Chama", "Mesmo Que Seja Eu"] },
            { id: "ml-virgem", titulo: "Virgem", ano: 1987, cor: "sol", forma: "sol", imagem: "img/discos/ml-virgem.jpg",
              faixas: ["Uma Noite e 1/2", "Virgem", "Preciso Dizer Que Te Amo"] },
            { id: "ml-1991", titulo: "Marina Lima", ano: 1991, cor: "lirio", forma: "circulo", imagem: "img/discos/ml-1991.jpg",
              faixas: ["Não Sei Dançar", "Grávida", "Acontecimentos"] }
        ],
        musicas: [
            { titulo: "Não Sei Dançar", ano: 1991, relevancia: "Composição de Alvin L, íntima e delicada, uma das marcas de Marina." },
            { titulo: "Fullgás", ano: 1984, relevancia: "Parceria com Antonio Cicero que definiu o pop dela." },
            { titulo: "Uma Noite e 1/2", ano: 1987, relevancia: "Sucesso de verão do disco Virgem." }
        ]
    },
    {
        id: "gonzaguinha",
        nome: "Gonzaguinha",
        iniciais: "GZ",
        generos: ["mpb", "samba"],
        cor: "sol",
        imagem: "img/artistas/gonzaguinha.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1973 – 1991",
        paleta: { escuro: "#1C120C", medio: "#4F3322", realce: "#D8A878" },
        fotos: ["img/artistas/gonzaguinha3.jpg", "img/artistas/gonzaguinha2.jpg"],
        bio: [
            "Compositor de canções fortes e afetivas, que cantou o povo, a luta e a alegria de viver.",
            "Filho de Luiz Gonzaga, cresceu no morro de São Carlos, no Rio. Fez canções de protesto durante a ditadura militar.",
            "Depois vieram sambas e canções cheias de esperança, como \"O Que É, O Que É\". Morreu em um acidente de carro em 1991."
        ],
        marcos: [
            { ano: 1979, titulo: "Lança \"Gonzaguinha da Vida\"", texto: "Traz \"Explode Coração\"." },
            { ano: 1981, titulo: "Turnê com o pai", texto: "\"A Vida do Viajante\" une pai e filho no palco." },
            { ano: 1982, titulo: "Lança \"Caminhos do Coração\"", texto: "Traz \"O Que É, O Que É\"." },
            { ano: 1991, titulo: "Morre no Paraná", texto: "Em um acidente de carro, aos 45 anos." }
        ],
        albuns: [
            { id: "gz-vida", titulo: "Gonzaguinha da Vida", ano: 1979, cor: "papel", forma: "sol", imagem: "img/discos/gz-vida.jpg",
              faixas: ["Não Dá Mais pra Segurar (Explode Coração)", "Com a Perna no Mundo", "Diga Lá, Coração"] },
            { id: "gz-comeco", titulo: "De Volta ao Começo", ano: 1980, cor: "sol", forma: "listras", imagem: "img/discos/gz-comeco.jpg",
              faixas: ["Sangrando", "E Vamos à Luta", "Grito de Alerta"] },
            { id: "gz-caminhos", titulo: "Caminhos do Coração", ano: 1982, cor: "lirio", forma: "onda", imagem: "img/discos/gz-caminhos.jpg",
              faixas: ["O Que É, O Que É", "Maravida", "Caminhos do Coração"] }
        ],
        musicas: [
            { titulo: "O Que É, O Que É", ano: 1982, relevancia: "Samba que celebra a vida e ainda é cantado em festas." },
            { titulo: "Explode Coração", ano: 1979, relevancia: "Canção de amor intensa, conhecida também na voz de Maria Bethânia." },
            { titulo: "Sangrando", ano: 1980, relevancia: "Fala da entrega de quem canta." }
        ]
    },
    {
        id: "barao-vermelho",
        nome: "Barão Vermelho",
        iniciais: "BV",
        generos: ["rock-brasileiro"],
        cor: "ferrugem",
        imagem: "img/artistas/baraovermelho.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1981 – hoje",
        paleta: { escuro: "#220506", medio: "#6E1012", realce: "#FF5A4A" },
        fotos: ["img/artistas/baraovermelho2.jpg", "img/artistas/baraovermelho3.jpg"],
        bio: [
            "Banda carioca de rock e blues que revelou Cazuza e Frejat.",
            "O Barão Vermelho se formou no Rio em 1981 e lançou o primeiro disco no ano seguinte, com Cazuza nos vocais.",
            "Com a saída de Cazuza, em 1985, o guitarrista Frejat assumiu a voz e a banda seguiu em frente."
        ],
        marcos: [
            { ano: 1982, titulo: "Lança o primeiro disco", texto: "Traz \"Todo Amor Que Houver Nessa Vida\"." },
            { ano: 1984, titulo: "Lança \"Maior Abandonado\"", texto: "Com \"Bete Balanço\"." },
            { ano: 1985, titulo: "Toca no Rock in Rio", texto: "No mesmo ano, Cazuza segue carreira solo." },
            { ano: 1988, titulo: "Lança \"Carnaval\"", texto: "Traz \"Pense e Dance\"." }
        ],
        albuns: [
            { id: "bv-1982", titulo: "Barão Vermelho", ano: 1982, cor: "papel", forma: "listras", imagem: "img/discos/bv-1982.jpg",
              faixas: ["Todo Amor Que Houver Nessa Vida", "Down em Mim", "Bilhetinho Azul"] },
            { id: "bv-maior", titulo: "Maior Abandonado", ano: 1984, cor: "lirio", forma: "circulo", imagem: "img/discos/bv-maior.jpg",
              faixas: ["Maior Abandonado", "Bete Balanço", "Por Que a Gente É Assim?"] },
            { id: "bv-carnaval", titulo: "Carnaval", ano: 1988, cor: "sol", forma: "onda", imagem: "img/discos/bv-carnaval.jpg",
              faixas: ["Pense e Dance", "Lente", "Carnaval"] }
        ],
        musicas: [
            { titulo: "Bete Balanço", ano: 1984, relevancia: "Feita para o filme de mesmo nome e um grande sucesso da banda." },
            { titulo: "Maior Abandonado", ano: 1984, relevancia: "Faixa-título do disco, com a pegada blues-rock do grupo." },
            { titulo: "Todo Amor Que Houver Nessa Vida", ano: 1982, relevancia: "Uma das canções mais bonitas de Cazuza e Frejat." },
            { titulo: "Pense e Dance", ano: 1988, relevancia: "Sucesso da fase com Frejat nos vocais." }
        ]
    },
    {
        id: "lulu-santos",
        nome: "Lulu Santos",
        iniciais: "LS",
        generos: ["rock-brasileiro", "mpb"],
        cor: "anil",
        imagem: "img/artistas/lulusantos3.jpg",
        origem: "Rio de Janeiro, RJ",
        atividade: "1982 – hoje",
        paleta: { escuro: "#17082B", medio: "#47147A", realce: "#D977FF" },
        fotos: ["img/artistas/lulusantos2.jpg", "img/artistas/lulusantos.jpg"],
        bio: [
            "Guitarrista e compositor que se tornou um dos grandes nomes do pop brasileiro.",
            "Antes da carreira solo, tocou na banda Vímana, ao lado de Ritchie e Lobão.",
            "Com \"Tempos Modernos\" e \"Como uma Onda\", fez canções que atravessam gerações."
        ],
        marcos: [
            { ano: 1982, titulo: "Lança \"Tempos Modernos\"", texto: "Primeiro disco solo." },
            { ano: 1983, titulo: "Lança \"O Ritmo do Momento\"", texto: "Traz \"Como uma Onda\" e \"Um Certo Alguém\"." },
            { ano: 1984, titulo: "Lança \"Tudo Azul\"", texto: "Traz \"O Último Romântico\"." }
        ],
        albuns: [
            { id: "ls-tempos", titulo: "Tempos Modernos", ano: 1982, cor: "anil", forma: "sol", imagem: "img/discos/ls-tempos.jpg",
              faixas: ["Tempos Modernos", "De Repente Califórnia", "Tesouros da Juventude"] },
            { id: "ls-ritmo", titulo: "O Ritmo do Momento", ano: 1983, cor: "sol", forma: "onda", imagem: "img/discos/ls-ritmo.jpg",
              faixas: ["Como uma Onda", "Um Certo Alguém", "Adivinha o Quê"] },
            { id: "ls-azul", titulo: "Tudo Azul", ano: 1984, cor: "anil", forma: "circulo", imagem: "img/discos/ls-azul.jpg",
              faixas: ["Tudo Azul", "O Último Romântico", "Certas Coisas"] }
        ],
        musicas: [
            { titulo: "Tempos Modernos", ano: 1982, relevancia: "Canção otimista que abriu a carreira solo." },
            { titulo: "Como uma Onda", ano: 1983, relevancia: "Parceria com Nelson Motta sobre como tudo muda." },
            { titulo: "O Último Romântico", ano: 1984, relevancia: "Um dos grandes sucessos românticos dele." }
        ]
    }
];

let generos = [
    { id: "rock-brasileiro", nome: "Rock brasileiro" },
    { id: "mpb", nome: "MPB" },
    { id: "samba", nome: "Samba" },
    { id: "tropicalia", nome: "Tropicália" },
    { id: "forro", nome: "Forró" },
    { id: "soul-brasileiro", nome: "Soul brasileiro" }
];

function buscarArtista(id) {
    for (let i = 0; i < artistas.length; i++) {
        if (artistas[i].id == id) {
            return artistas[i];
        }
    }
    return null;
}


function buscarGenero(id) {
    for (let i = 0; i < generos.length; i++) {
        if (generos[i].id == id) {
            return generos[i];
        }
    }
    return null;
}
