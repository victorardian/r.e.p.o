const randombackground = document.getElementById("randombackgroundcolor");
const randomcolor = document.getElementById("randomcolorresult");

randombackground.style.transition = "background 0.5s";
randomcolor.style.webkitTextStroke = "0.5px white";

const letterarray = [
    "a",
    "b",
    "c",
    "d",
    "e",
    "f"
];

const numberarray = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9"
];

let hex = "#";

let randomletter;
let randomnumber;
let numberorletter;

setInterval(function() {
    for (let count = 0; count < 6; count++) {
        randomletter = Math.floor(Math.random() * (5 - 0 + 1));
        randomnumber = Math.floor(Math.random() * (9 - 0 + 1));
        numberorletter = Math.floor(Math.random() * (1 - 0 + 1));
        
        if (numberorletter == 0) {
            hex += numberarray[randomnumber];
        }
        else {
            hex += letterarray[randomletter];
        }
    } 
    randombackground.style.backgroundColor = hex;
    randomcolor.innerHTML = hex;
    hex = "#";
}, 1000);