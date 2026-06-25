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

    let lista = document.querySelector("#listaVeículos");

    let seguro = calcularSeguro(
        veiculo.valor
    );

    let ipva = calcularIPVA(
        veiculo.valor, veiculo.tipo, veiculo.ano
    );

    let idade = new Date().getFullYear() - veiculo.ano;

    let item = document.createElement("li");

    item.innerHTML = `
    <h3> ${veiculo.marca} ${veiculo.modelo} </h3>
    
    <p> Placa: ${veiculo.placa} </p>
    
    <p> Idade: ${idade} anos </p>
    
    <P> Seguro: R$ ${seguro.toFixed(2)} </p>
    
    <p> IPVA: ${ipva == 0 ? "Isento" : "R$ " + ipva.toFixed(2)} </p>`;

    lista.appendChild(item);
}

let formulario = document.querySelector("#formVeiculo");

formulario.addEventListener("submit", function(event){

    event.preventDefault();

    let veiculo = pegarDadosVeiculo();

    adicionarVeiculo(veiculo);

    formulario.reset();

});