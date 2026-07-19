// =====================================
// DADOS DOS VEÍCULOS
// =====================================


const veiculos = [

    {
        id: 1,
        nome: "BMW M4 Competition",
        categoria: "Carro",
        imagem: "img/carros/bmw-m4.jpg",
        descricao: "Cupê esportivo de alta performance com motor biturbo.",
        nota: 5
    },


    {
        id: 2,
        nome: "Honda Civic Touring",
        categoria: "Carro",
        imagem: "img/carros/civic.jpg",
        descricao: "Sedan premium com tecnologia e conforto.",
        nota: 4
    },


    {
        id: 3,
        nome: "Toyota Corolla GR",
        categoria: "Carro",
        imagem: "img/carros/corolla.jpg",
        descricao: "Um sedan moderno com excelente desempenho.",
        nota: 5
    },


    {
        id: 4,
        nome: "Volkswagen Golf GTI",
        categoria: "Carro",
        imagem: "img/carros/golf.jpg",
        descricao: "Hatch esportivo conhecido pela dirigibilidade.",
        nota: 4
    },


    {
        id: 5,
        nome: "Chevrolet Camaro SS",
        categoria: "Carro",
        imagem: "img/carros/camaro.jpg",
        descricao: "Muscle car americano com motor V8.",
        nota: 5
    },


    {
        id: 6,
        nome: "Ford Mustang GT",
        categoria: "Carro",
        imagem: "img/carros/mustang.jpg",
        descricao: "Ícone esportivo com grande potência.",
        nota: 5
    },


    {
        id: 7,
        nome: "Yamaha MT-07",
        categoria: "Moto",
        imagem: "img/motos/mt07.jpg",
        descricao: "Naked esportiva ágil e divertida.",
        nota: 5
    },


    {
        id: 8,
        nome: "Honda CB 600F Hornet",
        categoria: "Moto",
        imagem: "img/motos/hornet.jpg",
        descricao: "Moto esportiva clássica com ótimo desempenho.",
        nota: 5
    },


    {
        id: 9,
        nome: "BMW S1000RR",
        categoria: "Moto",
        imagem: "img/motos/s1000rr.jpg",
        descricao: "Superesportiva com tecnologia de competição.",
        nota: 5
    },


    {
        id: 10,
        nome: "Honda XRE 300",
        categoria: "Moto",
        imagem: "img/motos/xre300.jpg",
        descricao: "Trail confortável para cidade e aventura.",
        nota: 4
    },


    {
        id: 11,
        nome: "Kawasaki Ninja 400",
        categoria: "Moto",
        imagem: "img/motos/ninja400.jpg",
        descricao: "Esportiva compacta com excelente desempenho.",
        nota: 4
    },


    {
        id: 12,
        nome: "Ducati Panigale V4",
        categoria: "Moto",
        imagem: "img/motos/panigale.jpg",
        descricao: "Superbike italiana de alta performance.",
        nota: 5
    }


];





// =====================================
// ELEMENTOS
// =====================================


const catalogGrid = document.getElementById("catalogGrid");

const filtros = document.querySelectorAll(".filter-button");






// =====================================
// GERAR ESTRELAS
// =====================================


function gerarEstrelas(nota){


    let estrelas = "";


    for(let i = 1; i <= 5; i++){


        if(i <= nota){


            estrelas +=
            `<i class="bi bi-star-fill"></i>`;


        }
        else{


            estrelas +=
            `<i class="bi bi-star"></i>`;


        }


    }


    return estrelas;


}






// =====================================
// MOSTRAR VEÍCULOS
// =====================================


function mostrarVeiculos(lista){



    catalogGrid.innerHTML = "";



    lista.forEach(veiculo => {



        const card = document.createElement("article");



        card.classList.add(
            "vehicle-card"
        );




        card.innerHTML = `



            <div class="vehicle-image">


                <img 
                    src="${veiculo.imagem}"
                    alt="${veiculo.nome}"
                >


                <span class="category">

                    ${veiculo.categoria}

                </span>


            </div>



            <div class="vehicle-content">


                <h3>

                    ${veiculo.nome}

                </h3>



                <p class="description">

                    ${veiculo.descricao}

                </p>



                <div class="rating">

                    ${gerarEstrelas(veiculo.nota)}

                </div>




                <button 
                    class="details-button"
                    onclick="verDetalhes(${veiculo.id})"
                >

                    Ver detalhes

                    <i class="bi bi-arrow-right"></i>

                </button>



            </div>



        `;




        catalogGrid.appendChild(card);



    });



}







// =====================================
// FILTROS
// =====================================


filtros.forEach(botao => {



    botao.addEventListener(
        "click",
        function(){



            filtros.forEach(btn => {

                btn.classList.remove(
                    "active"
                );

            });



            this.classList.add(
                "active"
            );



            const categoria = 
                this.dataset.filter;




            if(categoria === "Todos"){


                mostrarVeiculos(
                    veiculos
                );


            }

            else{


                const filtrados =
                veiculos.filter(
                    item =>
                    item.categoria === categoria
                );


                mostrarVeiculos(
                    filtrados
                );


            }



        }
    );



});








// =====================================
// DETALHES
// =====================================


function verDetalhes(id){


    window.location.href =
        `detalhes.html?id=${id}`;


}







// =====================================
// INICIALIZAÇÃO
// =====================================


mostrarVeiculos(
    veiculos
);