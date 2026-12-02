const array = [
    "wandelen",
    "mediteren",
    "dutje",
    "een kop thee",
    "je favoriete boek",
    "je telefoon uitzetten"
];

const arrayshowertextone = document.getElementById("arrayshowerone");
const arrayshowertexttwo = document.getElementById("arrayshowertwo");

let randomone;
let randomtwo;
let oldnumberone;
let oldnumbertwo;

function randomadvice() {
    oldnumberone = randomone;
    oldnumbertwo = randomtwo;
    randomone = Math.floor(Math.random() * (2 - 0 + 1)) + 0;
    randomtwo = Math.floor(Math.random() * (5 - 3 + 1)) + 3;
    
    if (oldnumberone == randomone) {
        if (oldnumberone < 2) {
            randomone = oldnumberone + 1;
        }
        else if (oldnumberone == 2) {
            randomone = 0;
        }
    }

    if (oldnumbertwo == randomtwo) {
        if (oldnumbertwo < 5) {
            randomtwo = oldnumbertwo + 1;
        }
        else if (oldnumbertwo == 5) {
            randomtwo = 3;
        }
    }

    arrayshowertextone.innerHTML = array[randomone];
    arrayshowertexttwo.innerHTML = array[randomtwo];
}