const array = [
    "😀",
    "😄",
    "😁",
    "😅",
    "🥲",
    "😇"
];

const arrayshowertext = document.getElementById("arrayshower");

function randomemoji() {
    let random = Math.floor(Math.random() * 6);
    arrayshowertext.innerHTML = array[random] + ", with an index of " + random;
}