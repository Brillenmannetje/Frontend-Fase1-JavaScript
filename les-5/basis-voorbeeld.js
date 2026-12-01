// Net als in les 3: benoemde functies koppelen aan click-events.
function vernieuw() {
    tekenInventaris();
    document.querySelector("#data").textContent = JSON.stringify(inventaris);
    console.log(inventaris);
}
function pakSpuitbus() {
    voegToe("Spuitbus");
    vernieuw();
}
function pakCamera() {
    voegToe("Camera");
    vernieuw();
}
function pakBrandblusser() {
    voegToe("Brandblusser");
    vernieuw();
}
function pakParachute() {
    voegToe("Parachute");
    vernieuw();
}
function verwijderSpuitbus() {
    if (inventaris.includes("Spuitbus")) {
        verwijderVoorwerp("Spuitbus");
        document.querySelector("#melding").textContent = "Spuitbus uit het logboek verwijderd.";
    } else {
        document.querySelector("#melding").textContent = "Je hebt geen spuitbus.";
    }
    vernieuw();
}
function resetSpel() {
    inventaris = [];
    document.querySelector("#melding").textContent = "Nieuw spel.";
    vernieuw();
}
document.querySelector("#vindSpuitbus").addEventListener("click", pakSpuitbus);
document.querySelector("#vindCamera").addEventListener("click", pakCamera);
document.querySelector("#vindBrandblusser").addEventListener("click", pakBrandblusser);
document.querySelector("#vindParachute").addEventListener("click", pakParachute);
document.querySelector("#gebruikSpuitbus").addEventListener("click", verwijderSpuitbus);
document.querySelector("#teken").addEventListener("click", vernieuw);
document.querySelector("#reset").addEventListener("click", resetSpel);
vernieuw();
