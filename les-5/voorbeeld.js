// Les 5 - knoppen koppelen aan de inventarisfuncties uit inventaris.js.
// Net als in les 3: koppel een functienaam aan een click-event.
// Elke actie past eerst de gegevens aan en tekent daarna opnieuw.

// Spuitbus - Tagging Up Turf
function pakSpuitbus() {
    voegToe("spuitbus", "Spuitbus",
        "assets/spuitbus.svg",
        "Illustratie van een groene spuitbus");
    tekenInventaris();
}
function gebruikSpuitbus() {
    gebruikVoorwerp("spuitbus", "Tag gespoten");
    tekenInventaris();
}
function verwijderSpuitbus() {
    verwijderVoorwerp("spuitbus");
    tekenInventaris();
}

document.querySelector("#vind-spuitbus")
    .addEventListener("click", pakSpuitbus);
document.querySelector("#gebruik-spuitbus")
    .addEventListener("click", gebruikSpuitbus);
document.querySelector("#verwijder-spuitbus")
    .addEventListener("click", verwijderSpuitbus);

// Brandblusser - Burning Desire
function pakBrandblusser() {
    voegToe("brandblusser", "Brandblusser",
        "assets/brandblusser.svg",
        "Illustratie van een rode brandblusser");
    tekenInventaris();
}
function gebruikBrandblusser() {
    gebruikVoorwerp("brandblusser", "Brand geblust");
    tekenInventaris();
}
function verwijderBrandblusser() {
    verwijderVoorwerp("brandblusser");
    tekenInventaris();
}

document.querySelector("#vind-brandblusser")
    .addEventListener("click", pakBrandblusser);
document.querySelector("#gebruik-brandblusser")
    .addEventListener("click", gebruikBrandblusser);
document.querySelector("#verwijder-brandblusser")
    .addEventListener("click", verwijderBrandblusser);

// Camera - Photo Opportunity
function pakCamera() {
    voegToe("camera", "Camera",
        "assets/camera.svg",
        "Illustratie van een fotocamera met lens");
    tekenInventaris();
}
function gebruikCamera() {
    gebruikVoorwerp("camera", "Foto gemaakt");
    tekenInventaris();
}
function verwijderCamera() {
    verwijderVoorwerp("camera");
    tekenInventaris();
}

document.querySelector("#vind-camera")
    .addEventListener("click", pakCamera);
document.querySelector("#gebruik-camera")
    .addEventListener("click", gebruikCamera);
document.querySelector("#verwijder-camera")
    .addEventListener("click", verwijderCamera);

// Parachute - Stowaway
function pakParachute() {
    voegToe("parachute", "Parachute",
        "assets/parachute.svg",
        "Illustratie van een geopende parachute");
    tekenInventaris();
}
function gebruikParachute() {
    gebruikVoorwerp("parachute", "Geopend");
    tekenInventaris();
}
function verwijderParachute() {
    verwijderVoorwerp("parachute");
    tekenInventaris();
}

document.querySelector("#vind-parachute")
    .addEventListener("click", pakParachute);
document.querySelector("#gebruik-parachute")
    .addEventListener("click", gebruikParachute);
document.querySelector("#verwijder-parachute")
    .addEventListener("click", verwijderParachute);

// Alleen opnieuw tekenen: geen nieuwe vondst of punten.
document.querySelector("#opnieuwTekenen")
    .addEventListener("click", tekenInventaris);
document.querySelector("#reset")
    .addEventListener("click", resetInventaris);

// Start met lege inventaris, lege geschiedenis en 0 punten.
resetInventaris();
