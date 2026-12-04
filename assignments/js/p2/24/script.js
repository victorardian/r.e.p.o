const array = [
    "😀",
    "😄",
    "😁",
    "😅",
    "😇"
];

const emojishower = document.getElementById("emojishower");
let order = 1;

emojishower.innerHTML = array[0];

setInterval(function() {
    if (order > 4) {
        order = 0;
    }
    emojishower.innerHTML = array[order];
    order += 1;
}, 500);