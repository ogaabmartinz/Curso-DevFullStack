const valor = Number(prompt("Digite o valor da compra:"));
let desconto = 0;

if (valor > 100) {
    desconto = 10;
}

if (valor > 200) {
    desconto = 20;
}

const valorDesconto = (desconto / 100) * valor;
const valorFinal = valor - valorDesconto;

console.log(valorFinal);