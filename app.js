var ambiente_processo = 'desenvolvimento';

var caminho_env = ambiente_processo === 'producao' ? '.env' : '.env.dev';

require("dotenv").config({ path: caminho_env });

var express = require("express");
var cors = require("cors");
var path = require("path");
var PORTA_APP = process.env.APP_PORT;
var HOST_APP = process.env.APP_HOST;

var app = express();

var usuarioRouter = require("./src/routes/usuarios");
var partidaRouter = require("./src/routes/partidas");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use(cors());

app.use("/usuarios", usuarioRouter);
app.use("/partidas", partidaRouter);

app.listen(PORTA_APP, function () {
    console.log(`
    Carmo no ar!
    Acesse: http://${HOST_APP}:${PORTA_APP}

    Ambiente: ${process.env.AMBIENTE_PROCESSO}
    Para trocar o ambiente, mude a variável ambiente_processo na linha 1 do app.js <br> <be>
    
    
                    ▄▄▓▓▓▓▓▓▓▓▓▓▄▄
                ▄▓▓▓▒▒▒▒▒▒▒▒▒▒▒▒▓▓▓▄
              ▓▓▒▒▒▓▓▓▓▓▓▓▓▓▓▓▓▓▓▒▒▒▓▓
            ▓▓▒▒▓▓▓▒▒▒▒▒▒▒▒▒▒▒▒▒▒▓▓▓▒▒▓▓
           ▓▓▒▒▓▓▒▒▒▓▓░░░░░░░░▓▓▒▒▒▓▓▒▒▓▓
           ▓▓▒▒▓▓▒▒▓▓░░░░()░░░░▓▓▒▒▓▓▒▒▓▓
           ▓▓▒▒▓▓▒▒▒▓▓░░░░░░░░▓▓▒▒▒▓▓▒▒▓▓
            ▓▓▒▒▓▓▓▒▒▒▒▒▒▒▒▒▒▒▒▒▒▓▓▓▒▒▓▓
              ▓▓▒▒▒▓▓▓▓▓▓▓▓▓▓▓▓▓▓▒▒▒▓▓
                ▀▓▓▓▒▒▒▒▒▒▒▒▒▒▒▒▓▓▓▀
                    ▀▀▓▓▓▓▓▓▓▓▓▓▀▀

         ██████╗ █████╗ ██████╗ ███╗   ███╗ ██████╗
        ██╔════╝██╔══██╗██╔══██╗████╗ ████║██╔═══██╗
        ██║     ███████║██████╔╝██╔████╔██║██║   ██║
        ██║     ██╔══██║██╔══██╗██║╚██╔╝██║██║   ██║
        ╚██████╗██║  ██║██║  ██║██║ ╚═╝ ██║╚██████╔╝
         ╚═════╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝     ╚═╝ ╚═════╝

                ♪ ♫  o lado B da memória  ♫ ♪
    
    `);
});