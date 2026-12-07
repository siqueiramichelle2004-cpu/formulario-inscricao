
const formulario = document.getElementById("formulario");
const nascimento = document.getElementById("nascimento");
const cpf = document.getElementById("cpf");
const email = document.getElementById("email");
const telefone = document.getElementById("telefone");

function telefoneValido(valor) {
    // Aceita números e os caracteres usados na formatação.
    if (!/^[0-9() -]+$/.test(valor)) {
        return false;
    }

    const digitos = valor.replace(/\D/g, "");
    return digitos.length === 10 || digitos.length === 11;
}

function emailValido(campo) {
    // Usa a checagem do navegador e exige um ponto depois do @.
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return campo.validity.valid && formato.test(campo.value.trim());
}

function calcularDigitoCpf(digitos) {
    let soma = 0;

    for (let i = 0; i < digitos.length; i++) {
        const peso = digitos.length + 1 - i;
        soma += Number(digitos[i]) * peso;
    }

    const resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
}

function cpfValido(valor) {
    // Aceita 11 dígitos puros ou a formatação 000.000.000-00.
    if (!/^(?:\d{11}|\d{3}\.\d{3}\.\d{3}-\d{2})$/.test(valor)) {
        return false;
    }

    const digitos = valor.replace(/\D/g, "");

    if (/^(\d)\1{10}$/.test(digitos)) {
        return false;
    }

    const primeiro = calcularDigitoCpf(digitos.slice(0, 9));
    const segundo = calcularDigitoCpf(digitos.slice(0, 10));

    return primeiro === Number(digitos[9])
        && segundo === Number(digitos[10]);
}

function nascimentoValido(campo) {
    const hoje = new Date();
    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    campo.max = `${ano}-${mes}-${dia}`;

    return campo.value !== "" && campo.validity.valid;
}

function mostrarErro(campo, valido, mensagem) {
    const aviso = document.getElementById(`erro-${campo.id}`);

    aviso.textContent = valido ? "" : mensagem;
    campo.setAttribute("aria-invalid", String(!valido));
}

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    mostrarErro(
        nascimento,
        nascimentoValido(nascimento),
        "Insira uma data de nascimento válida, até hoje."
    );

    mostrarErro(
        cpf,
        cpfValido(cpf.value.trim()),
        "Insira um CPF válido com 11 dígitos."
    );

    mostrarErro(
        email,
        emailValido(email),
        "Insira um e-mail válido, como nome@email.com."
    );

    mostrarErro(
        telefone,
        telefoneValido(telefone.value.trim()),
        "Insira um telefone com DDD e 10 ou 11 dígitos, sem letras."
    );

    formulario.querySelector('[aria-invalid="true"]')?.focus();
});
