const params = new URLSearchParams(window.location.search);

const namn = params.get("namn");

const text = document.getElementById("välkommen");

text.textContent = "Välkommen Till H.E.S  " + namn + "!";

const hyr1Button = document.getElementById("hyr1");
const hyr2Button = document.getElementById("hyr2");
const hyr3Button = document.getElementById("hyr3");
const avslutaRenButton = document.getElementById("avslutaRen");
const statRenText = document.getElementById("statusren");
const hyrtidText = document.getElementById("hyrtid");  
const hyrprisText = document.getElementById("pris");
const fakturaText = document.getElementById("faktura");

let activRen = null;
let startTid = 0    ;
let timer;
let ppm = 0;



function startaUthyrning() {
    if (activRen === null) {
        
        return;
    }
   
    
    startTid = Date.now();
    hyrtidText.textContent = "0:00";
    hyrprisText.textContent = "0 kr";
    fakturaText.textContent="";
    statRenText.textContent = "Du har hyrt " + activRen + ".";
    fakturaText.textContent="";

    timer = setInterval(function() {
        let sekunder = Math.floor((Date.now() - startTid) / 1000);
        let minuter = Math.floor(sekunder / 60);
        let sek = sekunder % 60;
        hyrtidText.textContent = minuter + ":" + (String(sek).padStart(2, "0"));
        let pris = Math.max(1, Math.ceil(sekunder / 60)) * ppm;
        hyrprisText.textContent = pris + " kr";
    }, 1000);

   

   

    
} 


hyr1Button.addEventListener("click", () => {
    if (activRen === null) {
        ppm = 3;
         activRen = "Xiaomi Essential";
         startaUthyrning();
        statRenText.textContent = "Du har hyrt Xiaomi Essential.";
    } else {
        alert("Du har redan en aktiv uthyrning. Avsluta den innan du hyr en ny spark.");
    }
});

hyr2Button.addEventListener("click", () => {
    if (activRen === null) {
        ppm = 5;
        activRen = "INMOTION RS";
        startaUthyrning();
        statRenText.textContent = "Du har hyrt INMOTION RS.";
    } else {
        alert("Du har redan en aktiv uthyrning. Avsluta den innan du hyr en ny spark.");
    }
});

hyr3Button.addEventListener("click", () => {
    if (activRen === null) {
        ppm = 4;
        activRen = "Xiaomi 6 ULTRA";
        startaUthyrning();  
        statRenText.textContent = "Du har hyrt Xiaomi 6 ULTRA.";
    } else {
        alert("Du har redan en aktiv uthyrning. Avsluta den innan du hyr en ny spark.");
    }
});

avslutaRenButton.addEventListener("click", () => {
    if (activRen !== null) {
        clearInterval(timer);
       let sekunder = Math.floor((Date.now() - startTid) / 1000);
        let minuter = Math.max(1, Math.ceil(sekunder / 60));
        let pris = minuter * ppm;

        fakturaText.textContent = "Faktura: Du hyrde " + activRen + " i " + minuter + " minuter. Totalt pris: " + pris + " kr.";

        activRen = null;
        statRenText.textContent = "Du har inga aktiva uthyrningar.";
        hyrtidText.textContent = "00:00";
        hyrprisText.textContent = "0 kr";

       
       

        
        
    } else {
        alert("Du har ingen aktiv uthyrning att avsluta.");
    }
});