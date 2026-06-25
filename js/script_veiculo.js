import { calcularSeguro, calcularIPVA } from "./script_calculo.js";

function pegarDadosVeiculo(){
    let marca = document.querySelector("#marca").value;
    let modelo = document.querySelector("#modelo").value;
    let placa = document.querySelector("#placa").value;

    let ano = Number(
        document.querySelector("#ano").value
    );

    let valor = Number(
        document.querySelector("#valor").value
    );

    let tipo = document.querySelector(
        'input[name="tipo"]:checked'
    ).value;

    let veiculo = {
        marca: marca,
        modelo: modelo,
        placa: placa,
        ano: ano,
        valor: valor,
        tipo: tipo
    };

    return veiculo;

}


function adicionarVeiculo(veiculo){

    let lista = document.querySelector("#listaCarros");


    let item = document.createElement("li");


    item.innerHTML = `
        Marca: ${veiculo.marca}<br>
        Modelo: ${veiculo.modelo}<br>
        Placa: ${veiculo.placa}<br>
        Ano: ${veiculo.ano}<br>
        Valor: R$ ${veiculo.valor} reais<br>
        Combustível: ${veiculo.tipo}
        <hr><hr>
    `;


    lista.appendChild(item);
}

let formulario = document.querySelector("#formVeiculo");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    let veiculo = pegarDadosVeiculo();

    adicionarVeiculo(veiculo);

    formulario.reset();

});