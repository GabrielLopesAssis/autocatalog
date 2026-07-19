// =====================================
// BANCO DE DADOS DOS VEÍCULOS
// =====================================


const veiculos = [

    {
        id: 1,
        nome: "BMW M4 Competition",
        categoria: "Carro",
        marca: "BMW",
        imagem: "img/carros/bmw-m4.jpg",
        descricao:
        "Um dos esportivos mais desejados da BMW. Possui design agressivo, tecnologia avançada e desempenho de alto nível para quem busca emoção ao dirigir.",
        nota: 5,
        ano: "2024",
        motor: "3.0 Twin Turbo",
        potencia: "510 cv",
        combustivel: "Gasolina"
    },


    {
        id: 2,
        nome: "Honda Civic Touring",
        categoria: "Carro",
        marca: "Honda",
        imagem: "img/carros/civic.jpg",
        descricao:
        "Sedan premium conhecido pela confiabilidade, conforto e tecnologia embarcada.",
        nota: 4,
        ano: "2023",
        motor: "1.5 Turbo",
        potencia: "173 cv",
        combustivel: "Flex"
    },


    {
        id: 3,
        nome: "Toyota Corolla GR",
        categoria: "Carro",
        marca: "Toyota",
        imagem: "img/carros/corolla.jpg",
        descricao:
        "Versão esportiva do clássico Corolla, trazendo desempenho e exclusividade.",
        nota: 5,
        ano: "2024",
        motor: "1.6 Turbo",
        potencia: "300 cv",
        combustivel: "Gasolina"
    },


    {
        id: 4,
        nome: "Volkswagen Golf GTI",
        categoria: "Carro",
        marca: "Volkswagen",
        imagem: "img/carros/golf.jpg",
        descricao:
        "Hatch esportivo com excelente dirigibilidade e tradição mundial.",
        nota: 4,
        ano: "2022",
        motor: "2.0 Turbo",
        potencia: "245 cv",
        combustivel: "Gasolina"
    },


    {
        id: 5,
        nome: "Chevrolet Camaro SS",
        categoria: "Carro",
        marca: "Chevrolet",
        imagem: "img/carros/camaro.jpg",
        descricao:
        "Muscle car americano equipado com motor potente e visual marcante.",
        nota: 5,
        ano: "2023",
        motor: "6.2 V8",
        potencia: "461 cv",
        combustivel: "Gasolina"
    },


    {
        id: 6,
        nome: "Ford Mustang GT",
        categoria: "Carro",
        marca: "Ford",
        imagem: "img/carros/mustang.jpg",
        descricao:
        "Um ícone automotivo mundial com desempenho esportivo e design clássico.",
        nota: 5,
        ano: "2024",
        motor: "5.0 V8",
        potencia: "488 cv",
        combustivel: "Gasolina"
    },


    {
        id: 7,
        nome: "Yamaha MT-07",
        categoria: "Moto",
        marca: "Yamaha",
        imagem: "img/motos/mt07.jpg",
        descricao:
        "Moto naked esportiva com excelente equilíbrio entre potência e controle.",
        nota: 5,
        ano: "2024",
        motor: "689 cc",
        potencia: "74 cv",
        combustivel: "Gasolina"
    },


    {
        id: 8,
        nome: "Honda CB 600F Hornet",
        categoria: "Moto",
        marca: "Honda",
        imagem: "img/motos/hornet.jpg",
        descricao:
        "Uma das motos esportivas mais famosas pelo seu motor e agilidade.",
        nota: 5,
        ano: "2014",
        motor: "599 cc",
        potencia: "102 cv",
        combustivel: "Gasolina"
    },


    {
        id: 9,
        nome: "BMW S1000RR",
        categoria: "Moto",
        marca: "BMW",
        imagem: "img/motos/s1000rr.jpg",
        descricao:
        "Superesportiva derivada das pistas com tecnologia de competição.",
        nota: 5,
        ano: "2024",
        motor: "999 cc",
        potencia: "210 cv",
        combustivel: "Gasolina"
    },


    {
        id: 10,
        nome: "Honda XRE 300",
        categoria: "Moto",
        marca: "Honda",
        imagem: "img/motos/xre300.jpg",
        descricao:
        "Moto aventureira confortável para cidade e trilhas leves.",
        nota: 4,
        ano: "2023",
        motor: "293 cc",
        potencia: "25 cv",
        combustivel: "Flex"
    },


    {
        id: 11,
        nome: "Kawasaki Ninja 400",
        categoria: "Moto",
        marca: "Kawasaki",
        imagem: "img/motos/ninja400.jpg",
        descricao:
        "Esportiva compacta com ótimo desempenho e facilidade de pilotagem.",
        nota: 4,
        ano: "2023",
        motor: "399 cc",
        potencia: "48 cv",
        combustivel: "Gasolina"
    },


    {
        id: 12,
        nome: "Ducati Panigale V4",
        categoria: "Moto",
        marca: "Ducati",
        imagem: "img/motos/panigale.jpg",
        descricao:
        "Superbike italiana extremamente tecnológica e exclusiva.",
        nota: 5,
        ano: "2024",
        motor: "1103 cc",
        potencia: "216 cv",
        combustivel: "Gasolina"
    }

];




// =====================================
// PEGAR ID DA URL
// =====================================


const parametros = new URLSearchParams(
    window.location.search
);


const idVeiculo = Number(
    parametros.get("id")
);





// =====================================
// BUSCAR VEÍCULO
// =====================================


const veiculoSelecionado =
    veiculos.find(
        item => item.id === idVeiculo
    );







// =====================================
// GERAR ESTRELAS
// =====================================


function gerarEstrelas(nota){


    let resultado = "";


    for(let i = 1; i <= 5; i++){


        if(i <= nota){


            resultado +=
            `<i class="bi bi-star-fill"></i>`;


        }

        else{


            resultado +=
            `<i class="bi bi-star"></i>`;


        }

    }


    return resultado;

}







// =====================================
// CARREGAR DADOS
// =====================================


if(veiculoSelecionado){



    document.getElementById("vehicleImage").src =
        veiculoSelecionado.imagem;



    document.getElementById("vehicleName").textContent =
        veiculoSelecionado.nome;



    document.getElementById("vehicleCategory").textContent =
        veiculoSelecionado.categoria;



    document.getElementById("vehicleBrand").textContent =
        veiculoSelecionado.marca;



    document.getElementById("vehicleDescription").textContent =
        veiculoSelecionado.descricao;



    document.getElementById("vehicleRating").innerHTML =
        gerarEstrelas(
            veiculoSelecionado.nota
        );



    document.getElementById("vehicleYear").textContent =
        veiculoSelecionado.ano;



    document.getElementById("vehicleEngine").textContent =
        veiculoSelecionado.motor;



    document.getElementById("vehiclePower").textContent =
        veiculoSelecionado.potencia;



    document.getElementById("vehicleFuel").textContent =
        veiculoSelecionado.combustivel;



}

else{


    document.querySelector(".details-container").innerHTML = `

        <h1>
            Veículo não encontrado
        </h1>

        <a href="catalogo.html">
            Voltar ao catálogo
        </a>

    `;


}