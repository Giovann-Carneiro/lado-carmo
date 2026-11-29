let perguntas = [
    { id: 1,  tipo: "letra", artistaId: "roberto-carlos",
      enunciado: `Complete o título de Roberto Carlos: "Eu quero ter um milhão de ___"`,
      alternativas: ["Dólares", "Amigos", "Fãs", "Beijos"], certa: 1 },

    { id: 2,  tipo: "letra", artistaId: "luiz-gonzaga",
      enunciado: `Complete o título de Luiz Gonzaga: "Asa ___"`,
      alternativas: ["Negra", "Dourada", "Branca", "Azul"], certa: 2 },

    { id: 3,  tipo: "letra", artistaId: "jorge-ben-jor",
      enunciado: `Complete a letra de Jorge Ben Jor: "Moro num país ___"`,
      alternativas: ["Tropical", "Distante", "Pequeno", "Gelado"], certa: 0 },

    { id: 4,  tipo: "letra", artistaId: "gilberto-gil",
      enunciado: `Complete o título de Gilberto Gil: "Andar com ___"`,
      alternativas: ["Calma", "Alegria", "Cuidado", "Fé"], certa: 3 },

    { id: 5,  tipo: "letra", artistaId: "rita-lee",
      enunciado: `Complete o título de Rita Lee: "Ovelha ___"`,
      alternativas: ["Branca", "Negra", "Rosa", "Perdida"], certa: 1 },

    { id: 6,  tipo: "letra", artistaId: "tim-maia",
      enunciado: `Complete o título de Tim Maia: "Não quero ___ (só quero amar)"`,
      alternativas: ["Dinheiro", "Presente", "Conselho", "Compromisso"], certa: 0 },

    { id: 7,  tipo: "letra", artistaId: "djavan",
      enunciado: `Complete o título de Djavan: "Meu bem ___"`,
      alternativas: ["Viver", "Amar", "Querer", "Ter"], certa: 2 },

    { id: 8,  tipo: "letra", artistaId: "cazuza",
      enunciado: `Complete o título de Cazuza: "O Tempo Não ___"`,
      alternativas: ["Volta", "Pára", "Cura", "Espera"], certa: 1 },

    { id: 9,  tipo: "letra", artistaId: "legiao-urbana",
      enunciado: `Complete o título da Legião Urbana: "Eduardo e ___"`,
      alternativas: ["Carolina", "Beatriz", "Mariana", "Mônica"], certa: 3 },

    { id: 10, tipo: "letra", artistaId: "chico-buarque",
      enunciado: `Complete o título de Chico Buarque: "A ___"`,
      alternativas: ["Banda", "Rua", "Festa", "Casa"], certa: 0 },

    { id: 11, tipo: "artista", artistaId: "luiz-gonzaga",
      enunciado: `Luiz Gonzaga ficou conhecido como o "Rei do ___"`,
      alternativas: ["Samba", "Choro", "Frevo", "Baião"], certa: 3 },

    { id: 12, tipo: "artista", artistaId: "roberto-carlos",
      enunciado: `Qual é o apelido de Roberto Carlos?`,
      alternativas: ["Príncipe", "Imperador", "Rei", "Mago"], certa: 2 },

    { id: 13, tipo: "artista", artistaId: "gilberto-gil",
      enunciado: `Gilberto Gil foi ministro de qual área no governo federal (2003 a 2008)?`,
      alternativas: ["Cultura", "Educação", "Turismo", "Comunicação"], certa: 0 },

    { id: 14, tipo: "artista", artistaId: "rita-lee",
      enunciado: `Rita Lee é conhecida como a "Rainha do ___"`,
      alternativas: ["Samba", "Forró", "Pop", "Rock"], certa: 3 },

    { id: 15, tipo: "artista", artistaId: "tim-maia",
      enunciado: `Qual destas músicas é de Tim Maia?`,
      alternativas: ["Garota de Ipanema", "Azul da Cor do Mar", "Águas de Março", "Asa Branca"], certa: 1 },

    { id: 16, tipo: "artista", artistaId: "cazuza",
      enunciado: `Cazuza foi vocalista de qual banda?`,
      alternativas: ["Titãs", "Capital Inicial", "Os Paralamas do Sucesso", "Barão Vermelho"], certa: 3 },

    { id: 17, tipo: "artista", artistaId: "legiao-urbana",
      enunciado: `Quem era o vocalista da Legião Urbana?`,
      alternativas: ["Cazuza", "Herbert Vianna", "Renato Russo", "Dado Villa-Lobos"], certa: 2 },

    { id: 18, tipo: "artista", artistaId: "chico-buarque",
      enunciado: `Qual destas músicas é de Chico Buarque?`,
      alternativas: ["Evidências", "Detalhes", "Construção", "Eduardo e Mônica"], certa: 2 },

    { id: 19, tipo: "artista", artistaId: "djavan",
      enunciado: `Qual destas músicas é de Djavan?`,
      alternativas: ["Oceano", "Epitáfio", "Anunciação", "Trem-Bala"], certa: 0 },

    { id: 20, tipo: "artista", artistaId: "skank",
      enunciado: `Qual destas músicas é do Skank?`,
      alternativas: ["Pais e Filhos", "Ela Partiu", "Pro Dia Nascer Feliz", "Garota Nacional"], certa: 3 },

    { id: 21, tipo: "artista", artistaId: "jorge-ben-jor",
      enunciado: `Qual destas músicas é de Jorge Ben Jor?`,
      alternativas: ["Detalhes", "Mas que Nada", "Construção", "Pais e Filhos"], certa: 1 },

    { id: 22, tipo: "artista", artistaId: "skank",
      enunciado: `De qual estado brasileiro é a banda Skank?`,
      alternativas: ["Bahia", "Rio de Janeiro", "Pernambuco", "Minas Gerais"], certa: 3 },

    { id: 23, tipo: "letra", artistaId: "charlie-brown-jr",
      enunciado: `Complete o título do Charlie Brown Jr.: "Só os Loucos ___"`,
      alternativas: ["Amam", "Sabem", "Sonham", "Dançam"], certa: 1 },

    { id: 24, tipo: "artista", artistaId: "charlie-brown-jr",
      enunciado: `Quem era o vocalista do Charlie Brown Jr.?`,
      alternativas: ["Chorão", "Dinho Ouro Preto", "Marcelo D2", "Samuel Rosa"], certa: 0 },

    { id: 25, tipo: "letra", artistaId: "ritchie",
      enunciado: `Complete o título de Ritchie: "Menina ___"`,
      alternativas: ["Bonita", "Veneno", "Mulher", "Malvada"], certa: 1 },

    { id: 26, tipo: "artista", artistaId: "ritchie",
      enunciado: `Ritchie nasceu em qual país antes de fazer carreira no Brasil?`,
      alternativas: ["Estados Unidos", "Portugal", "Inglaterra", "Irlanda"], certa: 2 },

    { id: 27, tipo: "letra", artistaId: "jorge-vercillo",
      enunciado: `Complete o título de Jorge Vercillo: "Que Nem ___"`,
      alternativas: ["Maré", "Rio", "Vento", "Chuva"], certa: 0 },

    { id: 28, tipo: "artista", artistaId: "jorge-vercillo",
      enunciado: `Qual destas músicas é de Jorge Vercillo?`,
      alternativas: ["Tempo Perdido", "Oceano", "Monalisa", "Exagerado"], certa: 2 },

    { id: 29, tipo: "letra", artistaId: "gal-costa",
      enunciado: `Complete o título de Gal Costa: "Vapor ___"`,
      alternativas: ["Quente", "Barato", "Branco", "Leve"], certa: 1 },

    { id: 30, tipo: "artista", artistaId: "gal-costa",
      enunciado: `Gal Costa foi uma das vozes de qual movimento musical do fim dos anos 1960?`,
      alternativas: ["Bossa Nova", "Jovem Guarda", "Tropicália", "Manguebeat"], certa: 2 },

    { id: 31, tipo: "letra", artistaId: "mamonas-assassinas",
      enunciado: `Complete o título dos Mamonas Assassinas: "Pelados em ___"`,
      alternativas: ["Santos", "Guarulhos", "Recife", "Copacabana"], certa: 0 },

    { id: 32, tipo: "artista", artistaId: "mamonas-assassinas",
      enunciado: `Quem era o vocalista dos Mamonas Assassinas?`,
      alternativas: ["Chorão", "Dinho", "Supla", "Tico Santa Cruz"], certa: 1 },

    { id: 33, tipo: "letra", artistaId: "o-rappa",
      enunciado: `Complete o título de O Rappa: "Pescador de ___"`,
      alternativas: ["Sonhos", "Ilusões", "Estrelas", "Pérolas"], certa: 1 },

    { id: 34, tipo: "artista", artistaId: "o-rappa",
      enunciado: `Quem era o vocalista de O Rappa?`,
      alternativas: ["Marcelo D2", "Chorão", "Marcelo Falcão", "Dinho Ouro Preto"], certa: 2 },

    { id: 35, tipo: "letra", artistaId: "rubel",
      enunciado: `Complete o título de Rubel: "Quando Bate Aquela ___"`,
      alternativas: ["Saudade", "Vontade", "Tristeza", "Chuva"], certa: 0 },

    { id: 36, tipo: "artista", artistaId: "rubel",
      enunciado: `Qual é o nome do primeiro disco de Rubel?`,
      alternativas: ["Casas", "As Palavras", "Mantra", "Pearl"], certa: 3 },

    { id: 37, tipo: "letra", artistaId: "titas",
      enunciado: `Complete o título dos Titãs: "Cabeça ___"`,
      alternativas: ["Feita", "Dinossauro", "de Vento", "Fria"], certa: 1 },

    { id: 38, tipo: "artista", artistaId: "titas",
      enunciado: `De qual cidade são os Titãs?`,
      alternativas: ["Brasília", "Rio de Janeiro", "São Paulo", "Porto Alegre"], certa: 2 },

    { id: 39, tipo: "letra", artistaId: "alceu-valenca",
      enunciado: `Complete o título de Alceu Valença: "Coração ___"`,
      alternativas: ["Valente", "Vagabundo", "Partido", "Bobo"], certa: 3 },

    { id: 40, tipo: "artista", artistaId: "alceu-valenca",
      enunciado: `Qual destas músicas é de Alceu Valença?`,
      alternativas: ["Anunciação", "Sampa", "Oceano", "Flores"], certa: 0 },

    { id: 41, tipo: "letra", artistaId: "raul-seixas",
      enunciado: `Complete o título de Raul Seixas: "Metamorfose ___"`,
      alternativas: ["Constante", "Ambulante", "Gigante", "Distante"], certa: 1 },

    { id: 42, tipo: "artista", artistaId: "raul-seixas",
      enunciado: `Quem foi o parceiro de Raul Seixas na composição de "Gita"?`,
      alternativas: ["Nelson Motta", "Antonio Cicero", "Paulo Coelho", "Humberto Teixeira"], certa: 2 },

    { id: 43, tipo: "letra", artistaId: "marisa-monte",
      enunciado: `Complete o título de Marisa Monte: "Bem Que Se ___"`,
      alternativas: ["Quis", "Fez", "Foi", "Viu"], certa: 0 },

    { id: 44, tipo: "artista", artistaId: "marisa-monte",
      enunciado: `Marisa Monte formou os Tribalistas com Carlinhos Brown e quem?`,
      alternativas: ["Nando Reis", "Lenine", "Zeca Baleiro", "Arnaldo Antunes"], certa: 3 },

    { id: 45, tipo: "letra", artistaId: "vanessa-da-mata",
      enunciado: `Complete o título de Vanessa da Mata: "Não Me Deixe ___"`,
      alternativas: ["Ir", "Só", "Aqui", "Triste"], certa: 1 },

    { id: 46, tipo: "artista", artistaId: "vanessa-da-mata",
      enunciado: `Quem canta "Boa Sorte" com Vanessa da Mata?`,
      alternativas: ["Jack Johnson", "Manu Chao", "Ben Harper", "Jason Mraz"], certa: 2 },

    { id: 47, tipo: "letra", artistaId: "capital-inicial",
      enunciado: `Complete o título do Capital Inicial: "Música ___"`,
      alternativas: ["Urbana", "Moderna", "Noturna", "Popular"], certa: 0 },

    { id: 48, tipo: "artista", artistaId: "capital-inicial",
      enunciado: `Quem é o vocalista do Capital Inicial?`,
      alternativas: ["Renato Russo", "Herbert Vianna", "Paulo Ricardo", "Dinho Ouro Preto"], certa: 3 },

    { id: 49, tipo: "letra", artistaId: "marina-lima",
      enunciado: `Complete o título de uma música gravada por Marina Lima: "Não Sei ___"`,
      alternativas: ["Mentir", "Dançar", "Amar", "Voltar"], certa: 1 },

    { id: 50, tipo: "artista", artistaId: "marina-lima",
      enunciado: `Qual poeta, irmão de Marina Lima, compôs com ela?`,
      alternativas: ["Waly Salomão", "Cacaso", "Antonio Cicero", "Paulo Leminski"], certa: 2 },

    { id: 51, tipo: "letra", artistaId: "gonzaguinha",
      enunciado: `Complete o título de Gonzaguinha: "O Que É, O Que ___"`,
      alternativas: ["É", "Será", "Foi", "Há"], certa: 0 },

    { id: 52, tipo: "artista", artistaId: "gonzaguinha",
      enunciado: `Gonzaguinha era filho de qual artista?`,
      alternativas: ["Dominguinhos", "Jackson do Pandeiro", "Dorival Caymmi", "Luiz Gonzaga"], certa: 3 },

    { id: 53, tipo: "letra", artistaId: "barao-vermelho",
      enunciado: `Complete o título do Barão Vermelho: "Bete ___"`,
      alternativas: ["Davis", "Balanço", "Morena", "Carolina"], certa: 1 },

    { id: 54, tipo: "artista", artistaId: "barao-vermelho",
      enunciado: `Quem assumiu os vocais do Barão Vermelho depois da saída de Cazuza?`,
      alternativas: ["Lobão", "Leoni", "Frejat", "Lulu Santos"], certa: 2 },

    { id: 55, tipo: "letra", artistaId: "lulu-santos",
      enunciado: `Complete o título de Lulu Santos: "Como uma ___"`,
      alternativas: ["Onda", "Flor", "Estrela", "Canção"], certa: 0 },

    { id: 56, tipo: "artista", artistaId: "lulu-santos",
      enunciado: `Qual destas músicas é de Lulu Santos?`,
      alternativas: ["Exagerado", "Monalisa", "Pescador de Ilusões", "Tempos Modernos"], certa: 3 },

    { id: 57, tipo: "letra", artistaId: "belchior",
      enunciado: `Complete o título de Belchior: "Apenas um Rapaz Latino-___"`,
      alternativas: ["Americano", "Brasileiro", "Nordestino", "Africano"], certa: 0 },

    { id: 58, tipo: "artista", artistaId: "belchior",
      enunciado: `Qual cantora fez sucesso em 1976 com "Como Nossos Pais", de Belchior?`,
      alternativas: ["Gal Costa", "Elis Regina", "Maria Bethânia", "Rita Lee"], certa: 1 }
];
