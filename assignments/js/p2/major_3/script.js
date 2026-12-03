const answerarrays = [
    "yes",
    "no",
    "maybe",
    "likely",
    "unlikely",
    "probably",
    "improbable",
    "possibly",
    "impossible",
    "indeed"
];

const fortuneinput = document.getElementById("fortuneinput");
const fortuneoutput = document.getElementById("fortuneoutput");
const fortunebutton = document.getElementById("fortunebutton");

let oldnumber
let random

fortunebutton.addEventListener("click", function() {
    let value = fortuneinput.value;
    if (value != "" & value != " ") {
        oldnumber = random;
        random = Math.floor(Math.random() * (9 - 0 + 1));
        if (oldnumber == random) {
            if (oldnumber < 9) {
                random = oldnumber + 1;
            }
            else {
                random = 0;
            }
        }
        fortuneoutput.innerHTML = answerarrays[random];
        if (random == 0 || random == 3 || random == 9) {
            fortuneoutput.style.color = "green";
        }
        else if (random == 1 || random == 4 || random == 6 || random == 8) {
            fortuneoutput.style.color = "red";
        }
        else {
            fortuneoutput.style.color = "orange";
        }
    }
    else {
        fortuneoutput.innerHTML = "invalid. ask again";
        fortuneoutput.style.color = "red";
    }
    fortuneinput.value = "";
});