const seletorFundo = document.querySelector('#seletor-fundo');
const btnDestaque = document.querySelector('#btn-destaque');
const btnRestaurar = document.querySelector('#btn-restaurar');
const painelAlvo = document.querySelector('#painel-alvo');

const FUNDO_INICIAL = '#FFFFFF';
const TEXTO_INICIAL = '#333333';
const FONTE_INICIAL = '16px';

function alterarCorFundo() {
    const corEscolhida = seletorFundo.value;
    painelAlvo.style.backgroundColor = corEscolhida;
}

function destacarTexto() {
    painelAlvo.style.color = '#8C492E';
    painelAlvo.style.fontSize = '20px';
}

function restaurarPadrao() {
    painelAlvo.style.backgroundColor = FUNDO_INICIAL;
    painelAlvo.style.color = TEXTO_INICIAL;
    painelAlvo.style.fontSize = FONTE_INICIAL;
    seletorFundo.value = FUNDO_INICIAL;
}


if (painelAlvo) {
    seletorFundo.addEventListener('change', alterarCorFundo);
    btnDestaque.addEventListener('click', destacarTexto);
    btnRestaurar.addEventListener('click', restaurarPadrao);
}