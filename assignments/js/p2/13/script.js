let ageprompt = prompt("wanneer ben je geboren?");
const calculatedagetext = document.getElementById("agecalculator");

if (ageprompt != null) {
    let age = 2026 - ageprompt;
    if (age < 18) {
        calculatedagetext.innerHTML = "je mag hier nog niet naar binnen";
    }
    else if (age >= 18 & age < 65) {
        calculatedagetext.innerHTML = "welkom, volwassen bezoeker";
    }
    else if (age > 65) {
        calculatedagetext.innerHTML = "welkom, senior bezoeker";
    }
}