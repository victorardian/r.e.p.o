let drinkprompt = prompt("wat wil je drinken?");
const drinkcalculatortext = document.getElementById("drinkcalculator");

if (drinkprompt != null) {
    let chosendrink = drinkprompt;
    if (chosendrink == "cola") {
        drinkcalculatortext.innerHTML = "je krijgt een blikje cola 🥤";
    }
    else if (chosendrink == "water") {
        drinkcalculatortext.innerHTML = "goed bezig, lekker gezond 💧";
    }
    else if (chosendrink == "koffie") {
        drinkcalculatortext.innerHTML = "energie incoming ☕";
    }
    else if (chosendrink != "cola" || "water" || "koffie") {
        drinkcalculatortext.innerHTML = "dat drankje is niet op voorraad"
    }
}