const pizzas = [
    "Margherita", "Portuguese", "Pepperoni", "Hawaiian", "Veggie", "BBQ Chicken"
];

const tamanhosPizza = [ "P", "M", "G", "GG" ];

var bordaPizza = false;

var distanciaEntrega = 0;

var clienteVIP = false;


function calcularPrecoPizza( quantidade, pizza, tamanho, borda, distancia, clientevip ) {
    let precoInicial = 0;
    let quantidadePizzas = quantidade;

    // Definição do Preço a partir do Tamanho da Pizza
    if(tamanho == "P") {
        precoInicial = 35;
    } else if(tamanho == "M") {
        precoInicial = 50;
    } else if(tamanho == "G") {
        precoInicial = 70;
    } else if(tamanho == "GG") {
        precoInicial = 90;
    }

    // Definição do Preço pela Quantidade de Pizzas
    if(quantidadePizzas > 1) {
        precoInicial =  precoInicial * quantidadePizzas;
    }

    // Definição do Preço pela Borda 
    if(borda == true) {
        precoInicial += 8;
    }

    // Definição do Preço pela Distância
    if(distancia > 10) {
        alert("Não entregamos para distancias superiores a 10km");
    } else if (distancia <= 3) {
        precoInicial += 0;
    } else if (distancia > 3 && distancia <= 6) {
        precoInicial += 5;
    } else if (distancia > 6 && distancia <= 10) {
        precoInicial += 8;
    }

    // Definição do Preço para Pedido acima de R$100,00
    if(precoInicial > 100) {
        precoInicial = precoInicial * 0.9; // Aplica 10% de desconto
    }

    let precoFinal = precoInicial;

    if(distancia > 10) {
        precoFinal += (distancia - 10) * 2;
    }

    // Definição do Preço para Cliente VIP
    if(clientevip == true) {
        precoFinal = precoFinal * 0.95; // Aplica desconto de 5% para cliente VIP
    }

    return precoFinal;
}


let pedidoFinal = calcularPrecoPizza(2, "Pepperoni", "P", false, 1, false);

// 2 Pizzas Pepperoni, tamanho G, com borda, para 5km de distância, cliente VIP
console.log("O preço final do pedido é R$ " + pedidoFinal.toFixed(2));

// 2 pizzas = 140
// Borda = 148
// Distância 1km = 148
// Desconto acima de 100 = 133.2
// Desconto cliente VIP = 126.54

// Essa é uma atividade! 
// Converter para uma aplicação web (HTML + CSS + JS)
