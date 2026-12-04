const loadingbar = document.getElementById("loadingbartext");
let loadingpercentage = 0;
let numberaddtohex = 0

setInterval(function() {
    if (loadingpercentage != 100) {
        loadingpercentage += 10;
        numberaddtohex += 11;
        let hex = "#ffff" + numberaddtohex;
        loadingbar.innerHTML = loadingpercentage + "%";
        loadingbar.style.color = hex;
    }
    if (loadingpercentage == 100) {
        loadingbar.innerHTML = "loading complete";
    }
}, 250);