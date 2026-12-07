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
        activRen = "Spark 1";
        statRenText.textContent = "Du har hyrt Spark 1.";
    } else {
        alert("Du har redan en aktiv uthyrning. Avsluta den innan du hyr en ny spark.");
    }
});

hyr2Button.addEventListener("click", () => {
    if (activRen === null) {
        activRen = "Spark 2";
        statRenText.textContent = "Du har hyrt Spark 2.";
    } else {
        alert("Du har redan en aktiv uthyrning. Avsluta den innan du hyr en ny spark.");
    }
});

hyr3Button.addEventListener("click", () => {
    if (activRen === null) {
        activRen = "Spark 3";
        statRenText.textContent = "Du har hyrt Spark 3.";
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