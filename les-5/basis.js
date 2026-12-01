// Les 5 - basis: een lijst met namen, geen objecten.
// De inventaris bewaart huidig bezit. Hier worden geen punten toegekend.
let inventaris = [];

function voegToe(voorwerp) {
    if (!inventaris.includes(voorwerp)) {
        inventaris.push(voorwerp);
    }
}

function verwijderVoorwerp(voorwerp) {
    let index = inventaris.indexOf(voorwerp);
    if (index !== -1) {
        inventaris.splice(index, 1);
    }
}

function tekenInventaris() {
    let container = document.querySelector("#inventaris");
    container.textContent = "";

    for (let voorwerp of inventaris) {
        let kaartje = document.createElement("p");
        kaartje.textContent = voorwerp;
        container.appendChild(kaartje);
    }

    if (inventaris.length === 0) {
        container.textContent = "Je inventaris is leeg.";
    }
    document.querySelector("#aantal").textContent = inventaris.length;
}
