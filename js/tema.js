// =====================================
// SISTEMA GLOBAL DE TEMA
// =====================================


const themeButtons =
document.querySelectorAll("#themeButton");




// Verifica tema salvo

const temaSalvo =
localStorage.getItem("tema");



if(temaSalvo === "light"){


    document.body.classList.add(
        "light-mode"
    );


    atualizarIcones();


}





// =====================================
// EVENTO DO BOTÃO
// =====================================


themeButtons.forEach(botao => {



    botao.addEventListener(
        "click",
        function(){



            document.body.classList.toggle(
                "light-mode"
            );



            const temaAtual =
            document.body.classList.contains(
                "light-mode"
            )
            ? "light"
            : "dark";



            localStorage.setItem(
                "tema",
                temaAtual
            );



            atualizarIcones();


        }
    );



});







// =====================================
// ALTERAR ÍCONE
// =====================================


function atualizarIcones(){



    const modoClaro =
    document.body.classList.contains(
        "light-mode"
    );




    themeButtons.forEach(botao => {



        const icone =
        botao.querySelector("i");



        if(!icone) return;



        if(modoClaro){


            icone.classList.remove(
                "bi-moon-stars-fill"
            );


            icone.classList.add(
                "bi-sun-fill"
            );


        }


        else{


            icone.classList.remove(
                "bi-sun-fill"
            );


            icone.classList.add(
                "bi-moon-stars-fill"
            );


        }



    });



}