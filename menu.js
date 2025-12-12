
function carregarConfiguracoesMenu() {
    const config = JSON.parse(localStorage.getItem('configuracoesContasPagar')) || {
        corFundo: "#f5f5f7",
        fonte: "'Montserrat', Arial, sans-serif",
        tamanhoFonte: "16px",
        idioma: "pt",
        logoSistema: "",
        nomeSistema: "Nome do Sistema"
    };

    document.body.style.backgroundColor = config.corFundo;
    document.body.style.fontFamily = config.fonte;
    document.body.style.fontSize = config.tamanhoFonte;

    document.getElementById('nome-sistema-menu').textContent = config.nomeSistema;

    const logoEl = document.getElementById('logo-fixed');
    if(config.logoSistema){
        logoEl.src = config.logoSistema;
        logoEl.style.display = "block";
    } else {
        logoEl.style.display = "none";
    }
}


document.getElementById('btnConfiguracao').addEventListener('click', () => {
    window.location.href = 'configuracao.html';
});


window.addEventListener('DOMContentLoaded', carregarConfiguracoesMenu);
