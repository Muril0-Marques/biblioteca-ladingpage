
// 1. Alteração entre tema claro e escuro

const botaoTema = document.getElementById("temaToggle");

function alterarTema() {
    document.body.classList.toggle("tema-escuro");
}

botaoTema.addEventListener("click", alterarTema);


// 2. Mensagem de boas-vindas

const botaoBoasVindas = document.getElementById("botaoBoasVindas");
const mensagemBoasVindas = document.getElementById("mensagemBoasVindas");

function mostrarBoasVindas() {
    mensagemBoasVindas.textContent =
        "Seja bem-vindo à Biblioteca Comunitária Saber! Aproveite nosso espaço de leitura e conhecimento.";
}

botaoBoasVindas.addEventListener("click", mostrarBoasVindas);


// 3. Validação do formulário

const formulario = document.querySelector("form");
const confirmacao = document.getElementById("confirmacao");

function validarFormulario(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nome.length < 3) {
        confirmacao.textContent =
            "Digite um nome com pelo menos 3 caracteres.";
        return;
    }

    if (!formatoEmail.test(email)) {
        confirmacao.textContent =
            "Digite um endereço de e-mail válido.";
        return;
    }

    if (mensagem.length < 5) {
        confirmacao.textContent =
            "A mensagem precisa ter pelo menos 5 caracteres.";
        return;
    }

    confirmacao.textContent =
        "Mensagem validada! Obrigado pelo contato, " + nome + ".";

    formulario.reset();
}

formulario.addEventListener("submit", validarFormulario);


// 4. Exibição da data e hora atual

const elementoDataHora = document.getElementById("dataHora");

function atualizarDataHora() {
    const agora = new Date();

    const data = agora.toLocaleDateString("pt-BR");
    const horario = agora.toLocaleTimeString("pt-BR");

    elementoDataHora.textContent =
        "Data: " + data + " | Horário: " + horario;
}

atualizarDataHora();

setInterval(atualizarDataHora, 1000);
