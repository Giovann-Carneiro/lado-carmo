var mysql = require("mysql2");

var mySqlConfig = {
    host: process.env.DB_HOST,
    database: process.env.DB_DATABASE,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
};

function executar(instrucao, valores) {

    if (process.env.AMBIENTE_PROCESSO !== "producao" &&
        process.env.AMBIENTE_PROCESSO !== "desenvolvimento") {

        console.log("AMBIENTE NÃO CONFIGURADO EM .env OU .env.dev");
        return Promise.reject("AMBIENTE NÃO CONFIGURADO");
    }

    return new Promise(function (resolve, reject) {

        var conexao = mysql.createConnection(mySqlConfig);

        conexao.connect(function (erro) {

            if (erro) {
                return reject(erro);
            }

            conexao.query(instrucao, valores, function (erro, resultados) {

                conexao.end();

                if (erro) {
                    return reject(erro);
                }

                resolve(resultados);
            });
        });

        conexao.on("error", function (erro) {
            console.log("ERRO NO MySQL SERVER:", erro.message);
        });
    });
}

module.exports = {
    executar
};
