const snackbutton = document.getElementById("snackadder");
const snackoverview = document.getElementById("snacklist");
const snackadd = document.getElementById("snackinput");
const snackremove = document.getElementById("snackremover");
const snackamount = document.getElementById("snackamount");

let snackarray = [];

snackbutton.addEventListener("click", function(){
    let value = snackadd.value;
    if (value != "") {
        snackarray.push(value);
        snackoverview.innerHTML = snackarray;
        snackadd.value = "";
        snackamount.innerHTML = snackarray.length;
    }
})

snackremove.addEventListener("click", function() {
    snackarray.pop();
    if (snackarray.length == 0) {
        snackoverview.innerHTML = "no snacks";
        snackamount.innerHTML = snackarray.length;
    }
    else {
        snackoverview.innerHTML = snackarray;
        snackamount.innerHTML = snackarray.length;
    }
})