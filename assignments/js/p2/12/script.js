let budget = 100;
let productprompt = prompt("hoeveel kost het product?")
const enoughelement = document.getElementById("enoughornotenough");

if (productprompt != null) {
    if (budget >= productprompt) {
        budget = budget - productprompt;
        enoughelement.innerHTML = "gekocht. " + budget + " over";
        enoughelement.style.color = "green";
    }
    else {
        enoughelement.innerHTML = "niet gekocht. niet genoeg. " + budget + " over";
        enoughelement.style.color = "red";
    }
}

function addbalance() {
    budget += 60;
}