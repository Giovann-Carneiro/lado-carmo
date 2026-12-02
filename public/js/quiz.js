let jogo = [];
let rodadaAtual = 0;
let pontos = 0;
let acertos = 0;
let sequencia = 0;
let maiorSequencia = 0;
let respostas = [];
let inicio = 0;
let respondeu = false;
let relogio = null;
const TEMPO_RODADA = 15;
const RODADAS = 5;

function mostrarTela(tela) {
  tela_abertura.classList.add("tela-escondida");
  tela_rodada.classList.add("tela-escondida");
  tela_resultado.classList.add("tela-escondida");
  tela.classList.remove("tela-escondida");
}

function comecarPartida() {
  jogo = [];
  rodadaAtual = 0;
  pontos = 0;
  acertos = 0;
  sequencia = 0;
  maiorSequencia = 0;
  respostas = [];

  while (jogo.length < RODADAS) {
    let indice = Math.floor(Math.random() * perguntas.length);
    let repetida = false;

    for (let i = 0; i < jogo.length; i++) {
      if (jogo[i].id == perguntas[indice].id) {
        repetida = true;
      }
    }

    if (repetida == false) {
      jogo.push(perguntas[indice]);
    }
  }

  mostrarTela(tela_rodada);
  mostrarRodada();
}

function mostrarRodada() {
  let pergunta = jogo[rodadaAtual];
  respondeu = false;
  inicio = Date.now();  

  p_rodada.innerHTML = `Rodada ${rodadaAtual + 1} de ${RODADAS}`;
  span_pontos.innerHTML = pontos;
  div_revelacao.innerHTML = "";

  if (pergunta.tipo == "letra") {
    p_tipo.innerHTML = "✍️ Complete a música";
  } else {
    p_tipo.innerHTML = "🎤 Sobre o artista";
  }
  h2_pergunta.innerHTML = pergunta.enunciado;

  mostrarArtista(pergunta);
  mostrarOpcoes(-1);
  ligarRelogio();
}

function mostrarArtista(pergunta) {
  let artista = buscarArtista(pergunta.artistaId);
  if (artista == null) {
    div_capa.innerHTML = "";
    p_dica.innerHTML = "";
    return;
  }

  let foto = `<div class="capa foto-artista cor-${artista.cor}">${artista.iniciais}</div>`;
  if (artista.imagem) {
    foto = `<div class="capa foto-artista"><img src="${artista.imagem}" alt="Foto de ${artista.nome}"></div>`;
  }
  div_capa.innerHTML = `<div class="capa-quiz">${foto}</div>`;
  p_dica.innerHTML = `${artista.nome} · ${artista.origem}`;
}

function ligarRelogio() {
  clearInterval(relogio);
  span_tempo.innerHTML = `${TEMPO_RODADA} s`;
  div_barra.style.width = "100%";

  relogio = setInterval(function () {
    let passou = (Date.now() - inicio) / 1000;
    let falta = TEMPO_RODADA - passou;

    if (falta <= 0) {
      span_tempo.innerHTML = "0 s";
      div_barra.style.width = "0%";
      responder(-1);
      return;
    }

    span_tempo.innerHTML = `${Math.ceil(falta)} s`;
    div_barra.style.width = `${falta / TEMPO_RODADA * 100}%`;
  }, 100);
}

function mostrarOpcoes(escolhida) {
  let pergunta = jogo[rodadaAtual];
  let letras = ["A", "B", "C", "D"];
  let html = "";

  for (let i = 0; i < pergunta.alternativas.length; i++) {
    let classe = "opcao";
    let travado = "";

    if (respondeu) {
      travado = "disabled";
      if (i == pergunta.certa) {
        classe += " certa";
      } else if (i == escolhida) {
        classe += " errada";
      } else {
        classe += " apagada";
      }
    }

    html += `
      <button class="${classe}" onclick="responder(${i})" ${travado}>
        <span class="opcao-letra">${letras[i]}</span>${pergunta.alternativas[i]}
      </button>`;
  }
  div_opcoes.innerHTML = html;
}

