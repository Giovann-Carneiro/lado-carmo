var partidaModel = require("../models/partidaModel");

function salvar(req, res) {
    var idUsuario = req.body.idUsuarioServer;
    var pontos = req.body.pontosServer;
    var acertos = req.body.acertosServer;
    var maiorSequencia = req.body.maiorSequenciaServer;
    var titulo = req.body.tituloServer;
    var respostas = req.body.respostasServer;

    if (idUsuario == undefined) {
        res.status(400).send("O usuário está undefined!");
    } else if (pontos == undefined || acertos == undefined) {
        res.status(400).send("Os pontos estão undefined!");
    } else if (!Array.isArray(respostas) || respostas.length != 10) {
        res.status(400).send("A partida precisa ter 10 respostas.");
    } else {

        partidaModel.salvarPartida(idUsuario, pontos, acertos, maiorSequencia, titulo)
            .then(function (resultado) {
                var idPartida = resultado.insertId;
                return partidaModel.salvarRespostas(idPartida, respostas);
            })
            .then(function () {
                res.status(201).send("Partida salva.");
            })
            .catch(function (erro) {
                console.log("\nHouve um erro ao salvar a partida! Erro: ", erro.sqlMessage);
                res.status(500).json(erro.sqlMessage);
            });
    }
}

function listar(req, res) {
    var idUsuario = req.params.idUsuario;
    var partidas = [];

    partidaModel.listarPartidas(idUsuario)
        .then(function (resultado) {
            partidas = resultado;
            return partidaModel.listarRespostas(idUsuario);
        })
        .then(function (respostas) {
            var lista = [];
            for (var i = 0; i < partidas.length; i++) {
                var partida = {
                    data: partidas[i].data,
                    pontos: partidas[i].pontos,
                    acertos: partidas[i].acertos,
                    maiorSequencia: partidas[i].maior_sequencia,
                    titulo: partidas[i].titulo,
                    respostas: []
                };
                for (var j = 0; j < respostas.length; j++) {
                    if (respostas[j].fk_partida == partidas[i].id) {
                        partida.respostas.push({
                            enunciado: respostas[j].enunciado,
                            artistaId: respostas[j].artista_id,
                            tipo: respostas[j].tipo,
                            acertou: respostas[j].acertou == 1,
                            tempo: Number(respostas[j].tempo_resposta)
                        });
                    }
                }
                lista.push(partida);
            }
            res.json(lista);
        })
        .catch(function (erro) {
            console.log("\nHouve um erro ao listar as partidas! Erro: ", erro.sqlMessage);
            res.status(500).json(erro.sqlMessage);
        });
}

module.exports = {
    salvar,
    listar
};
