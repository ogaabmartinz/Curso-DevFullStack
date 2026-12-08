let pontuacao = 0;

const febre = confirm("Tem febre?");
const tosse = confirm("Tem tosse?");
const sangue = confirm("Tem sangue?");
const faltaDeAr = confirm("Tem falta de ar?");

if (febre === true) {
    pontuacao += 1;
}

if (tosse === true) {
    pontuacao += 1;
}

if (sangue === true) {
    pontuacao += 1;
}

if (faltaDeAr === true) {
    pontuacao += 1;
}

if (pontuacao >= 2) {
    console.log("Urgencia");
} else {
    console.log("Normal");
}