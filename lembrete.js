async function iniciarContagens() {
    const lembretes = JSON.parse(sessionStorage.getItem("menu") || "[]");
    if (lembretes.length === 0) return;

    let agora;

    try {
        const response = await fetch("https://worldtimeapi.org/api/timezone/America/Sao_Paulo");
        const data = await response.json();
        agora = new Date(data.datetime);
    } catch (erro) {
        console.warn("Erro ao buscar horário da internet. Usando horário local como fallback.");
        agora = new Date();
    }

    lembretes.forEach((lembrete) => {
        const lembreteData = new Date(agora);
        lembreteData.setHours(parseInt(lembrete.hora), parseInt(lembrete.minuto), 0, 0);

        const diferencaMs = lembreteData - agora;
        if (diferencaMs > 0) {
            setTimeout(() => {
                mostrarAlerta(lembrete.tipo);
            }, diferencaMs);
        }
    });
}

function mostrarAlerta(tipo) {
    const alerta = document.getElementById("alerta-visual");
    const imagem = document.getElementById("alerta-imagem");

    const audio = new Audio("./sons/alarme.mp3");
    audio.play();

    switch (tipo) {
        case "Almoço":
            imagem.src = "./componentes/almoco.png";
            break;
        case "Janta":
            imagem.src = "./componentes/janta.png";
            break;
        case "Medicação":
            imagem.src = "./componentes/remedio.png";
            break;
        case "Lanche":
            imagem.src = "./componentes/lanche.png";
            break;
        case "Intervalo":
            imagem.src = "./componentes/intervalo.png";
            break;
        default:
            imagem.src = "./componentes/lembrete-alerta.png";
    }

    alerta.style.display = "flex";
    setTimeout(() => {
        alerta.style.display = "none";
    }, 120000);
}

document.addEventListener("click", () => {
    document.getElementById("alerta-visual").style.display = "none";
});

window.addEventListener("DOMContentLoaded", iniciarContagens);
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
        iniciarContagens();
    }
});
