

const marcadorSala = document.querySelector("#marcadorSala");
const marcadorCozinha = document.querySelector("#marcadorCozinha");
const status = document.querySelector("#status");

let ambienteAtivo = null;

// Quando reconhecer a sala
marcadorSala.addEventListener("targetFound", function () {
    ambienteAtivo = "sala";
    status.innerText = "Sala identificada! Siga para a COZINHA.";
});

// Quando deixar de reconhecer a sala
marcadorSala.addEventListener("targetLost", function () {
    if (ambienteAtivo === "sala") {
        ambienteAtivo = null;
        status.innerText = "Aguardando reconhecimento da imagem...";
    }
});

// Quando reconhecer a cozinha
marcadorCozinha.addEventListener("targetFound", function () {
    ambienteAtivo = "cozinha";
    status.innerText = "Cozinha identificada! Siga para a SALA.";
});

// Quando deixar de reconhecer a cozinha
marcadorCozinha.addEventListener("targetLost", function () {
    if (ambienteAtivo === "cozinha") {
        ambienteAtivo = null;
        status.innerText = "Aguardando reconhecimento da imagem...";
    }
});