function responder(indice) {
  if (respondeu) {
    return;
  }
  respondeu = true;
  clearInterval(relogio);

  let pergunta = jogo[rodadaAtual];
  let textoCerto = pergunta.alternativas[pergunta.certa];

  let tempo = (Date.now() - inicio) / 1000;
  if (tempo > 99) {
    tempo = 99;
  }
  tempo = Math.round(tempo * 10) / 10;

  let acertou = indice == pergunta.certa;
  let ganhou = 0;

  if (acertou) {
    acertos++;
    sequencia++;
    if (sequencia > maiorSequencia) {
      maiorSequencia = sequencia;
    }
    ganhou = 100 + Math.round(Math.max(0, 15 - tempo) * 10);
    pontos += ganhou;
  } else {
    sequencia = 0;
  }

  respostas.push({
    perguntaId: pergunta.id,
    artistaId: pergunta.artistaId,
    enunciado: pergunta.enunciado,
    textoCerto: textoCerto,
    acertou: acertou,
    tempo: tempo
  });

  mostrarOpcoes(indice);
  span_pontos.innerHTML = pontos;

  let status = "";
  if (acertou) {
    status = `<p class="status certo">✓ Acertou! +${ganhou}</p>`;
  } else {
    status = `<p class="status errado">✕ Não foi dessa vez</p>`;
  }

  let textoBotao = "Próxima rodada";
  if (rodadaAtual == 9) {
    textoBotao = "Ver resultado";
  }

  div_revelacao.innerHTML = `
    <div>
      ${status}
      <h3>${textoCerto}</h3>
    </div>
    <div class="revelacao-acoes">
      <button class="botao botao-principal" onclick="proximaRodada()">${textoBotao}</button>
    </div>`;
}

function proximaRodada() {
  rodadaAtual++;
  if (rodadaAtual < RODADAS) {
    mostrarRodada();
  } else {
    mostrarResultado();
  }
}

function tituloPorAcertos(qtd) {
  if (qtd <= 1) {
    return "Turista musical";
  } else if (qtd == 2) {
    return "Ouvinte de rádio";
  } else if (qtd == 3) {
    return "Fã de carteirinha";
  } else if (qtd == 4) {
    return "Colecionador de vinil";
  } else {
    return "Enciclopédia da MPB";
  }
}

function mostrarResultado() {
  let titulo = tituloPorAcertos(acertos);

  p_pontos_final.innerHTML = pontos;
  h1_titulo.innerHTML = titulo;
  strong_acertos.innerHTML = acertos;
  strong_sequencia.innerHTML = maiorSequencia;

  let somaTempo = 0;
  for (let i = 0; i < respostas.length; i++) {
    somaTempo += respostas[i].tempo;
  }
  strong_tempo.innerHTML = `${Math.round(somaTempo / respostas.length * 10) / 10} s`;

  let html = "";
  for (let i = 0; i < respostas.length; i++) {
    let marca = "✅";
    let classe = "";
    if (respostas[i].acertou == false) {
      marca = "❌";
      classe = "errou";
    }
    html += `
      <li class="${classe}">
        <div class="resultado-texto">
          <strong>${respostas[i].textoCerto}</strong>
          <span class="legenda">${respostas[i].enunciado}</span>
        </div>
        <span>${marca}</span>
      </li>`;
  }
  ol_resultado.innerHTML = html;

  salvarPartida(titulo);
  mostrarTela(tela_resultado);
}

function salvarPartida(titulo) {
  if (sessionStorage.ID_USUARIO == undefined) {
    p_recorde_final.innerHTML = "Entre na sua conta para guardar esta partida.";
    return;
  }

  fetch("/partidas/salvar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      idUsuarioServer: sessionStorage.ID_USUARIO,
      pontosServer: pontos,
      acertosServer: acertos,
      maiorSequenciaServer: maiorSequencia,
      tituloServer: titulo,
      respostasServer: respostas
    })
  })
    .then(function (resposta) {
      if (resposta.ok) {
        p_recorde_final.innerHTML = "Partida salva no seu histórico.";
      } else {
        p_recorde_final.innerHTML = "Não consegui salvar a partida.";
      }
    })
    .catch(function () {
      p_recorde_final.innerHTML = "Não consegui falar com o servidor.";
    });
}
