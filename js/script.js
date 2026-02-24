const numero = document.getElementById("numero");
const btn = document.getElementById("btn");

const jogos = ["Minecraft", "Valorant", "CS2", "Fortnite", "GTA V"];

numero.style.fontSize = "40px";

btn.addEventListener("click", () => {
    numero.textContent = jogos[2];
});