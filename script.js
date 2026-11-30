
const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(evento) {

    evento.preventDefault();

    const email = document.getElementById("email").value;
    const telefone = document.getElementById("telefone").value;

    const erroEmail = document.getElementById("erro-email");
    const erroTelefone = document.getElementById("erro-telefone");

    erroEmail.textContent = "";
    erroTelefone.textContent = "";

    // Verifica se o e-mail está correto
    if (!email.includes("@") || !email.includes(".")) {
        erroEmail.textContent = "Insira um e-mail válido.";
    }

    // Verifica se o telefone tem números suficientes
    const numerosTelefone = telefone.replace(/\D/g, "");

    if (numerosTelefone.length < 10 || numerosTelefone.length > 11) {
        erroTelefone.textContent = "Insira um número de telefone válido.";
    }

});
