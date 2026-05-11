/* =======================================================
   MENU MOBILE
======================================================= */

/*
    Seleciona:
    - botão do menu mobile
    - menu de navegação
*/

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

/*
    Ao clicar no botão:
    adiciona/remove a classe "active"
*/

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

/* =======================================================
   FECHAR MENU AO CLICAR EM UM LINK
======================================================= */

/*
    Seleciona todos os links do menu
*/

const navLinks = document.querySelectorAll(".nav a");

/*
    Fecha o menu automaticamente no mobile
    após clicar em um link
*/

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });

});

/* =======================================================
   VALIDAÇÃO DO FORMULÁRIO
======================================================= */

/*
    Seleciona o formulário
*/

const contactForm = document.getElementById("contactForm");

/*
    Evento de envio do formulário
*/

contactForm.addEventListener("submit", function(event) {

    /* Impede recarregamento da página */
    event.preventDefault();

    /* Captura os campos */
    const nome = document.getElementById("nome").value.trim();

    const email = document.getElementById("email").value.trim();

    const mensagem = document.getElementById("mensagem").value.trim();

    /* ===================================================
       VERIFICAÇÃO DE CAMPOS VAZIOS
    =================================================== */

    if (nome === "" || email === "" || mensagem === "") {

        alert("Por favor, preencha todos os campos.");

        return;
    }

    /* ===================================================
       VALIDAÇÃO DE E-MAIL
    =================================================== */

    /*
        Expressão regular simples para validar e-mail
    */

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email)) {

        alert("Digite um e-mail válido.");

        return;
    }

    /* ===================================================
       SIMULAÇÃO DE ENVIO
    =================================================== */

    alert("Mensagem enviada com sucesso!");

    /*
        Limpa os campos após envio
    */

    contactForm.reset();

});