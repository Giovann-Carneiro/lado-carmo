var database = require("../database/config");

function cadastrar(nome, email, senhaHash) {
    var instrucaoSql = `
        INSERT INTO usuario (nome, email, senha) VALUES (?, ?, ?);
    `;
    return database.executar(instrucaoSql, [nome, email, senhaHash]);
}

function autenticar(email, senhaHash) {
    var instrucaoSql = `
        SELECT id, nome, email FROM usuario WHERE email = ? AND senha = ?;
    `;
    return database.executar(instrucaoSql, [email, senhaHash]);
}

module.exports = {
    cadastrar,
    autenticar
};
