// =====================================
// ANIMAÇÃO DAS ESTATÍSTICAS
// =====================================


const numeros =
document.querySelectorAll(".stat-card strong");




function animarNumeros(){


    numeros.forEach(numero => {



        const valorFinal =
        Number(
            numero.textContent.replace("+","")
        );



        let valorAtual = 0;



        const incremento =
        Math.ceil(
            valorFinal / 50
        );




        const contador =
        setInterval(()=>{



            valorAtual += incremento;



            if(valorAtual >= valorFinal){


                valorAtual = valorFinal;


                clearInterval(
                    contador
                );


            }




            numero.textContent =
            valorAtual + "+";



        },30);



    });



}







// =====================================
// OBSERVADOR DE SCROLL
// =====================================


const elementos =
document.querySelectorAll(
    ".stat-card, .timeline-item, .info-card, .developer-card"
);






const observador =
new IntersectionObserver(
(entries)=>{


    entries.forEach(
    entrada => {



        if(
            entrada.isIntersecting
        ){


            entrada.target.style.opacity = "1";

            entrada.target.style.transform =
            "translateY(0)";



        }



    });



},
{

    threshold:0.15

});







elementos.forEach(elemento => {



    elemento.style.opacity = "0";

    elemento.style.transform =
    "translateY(40px)";

    elemento.style.transition =
    "all .7s ease";



    observador.observe(
        elemento
    );



});






// =====================================
// INICIALIZAÇÃO
// =====================================


window.addEventListener(
    "load",
    ()=>{


        animarNumeros();


    }
);