var database = require("../database/config");

function salvarPartida(idUsuario, pontos, acertos, maiorSequencia, titulo) {
    var instrucaoSql = `
        INSERT INTO partida (fk_usuario, pontos, acertos, maior_sequencia, titulo)
        VALUES (?, ?, ?, ?, ?);
    `;
    return database.executar(instrucaoSql, [idUsuario, pontos, acertos, maiorSequencia, titulo]);
}

function salvarRespostas(idPartida, respostas) {
    var instrucaoSql = "INSERT INTO resposta (fk_partida, fk_pergunta, acertou, tempo_resposta) VALUES ";
    var valores = [];
    for (var i = 0; i < respostas.length; i++) {
        if (i > 0) {
            instrucaoSql += ", ";
        }
        instrucaoSql += "(?, ?, ?, ?)";
        var acertou = 0;
        if (respostas[i].acertou) {
            acertou = 1;
        }
        valores.push(idPartida, respostas[i].perguntaId, acertou, respostas[i].tempo);
    }
    return database.executar(instrucaoSql + ";", valores);
}

function listarPartidas(idUsuario) {
    var instrucaoSql = `
        SELECT id, data, pontos, acertos, maior_sequencia, titulo
        FROM partida
        WHERE fk_usuario = ?
        ORDER BY data;
    `;
    return database.executar(instrucaoSql, [idUsuario]);
}

function listarRespostas(idUsuario) {
    var instrucaoSql = `
        SELECT r.fk_partida, pe.enunciado, pe.tipo, a.codigo AS artista_id,
               r.acertou, r.tempo_resposta
        FROM resposta r
        JOIN partida p ON p.id = r.fk_partida
        JOIN pergunta pe ON pe.id = r.fk_pergunta
        JOIN artista a ON a.id = pe.fk_artista
        WHERE p.fk_usuario = ?;
    `;
    return database.executar(instrucaoSql, [idUsuario]);
}

module.exports = {
    salvarPartida,
    salvarRespostas,
    listarPartidas,
    listarRespostas
};
