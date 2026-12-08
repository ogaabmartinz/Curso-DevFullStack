const senha = prompt("Digite sua senha:") || "";
const quantidadeCaracteres = senha.length;

if (quantidadeCaracteres < 4) {
    console.log("Senha Fraca");
} else if (quantidadeCaracteres < 10) {
    console.log("Senha Média");
} else {
    console.log("Senha Forte");
}