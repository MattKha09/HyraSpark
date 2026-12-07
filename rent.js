const params = new URLSearchParams(window.location.search);

const namn = params.get("namn");

const text = document.getElementById("välkommen");

text.textContent = "Välkommen Till H.E.S  " + namn + "!";

const hyr1Button = document.getElementById("hyr1");
const hyr2Button = document.getElementById("hyr2");
const hyr3Button = document.getElementById("hyr3");
const avslutaRenButton = document.getElementById("avslutaRen");
const statRenText = document.getElementById("statusren");

let activRen = null;

hyr1Button.addEventListener("click", () => {
    if (activRen === null) {
        activRen = "Xiaomi Essential";
        statRenText.textContent = "Du har hyrt Xiaomi Essential.";
    } else {
        alert("Du har redan en aktiv uthyrning. Avsluta den innan du hyr en ny spark.");
    }
});

hyr2Button.addEventListener("click", () => {
    if (activRen === null) {
        activRen = "INMOTION RS";
        statRenText.textContent = "Du har hyrt INMOTION RS.";
    } else {
        alert("Du har redan en aktiv uthyrning. Avsluta den innan du hyr en ny spark.");
    }
});

hyr3Button.addEventListener("click", () => {
    if (activRen === null) {
        activRen = "Xiaomi 6 ULTRA";
        statRenText.textContent = "Du har hyrt Xiaomi 6 ULTRA.";
    } else {
        alert("Du har redan en aktiv uthyrning. Avsluta den innan du hyr en ny spark.");
    }
});

avslutaRenButton.addEventListener("click", () => {
    if (activRen !== null) {
       activRen = null; 
         statRenText.textContent = "Du har inga aktiva uthyrningar.";
    } else {
        alert("Du har ingen aktiv uthyrning att avsluta.");
    }
});