<p align="center">
  <img src=".github/readme/capa.svg" alt="Carmo. Toda história tem um começo." width="100%">
</p>

<p align="center">
  <em>Um lugar para conhecer a música brasileira, com história, artistas, povo e emoção.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML-640017?style=for-the-badge&logo=html5&logoColor=EFEFC9" alt="HTML">
  <img src="https://img.shields.io/badge/CSS-640017?style=for-the-badge&logo=css&logoColor=EFEFC9" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-640017?style=for-the-badge&logo=javascript&logoColor=EFEFC9" alt="JavaScript">
  <img src="https://img.shields.io/badge/Node.js-2F1B1A?style=for-the-badge&logo=nodedotjs&logoColor=EFEFC9" alt="Node.js">
  <img src="https://img.shields.io/badge/Express-2F1B1A?style=for-the-badge&logo=express&logoColor=EFEFC9" alt="Express">
  <img src="https://img.shields.io/badge/MySQL-2F1B1A?style=for-the-badge&logo=mysql&logoColor=EFEFC9" alt="MySQL">
  <img src="https://img.shields.io/badge/Chart.js-E2323F?style=for-the-badge&logo=chartdotjs&logoColor=EFEFC9" alt="Chart.js">
</p>

<p align="center">
  <a href="#-a-história">A história</a> ·
  <a href="#-o-que-tem-no-site">O que tem no site</a> ·
  <a href="#-o-quiz">O quiz</a> ·
  <a href="#-como-rodar">Como rodar</a> ·
  <a href="#-arquitetura">Arquitetura</a> ·
  <a href="#-banco-de-dados">Banco de dados</a> ·
  <a href="#-api">API</a>
</p>

---

## 🎙 A história

**Carmo** é o sobrenome da minha avó, Maria do Carmo. Foi ela quem me apresentou à música brasileira: os discos na vitrola, o rádio ligado enquanto o almoço ficava pronto, as festas de família.

Na escola, percebi que pouca gente conhecia essas canções, às vezes chamadas de "música de velho". Este site é a minha forma de agradecer a ela e um convite para que outras pessoas descubram o que há por trás de cada música.

> *"Uma música brasileira quase nunca é só uma música: é também história, luta, representatividade e emoção."*

**O problema:** ouvir é fácil, conhecer nem tanto. A música está num aplicativo, a biografia em outro site, a história do gênero num terceiro. O Carmo reúne artista, gênero, época e impacto num só lugar.

<p align="center">
  <img src=".github/readme/historia.png" alt="Página A história, com Maria do Carmo ao lado do toca-discos" width="90%">
</p>

---

## 💿 O que tem no site

| Página | O que você encontra |
|---|---|
| **Início** | A proposta do projeto, artistas em destaque e o seu recorde no quiz |
| **Artistas** | 30 artistas, com os meus favoritos em destaque |
| **Página do artista** | Biografia, marcos da carreira, músicas que marcaram e principais discos |
| **Quiz** | *Adivinhe a música*: 10 rodadas contra o relógio |
| **Meu histórico** | Gráficos de evolução, acerto por tipo de pergunta, últimas partidas e seus artistas |
| **A história** | A memória que deu origem ao projeto |
| **Cadastro e login** | Conta própria para guardar as partidas |

**Gêneros:** MPB · Tropicália · Rock brasileiro · Samba · Soul brasileiro · Forró

<table>
  <tr>
    <td width="50%"><img src=".github/readme/index.png" alt="Página inicial"><p align="center"><sub>Início</sub></p></td>
    <td width="50%"><img src=".github/readme/artistas.png" alt="Página de artistas"><p align="center"><sub>Artistas</sub></p></td>
  </tr>
  <tr>
    <td width="50%"><img src=".github/readme/artista.png" alt="Página do artista Cazuza"><p align="center"><sub>Página do artista</sub></p></td>
    <td width="50%"><img src=".github/readme/quiz.png" alt="Tela inicial do quiz"><p align="center"><sub>Quiz</sub></p></td>
  </tr>
</table>

---

## 🎯 O quiz

Cada partida sorteia **10 perguntas** de um total de 56, sem repetir, de dois tipos: **completar a música** e **sobre o artista**.

| Regra | Valor |
|---|---|
| Tempo por rodada | 15 segundos |
| Acerto | 100 pontos |
| Bônus de rapidez | até 150 pontos |
| Erro ou tempo esgotado | 0 ponto e a sequência zera |

No fim, a quantidade de acertos define o seu título:

| Acertos | Título |
|:---:|---|
| 0 a 2 | Turista musical |
| 3 e 4 | Ouvinte de rádio |
| 5 e 6 | Fã de carteirinha |
| 7 e 8 | Colecionador de vinil |
| 9 e 10 | Enciclopédia da MPB |

Quem está com a conta aberta tem a partida salva no histórico.

---

## ▶ Como rodar

### Pré-requisitos

