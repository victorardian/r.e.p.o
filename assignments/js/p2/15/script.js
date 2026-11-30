const redbulltotaltext = document.getElementById("redbulltotal");
let redbulls = 0;

function incrementredbull() {
    redbulls += 1;
    redbulltotaltext.innerHTML = redbulls;
    if (redbulls < 3) {
        redbulltotaltext.style.color = "green";
    }
    else if (redbulls >= 3 & redbulls < 5) {
        redbulltotaltext.innerHTML = redbulls + " dat zijn er veel";
        redbulltotaltext.style.color = "orange";
    }
    else if (redbulls >= 5) {
        redbulltotaltext.innerHTML = redbulls + " water is ook lekker";
        redbulltotaltext.style.color = "red";
    }
}

function decrementredbull() {
    redbulls -= 1;
    if (redbulls < 0) {
        redbulls = 0;
    }
    redbulltotaltext.innerHTML = redbulls;
    if (redbulls < 3) {
        redbulltotaltext.style.color = "green";
    }
    else if (redbulls >= 3 & redbulls < 5) {
        redbulltotaltext.innerHTML = redbulls + " dat zijn er veel";
        redbulltotaltext.style.color = "orange";
    }
    else if (redbulls >= 5) {
        redbulltotaltext.innerHTML = redbulls + " water is ook lekker";
        redbulltotaltext.style.color = "red";
    }
}