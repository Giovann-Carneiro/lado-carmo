<p align="center">
  <img src=".github/readme/capa.png" alt="Carmo. Toda história tem um começo." width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-640017?style=flat-square&logo=html5&logoColor=EFEFC9" alt="HTML">
  <img src="https://img.shields.io/badge/CSS-640017?style=flat-square&logo=css&logoColor=EFEFC9" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-640017?style=flat-square&logo=javascript&logoColor=EFEFC9" alt="JavaScript">
  <img src="https://img.shields.io/badge/Node.js-2F1B1A?style=flat-square&logo=nodedotjs&logoColor=EFEFC9" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-2F1B1A?style=flat-square&logo=express&logoColor=EFEFC9" alt="Express">
  <img src="https://img.shields.io/badge/MySQL-2F1B1A?style=flat-square&logo=mysql&logoColor=EFEFC9" alt="MySQL">
  <img src="https://img.shields.io/badge/Chart.js-E2323F?style=flat-square&logo=chartdotjs&logoColor=EFEFC9" alt="Chart.js">
</p>

## Sobre o projeto

<img src=".github/readme/historia.png" alt="Maria do Carmo ao lado do toca-discos" width="100%">

O Carmo reúne num só lugar os artistas da música brasileira, suas histórias e suas músicas, para despertar a curiosidade e incentivar a descoberta e a valorização desse universo.

## O site

<img src=".github/readme/galeria.png" alt="Telas do Carmo: início, artistas, página do Cazuza e quiz" width="100%">

São 30 artistas de 6 gêneros, cada um com biografia, marcos, músicas e discos. No quiz *Adivinhe a música* são 10 rodadas de 15 segundos, com 100 pontos pelo acerto e até 150 pela rapidez. Quem tem conta guarda as partidas no histórico, com gráficos da sua evolução.

## Como rodar

**Pré-requisitos:** [Node.js](https://nodejs.org/) e [MySQL](https://dev.mysql.com/downloads/).

**1. Baixar o projeto**

```bash
git clone https://github.com/Giovann-Carneiro/lado-carmo.git
cd lado-carmo
npm install
```

**2. Criar o banco:** execute os scripts de `src/database` nesta ordem: `script-carmo.sql`, `dados-carmo.sql` e `perguntas-carmo.sql`.

> [!WARNING]
> O primeiro script começa com `DROP DATABASE IF EXISTS carmo`. Se o banco já existir, ele é apagado, junto com as contas e as partidas.

**3. Configurar:** copie `.env.exemplo` com o nome `.env.dev` e preencha com os dados do seu MySQL:

```ini
AMBIENTE_PROCESSO=desenvolvimento

DB_HOST=localhost
DB_DATABASE=carmo
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_PORT=3306

APP_PORT=3333
APP_HOST=localhost
```

**4. Ligar o servidor**

```bash
npm start
```

Abra o endereço que aparece no terminal (com a configuração acima, `http://localhost:3333`).

## Arquitetura

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#EFEFC9', 'primaryTextColor': '#2F1B1A', 'primaryBorderColor': '#640017', 'lineColor': '#E2323F'}}}%%
flowchart LR
    A["Páginas<br>HTML · CSS · JS"] -->|fetch| B["Rotas"]
    B --> C["Controllers<br>validação"]
    C --> D["Models<br>SQL"]
    D --> E[("MySQL")]
```

## Banco de dados

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#EFEFC9', 'primaryTextColor': '#2F1B1A', 'primaryBorderColor': '#640017', 'lineColor': '#E2323F'}}}%%
erDiagram
    usuario  ||--o{ partida : joga
    partida  ||--o{ resposta : tem
    pergunta ||--o{ resposta : recebe
    artista  ||--o{ pergunta : tema
    artista  ||--o{ artista_genero : possui
    genero   ||--o{ artista_genero : classifica

    usuario {
        int id PK
        varchar nome
        varchar email UK
        char senha
        datetime data_cadastro
    }
    partida {
        int id PK
        int fk_usuario FK
        datetime data
        int pontos
        int acertos
        int maior_sequencia
        varchar titulo
    }
    resposta {
        int id PK
        int fk_partida FK
        int fk_pergunta FK
        tinyint acertou
        decimal tempo_resposta
    }
    pergunta {
        int id PK
        varchar tipo
        varchar enunciado
        int fk_artista FK
    }
    artista {
        int id PK
        varchar codigo UK
        varchar nome
    }
    genero {
        int id PK
        varchar codigo UK
        varchar nome
    }
    artista_genero {
        int fk_artista PK, FK
        int fk_genero PK, FK
    }
```

## API

| Método | Rota | O que faz |
|:---:|---|---|
| ![POST](https://img.shields.io/badge/POST-640017?style=flat-square) | `/usuarios/cadastrar` | Cria uma conta |
| ![POST](https://img.shields.io/badge/POST-640017?style=flat-square) | `/usuarios/autenticar` | Faz o login |
| ![POST](https://img.shields.io/badge/POST-640017?style=flat-square) | `/partidas/salvar` | Salva a partida e as 10 respostas |
| ![GET](https://img.shields.io/badge/GET-1F5A85?style=flat-square) | `/partidas/listar/:idUsuario` | Lista as partidas de uma pessoa |

As consultas usam parâmetros (`?`) contra SQL injection, a senha é guardada como hash SHA-256 e o cadastro é validado na tela e no servidor.

---

<p align="center">
  Desenvolvido por <b>Giovanna Silva Carneiro</b> · <a href="https://github.com/Giovann-Carneiro">@Giovann-Carneiro</a>
</p>

<p align="center"><sub>
  Código sob licença MIT. As imagens de artistas e as capas de discos pertencem aos respectivos donos e aparecem com finalidade educativa.
</sub></p>

<p align="center">
  <img src=".github/readme/rodape.png" alt="Cada música carrega uma história. Feito no Brasil, em memória das tardes com Maria do Carmo." width="100%">
</p>