- [Node.js](https://nodejs.org/) com npm
- [MySQL](https://dev.mysql.com/downloads/) em execução

### 1. Baixar o projeto

```bash
git clone https://github.com/Giovann-Carneiro/lado-carmo.git
cd lado-carmo
npm install
```

### 2. Criar o banco

Execute os scripts de `src/database`, **nesta ordem**, no MySQL Workbench ou no terminal do MySQL:

1. `script-carmo.sql`: cria o banco `carmo` e as tabelas
2. `dados-carmo.sql`: insere os gêneros e os artistas
3. `perguntas-carmo.sql`: insere as perguntas do quiz

> [!WARNING]
> O primeiro script começa com `DROP DATABASE IF EXISTS carmo`. Se o banco já existir, ele é apagado, junto com as contas e as partidas.

### 3. Configurar o ambiente

Copie `.env.exemplo` com o nome `.env.dev` e preencha:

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

### 4. Ligar o servidor

```bash
npm start
```

Abra o endereço mostrado no terminal (com a configuração acima, `http://localhost:3333`). Para reiniciar sozinho a cada alteração, use `npm run dev`.

Em produção, mude a variável `ambiente_processo` na primeira linha do `app.js` para `producao` e preencha o arquivo `.env`.

---

## 🏗 Arquitetura

O Express entrega as páginas e responde à API, separada em rotas, controllers e models.

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#EFEFC9', 'primaryTextColor': '#2F1B1A', 'primaryBorderColor': '#640017', 'lineColor': '#E2323F'}}}%%
flowchart LR
    A[Páginas<br>HTML, CSS, JS] -->|fetch| B[Rotas]
    B --> C[Controllers<br>validação]
    C --> D[Models<br>SQL]
    D --> E[(MySQL)]
```

```text
lado-carmo/
├── app.js                  # servidor Express
├── public/                 # o que o navegador recebe
│   ├── *.html              # páginas
│   ├── css/                # base.css + um arquivo por página
│   ├── js/                 # artistas, perguntas, quiz e conta
│   └── img/                # logo, artistas, discos e fotos
└── src/
    ├── routes/             # usuarios e partidas
    ├── controllers/        # validações e respostas
    ├── models/             # consultas SQL
    └── database/           # conexão e scripts
```

---

## 🗃 Banco de dados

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

---

## 🔌 API

| Método | Rota | O que faz | Corpo ou parâmetro |
|---|---|---|---|
| `POST` | `/usuarios/cadastrar` | Cria uma conta | `nomeServer`, `emailServer`, `senhaServer` |
| `POST` | `/usuarios/autenticar` | Faz o login | `emailServer`, `senhaServer` |
| `POST` | `/partidas/salvar` | Salva a partida e as 10 respostas | `idUsuarioServer`, `pontosServer`, `acertosServer`, `maiorSequenciaServer`, `tituloServer`, `respostasServer` |
| `GET` | `/partidas/listar/:idUsuario` | Lista as partidas de uma pessoa | `idUsuario` |

**Cuidados no código:** as consultas usam parâmetros (`?`), a senha é guardada como hash SHA-256 e o cadastro é validado na tela e no servidor.

**Limite conhecido:** este é um projeto de estudo. A API não tem sessão nem token, então não deve ser publicada na internet sem essa proteção.

---

## 🎨 Identidade visual

Inspirada em vitrolas, capas de disco e papel antigo.

| Cor | Nome | Código |
|:---:|---|---|
| ![](https://img.shields.io/badge/%20-EFEFC9?style=flat-square) | Creme (fundo) | `#EFEFC9` |
| ![](https://img.shields.io/badge/%20-2F1B1A?style=flat-square) | Café (texto) | `#2F1B1A` |
| ![](https://img.shields.io/badge/%20-640017?style=flat-square) | Vinho (destaque) | `#640017` |
| ![](https://img.shields.io/badge/%20-E2323F?style=flat-square) | Coral | `#E2323F` |
| ![](https://img.shields.io/badge/%20-F0B23B?style=flat-square) | Sol | `#F0B23B` |
| ![](https://img.shields.io/badge/%20-1F5A85?style=flat-square) | Anil | `#1F5A85` |

**Fontes:** Libre Caslon Condensed (títulos) · DM Sans (texto) · IBM Plex Mono (detalhes) · Mrs Saint Delafield (assinatura)

---

## 🤖 Uso de IA

A inteligência artificial foi usada como apoio no CSS, na montagem dos dados dos artistas e das perguntas, como auxiliar na construção da API e do quiz a partir do projeto base *web-data-viz*, e na revisão de segurança.

---

## 📄 Créditos e licença

Desenvolvido por **Giovanna Silva Carneiro** ([@Giovann-Carneiro](https://github.com/Giovann-Carneiro)).

Código sob licença MIT. As fotos de família são de uso pessoal. As imagens de artistas e as capas de discos pertencem aos respectivos donos e aparecem com finalidade educativa; a licença do código não vale para elas.

<p align="center">
  <br>
  <img src="public/img/logo/logo-disco-icone.png" alt="" width="56">
  <br>
  <em>Cada música carrega uma história.</em>
  <br>
  <sub>Feito no Brasil, em memória das tardes com Maria do Carmo.</sub>
</p>
