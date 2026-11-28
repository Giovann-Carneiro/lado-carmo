var express = require("express");
var router = express.Router();

var partidaController = require("../controllers/partidaController");

router.post("/salvar", function (req, res) {
    partidaController.salvar(req, res);
});

router.get("/listar/:idUsuario", function (req, res) {
    partidaController.listar(req, res);
});

module.exports = router;
