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

O Carmo é uma plataforma web que reúne, em um único lugar, artistas da música brasileira, suas trajetórias e suas obras. O objetivo é despertar a curiosidade do público e incentivar a descoberta e a valorização desse repertório.

## Funcionalidades

<img src=".github/readme/galeria.png" alt="Telas do Carmo: início, artistas, página do Cazuza e quiz" width="100%">

<img src=".github/readme/funcionalidades.png" alt="Funcionalidades: catálogo com 30 artistas de 6 gêneros, com biografia, marcos, músicas e discos; quiz Adivinhe a música com 10 rodadas de 15 segundos; histórico do usuário com gráficos de evolução e desempenho por artista; cadastro e login integrados à API." width="100%">

## Decisões do projeto

<table>
  <tr>
    <td align="center" valign="top" width="72"><br><code>01</code></td>
    <td>
      <h4>Proteção contra SQL injection</h4>
      Nenhuma consulta é montada juntando textos. Os dados do usuário são enviados por <b>parâmetros (<code>?</code>)</b> e o driver <code>mysql2</code> os trata apenas como valor, nunca como comando. Assim, uma entrada como <code>' OR 1=1 --</code> no login não altera a consulta.
      <br><br>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top"><br><code>02</code></td>
    <td>
      <h4>Validação em duas camadas</h4>
      Os dados de cadastro são validados no front-end e novamente no servidor, e as senhas são armazenadas com <b>hash SHA-256</b>.
      <br><br>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top"><br><code>03</code></td>
    <td>
      <h4>Registro detalhado das respostas</h4>
      Além do placar, cada resposta é armazenada, o que permite identificar os artistas com maior e menor índice de acerto.
      <br><br>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top"><br><code>04</code></td>
    <td>
      <h4>Pontuação por desempenho</h4>
      Cada acerto vale <b>100 pontos</b>, com bônus de até <b>150 pontos</b> proporcional à rapidez da resposta.
      <br><br>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top"><br><code>05</code></td>
    <td>
      <h4>Sorteio sem repetição</h4>
      Cada partida seleciona <b>10 perguntas distintas</b> de um banco de 56.
      <br><br>
    </td>
  </tr>
  <tr>
    <td align="center" valign="top"><br><code>06</code></td>
    <td>
      <h4>Classificação ao final da partida</h4>
      O usuário recebe um título de acordo com o número de acertos, de <i>Turista musical</i> a <i>Enciclopédia da MPB</i>.
      <br><br>
    </td>
  </tr>
</table>

## Como executar

**Pré-requisitos:** [Node.js](https://nodejs.org/) e [MySQL](https://dev.mysql.com/downloads/).

**1. Clonar o repositório e instalar as dependências**

```bash
git clone https://github.com/Giovann-Carneiro/lado-carmo.git
cd lado-carmo
npm install
```

**2. Criar o banco de dados:** execute os scripts de `src/database` na seguinte ordem: `script-carmo.sql`, `dados-carmo.sql` e `perguntas-carmo.sql`.

> [!WARNING]
> O script `script-carmo.sql` executa `DROP DATABASE IF EXISTS carmo`. Caso o banco já exista, todos os dados, incluindo contas e partidas, serão apagados.

**3. Configurar as variáveis de ambiente:** crie o arquivo `.env.dev` a partir do `.env.exemplo` e preencha com as credenciais do seu MySQL:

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

**4. Iniciar o servidor**

```bash
npm start
```

A aplicação ficará disponível no endereço exibido no terminal (com a configuração acima, `http://localhost:3333`).

## Arquitetura

```mermaid
%%{init: {'theme': 'base', 'themeVariables': {'primaryColor': '#EFEFC9', 'primaryTextColor': '#2F1B1A', 'primaryBorderColor': '#640017', 'lineColor': '#E2323F'}}}%%
flowchart LR
    A["Páginas<br>HTML · CSS · JS"] -->|fetch| B["Rotas"]
    B --> C["Controllers<br>validação"]
    C --> D["Models<br>SQL"]
    D --> E[("MySQL")]
```

## API

| Método | Rota | O que faz |
|:---:|---|---|
| ![POST](https://img.shields.io/badge/POST-640017?style=flat-square) | `/usuarios/cadastrar` | Cria uma conta |
| ![POST](https://img.shields.io/badge/POST-640017?style=flat-square) | `/usuarios/autenticar` | Faz o login |
| ![POST](https://img.shields.io/badge/POST-640017?style=flat-square) | `/partidas/salvar` | Salva a partida e as 10 respostas |
| ![GET](https://img.shields.io/badge/GET-1F5A85?style=flat-square) | `/partidas/listar/:idUsuario` | Lista as partidas de uma pessoa |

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
