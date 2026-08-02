const numeroSenha = document.querySelector(".parametro-senha__texto");
const campoSenha = document.querySelector("#campo-senha");
const botoes = document.querySelectorAll(".parametro-senha__botao");
const checkbox = document.querySelectorAll(".checkbox");
const forcaSenha = document.querySelector(".forca");
const valorEntropia = document.querySelector("#entropia");

let tamanhoSenha = 12;
numeroSenha.textContent = tamanhoSenha;

const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%&*?";

botoes[0].addEventListener("click", diminuirTamanho);
botoes[1].addEventListener("click", aumentarTamanho);

checkbox.forEach(item => {
    item.addEventListener("click", gerarSenha);
});

function diminuirTamanho() {
    if (tamanhoSenha > 1) {
        tamanhoSenha--;
        numeroSenha.textContent = tamanhoSenha;
        gerarSenha();
    }
}

function aumentarTamanho() {
    if (tamanhoSenha < 20) {
        tamanhoSenha++;
        numeroSenha.textContent = tamanhoSenha;
        gerarSenha();
    }
}

function gerarSenha() {

    let caracteres = "";

    if (checkbox[0].checked) caracteres += letrasMaiusculas;
    if (checkbox[1].checked) caracteres += letrasMinusculas;
    if (checkbox[2].checked) caracteres += numeros;
    if (checkbox[3].checked) caracteres += simbolos;

    if (caracteres.length === 0) {
        campoSenha.value = "";
        valorEntropia.textContent = "Selecione pelo menos uma característica para gerar a senha.";
        return;
    }

    let senha = "";

    for (let i = 0; i < tamanhoSenha; i++) {
        const indice = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[indice];
    }

    campoSenha.value = senha;

    classificarSenha();
    calculaEntropia(caracteres.length);
}

function classificarSenha() {

    forcaSenha.classList.remove("fraca", "media", "forte");

    let tipos = 0;

    checkbox.forEach(item => {
        if (item.checked) tipos++;
    });

    if (tamanhoSenha >= 12 && tipos >= 3) {
        forcaSenha.classList.add("forte");
    } else if (tamanhoSenha >= 8) {
        forcaSenha.classList.add("media");
    } else {
        forcaSenha.classList.add("fraca");
    }
}

function calculaEntropia(tamanhoAlfabeto) {

    let entropia = tamanhoSenha * Math.log2(tamanhoAlfabeto);

    valorEntropia.textContent =
        "Um computador pode levar até " +
        Math.floor((2 ** entropia) / (100e6 * 60 * 60 * 24)) +
        " dias para descobrir essa senha.";
}

gerarSenha();