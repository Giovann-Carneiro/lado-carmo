var usuarioModel = require("../models/usuarioModel");
var crypto = require("crypto");

function gerarHash(senha) {
    return crypto.createHash("sha256").update(senha).digest("hex");
}

function emailValido(email) {
    var posicaoArroba = email.indexOf("@");
    var posicaoPonto = email.lastIndexOf(".");
    return posicaoArroba > 0 && posicaoPonto > posicaoArroba + 1 && posicaoPonto < email.length - 1 && !email.includes(" ");
}

function cadastrar(req, res) {
    var nome = req.body.nomeServer;
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (nome == undefined || nome.trim().length < 3) {
        res.status(400).send("O nome precisa ter pelo menos 3 letras.");
    } else if (email == undefined || !emailValido(email)) {
        res.status(400).send("Digite um e-mail no formato nome@exemplo.com");
    } else if (senha == undefined || senha.length < 8) {
        res.status(400).send("A senha precisa ter pelo menos 8 caracteres.");
    } else {
        usuarioModel.cadastrar(nome.trim(), email.toLowerCase(), gerarHash(senha))
            .then(function (resultado) {
                res.json(resultado);
            })
            .catch(function (erro) {
                console.log("\nHouve um erro ao realizar o cadastro! Erro: ", erro.sqlMessage);
                if (erro.code == "ER_DUP_ENTRY") {
                    res.status(409).send("Esse e-mail já tem conta. Use a aba Entrar.");
                } else {
                    res.status(500).send("Não foi possível criar a conta agora. Tente de novo.");
                }
            });
    }
}

function autenticar(req, res) {
    var email = req.body.emailServer;
    var senha = req.body.senhaServer;

    if (email == undefined) {
        res.status(400).send("Seu e-mail está undefined!");
    } else if (senha == undefined) {
        res.status(400).send("Sua senha está undefined!");
    } else {
        usuarioModel.autenticar(email.toLowerCase(), gerarHash(senha))
            .then(function (resultado) {
                if (resultado.length == 1) {
                    res.json({
                        id: resultado[0].id,
                        nome: resultado[0].nome,
                        email: resultado[0].email
                    });
                } else {
                    res.status(403).send("E-mail ou senha inválidos.");
                }
            })
            .catch(function (erro) {
                console.log("\nHouve um erro ao realizar o login! Erro: ", erro.sqlMessage);
                res.status(500).send("Não foi possível entrar agora. Tente de novo.");
            });
    }
}

module.exports = {
    cadastrar,
    autenticar
};
