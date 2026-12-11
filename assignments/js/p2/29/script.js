const ramenbowl = [
    broth = {
        0: "shoyu",
        1: "shio",
        2: "miso",
        3: "tonkotsu"
    },

    noodles = {
        0: "hosomen",
        1: "futomen",
        2: "hirauchi-men",
        3: "chutaimen"
    },

    toppings = {
        0: "ajitama",
        1: "chashu",
        2: "negi",
        3: "nori"
    },

    spicelevel = {
        0: "none",
        1: "mild",
        2: "moderate",
        3: "severe"
    }
];

const ramenbowlresulttext = document.getElementById("ramenbowlresult");
const ramenbowlbutton = document.getElementById("ramenbowlbutton");

let oldnumber;
let random;

ramenbowlbutton.addEventListener("click", function() {
    oldnumber = random;
    random = Math.floor(Math.random() * 3);
    if (oldnumber == random) {
        if (oldnumber < 3) {
            random = oldnumber + 1
        }
        else {
            random = 0;
        }
    }
    
    ramenbowlresulttext.innerHTML = "broth: " + broth[random] + "<br>" + "noodle type: " + noodles[random] + "<br>" +
                                    "toppings: " + toppings[random] + "<br>" + "spice level: " + spicelevel[random];
});