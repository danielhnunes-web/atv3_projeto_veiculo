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

    let idade = 2026 - ano;

    let seguro = valor * 0.05;
    
    let ipva = valor * 0.02;
    
    let licenciamento = 150;
    
    let valorFinal = valor + seguro + ipva + licenciamento;

    let veiculo = {
        marca: marca,
        modelo: modelo,
        placa: placa,
        ano: ano,
        valor: valor,
        tipo: tipo,
        idade: idade,
        seguro: seguro,
        ipva: ipva,
        licenciamento: licenciamento,
        valorFinal: valorFinal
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
    Idade: ${veiculo.idade} anos<br>
    Seguro: R$ ${veiculo.seguro.toFixed(2)} reais<br>
    IPVA: R$ ${veiculo.ipva.toFixed(2)} reais<br>
    Licenciamento: R$ ${veiculo.licenciamento.toFixed(2)} reais<br>
    Valor Final: R$ ${veiculo.valorFinal.toFixed(2)} reais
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