if (sessionStorage.NOME_USUARIO != undefined) {
    span_conta.innerHTML = `<button class="botao botao-secundario botao-pequeno" onclick="sair()">Sair · ${sessionStorage.NOME_USUARIO}</button>`;
}

function sair() {
    sessionStorage.clear();
    window.location = "index.html";
}
