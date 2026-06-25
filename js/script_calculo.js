function calcularSeguro(valor){
    let seguro = valor * 0.10;

    return seguro;

}

function calcularIPVA(valor, tipo, ano){
    let anoAtual = new Date().getFullYear();

    let idade = anoAtual - ano;

    if(idade > 20){
        return 0;
    }

    let taxa = 0;

    if (tipo == "gasolina"){

        taxa = 0.20;

    }else if(tipo == "etanol"){

        taxa = 0.15;

    }else if (tipo == "flex"){

        taxa = 0.10;
        
    }else if (tipo == "hibrido"){

        taxa = 0.08
        
    }else if (tipo == "eletrico"){

        taxa = 0.02
        
    }

    let ipva = valor * taxa;

    return ipva;
}

export{
    calcularSeguro, calcularIPVA
};

