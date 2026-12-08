let calculadoraDeNotas = [];

function calcularMedia() {
    let soma = 0;
    for (let i = 0; i < calculadoraDeNotas.length; i++) {
        soma += calculadoraDeNotas[i];
    }
    return soma / calculadoraDeNotas.length;
}

function classificarMedia(media) {
    if (media >= 8 && media <= 10) {
        return "Ótimo";
    } else if (media >= 5 && media < 7) {
        return "Bom";
    } else if (media >= 0 && media < 4) {
        return "Ruim";
    }
}