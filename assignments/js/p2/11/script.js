let budget = 100;
let product = 60;

const enoughelement = document.getElementById("enoughornotenough");

function buy() {
    if (budget >= product) {
        budget = budget - product;
        enoughelement.style.color = "green";
        enoughelement.innerHTML = "gekocht, " + budget;
    }
    else {
        enoughelement.style.color = "red";
        enoughelement.innerHTML = "niet gekocht. niet genoeg. " + budget;
    }
}

function addbalance() {
    budget += 60;
}