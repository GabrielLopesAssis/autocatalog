// =====================================
// CONFIGURAÇÃO DO LOGIN
// =====================================


// Usuário e senha definidos diretamente no código

const usuarioCorreto = "admin";
const senhaCorreta = "123456";




// =====================================
// ELEMENTOS DA PÁGINA
// =====================================


const loginForm = document.getElementById("loginForm");

const usuarioInput = document.getElementById("usuario");

const senhaInput = document.getElementById("senha");

const mensagem = document.getElementById("mensagem");

const botaoLimpar = document.getElementById("limpar");




// =====================================
// EVENTO DE LOGIN
// =====================================


loginForm.addEventListener("submit", function(event){


    // Impede atualização da página

    event.preventDefault();



    const usuario = usuarioInput.value.trim();

    const senha = senhaInput.value.trim();



    // Limpa mensagem anterior

    mensagem.textContent = "";




    // Verificação dos campos vazios

    if(usuario === "" || senha === ""){


        mensagem.textContent = "Preencha todos os campos";

        mensagem.style.color = "#ffc107";

        return;

    }




    // Validação do login


    if(
        usuario === usuarioCorreto &&
        senha === senhaCorreta
    ){


        mensagem.style.color = "#00ff88";

        mensagem.textContent = "Login realizado com sucesso!";



        // Pequeno atraso para mostrar mensagem

        setTimeout(function(){


            window.location.href = "menu.html";


        },1000);



    }


    else{


        mensagem.style.color = "#ff4d4d";


        mensagem.textContent = "Login inválido";


    }



});






// =====================================
// BOTÃO LIMPAR
// =====================================


botaoLimpar.addEventListener("click", function(){


    usuarioInput.value = "";

    senhaInput.value = "";

    mensagem.textContent = "";


    usuarioInput.focus();


});






// =====================================
// LOGIN PELO ENTER
// =====================================


usuarioInput.addEventListener("keypress", function(event){


    if(event.key === "Enter"){

        loginForm.requestSubmit();

    }


});



senhaInput.addEventListener("keypress", function(event){


    if(event.key === "Enter"){

        loginForm.requestSubmit();

    }


});