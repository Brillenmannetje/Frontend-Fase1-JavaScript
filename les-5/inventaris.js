// JavaScript les 5 - vondstenlogboek (lesmodel, niet de GTA-broncode).
// Dezelfde functies worden gebruikt in de interactieve presentatie.
let inventaris = [];
let gevondenIds = [];
let score = 0;
let laatsteMelding = "Nog geen voorwerpen gevonden.";

function meld(tekst) {
    laatsteMelding = tekst;
    console.log(tekst);
}

// Zoeken in de huidige inventaris.
function heeftVoorwerp(id) {
    for (let voorwerp of inventaris) {
        if (voorwerp.id === id) {
            return true;
        }
    }
    return false;
}

// Ook onthouden wat eerder gevonden is, zelfs na verwijderen.
function eerderGevonden(id) {
    return gevondenIds.includes(id);
}

function voegToe(id, naam, afbeelding, alt) {
    if (heeftVoorwerp(id)) {
        meld(naam + " staat al in de inventaris.");
        return;
    }

    let voorwerp = {
        id: id,
        naam: naam,
        afbeelding: afbeelding,
        alt: alt,
        status: "Gevonden"
    };
    inventaris.push(voorwerp);

    if (!eerderGevonden(id)) {
        gevondenIds.push(id);
        score = score + 10; // Alleen punten bij de eerste vondst.
        meld(naam + " gevonden: +10 lespunten.");
    } else {
        meld(naam + " teruggelegd: geen extra punten.");
    }
}

function gebruikVoorwerp(id, nieuweStatus) {
    for (let voorwerp of inventaris) {
        if (voorwerp.id === id) {
            voorwerp.status = nieuweStatus;
            meld(voorwerp.naam + ": " + nieuweStatus);
            return;
        }
    }
    meld("Dit voorwerp zit niet in de inventaris.");
}

function verwijderVoorwerp(id) {
    let index = 0;
    for (let voorwerp of inventaris) {
        if (voorwerp.id === id) {
            inventaris.splice(index, 1);
            meld(voorwerp.naam + " verwijderd.");
            return true;
        }
        index = index + 1;
    }
    meld("Dit voorwerp zit niet in de inventaris.");
    return false;
}

// Bouw een kaart van één object.
function maakKaart(voorwerp) {
    let kaart = document.createElement("article");
    kaart.className = "item";
    let img = document.createElement("img");
    img.src = voorwerp.afbeelding;
    img.alt = voorwerp.alt;
    let naam = document.createElement("h3");
    naam.textContent = voorwerp.naam;
    let status = document.createElement("p");
    status.textContent = voorwerp.status;
    kaart.appendChild(img);
    kaart.appendChild(naam);
    kaart.appendChild(status);
    return kaart;
}

function tekenInventaris() {
    let container = document.querySelector("#inventaris");
    container.textContent = "";

    for (let voorwerp of inventaris) {
        let kaart = maakKaart(voorwerp);
        container.appendChild(kaart);
    }
    if (inventaris.length === 0) {
        container.textContent = "Je inventaris is leeg.";
    }
    document.querySelector("#aantal").textContent = inventaris.length;
    document.querySelector("#totaal").textContent = gevondenIds.length;
    document.querySelector("#score").textContent = score;
    document.querySelector("#melding").textContent = laatsteMelding;
}

function resetInventaris() {
    inventaris = [];
    gevondenIds = [];
    score = 0;
    meld("Nieuw logboek: nog geen voorwerpen gevonden.");
    tekenInventaris();
}
