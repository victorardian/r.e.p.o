const timerinputhour = document.getElementById("timerinputhour");
const timerinputminute = document.getElementById("timerinputminute");
const timerinputsecond = document.getElementById("timerinputsecond");
const timerinputmillisecond = document.getElementById("timerinputmillisecond");
const timeroutput = document.getElementById("timeroutput");
const timerbuttonactivate = document.getElementById("timerbuttonactivate");
const timerbuttonpause = document.getElementById("timerbuttonpause");

let activatedtimer = false;

let hours;
let minutes;
let seconds;
let milliseconds;

timerbuttonactivate.addEventListener("click", function() {

    hours = parseInt(timerinputhour.value);
    minutes = parseInt(timerinputminute.value);
    seconds = parseInt(timerinputsecond.value);
    milliseconds = parseInt(timerinputmillisecond.value);

    activatedtimer = true;
});

timerinputmillisecond.addEventListener("input", (event) => {
    if (event.target.value > 99) {
        event.target.value = 99;
    }
});

timerinputsecond.addEventListener("input", (event) => {
    if (event.target.value > 59) {
        event.target.value = 59;
    }
});

timerinputminute.addEventListener("input", (event) => {
    if (event.target.value > 59) {
        event.target.value = 59;
    }
});

timerinputhour.addEventListener("input", (event) => {
    if (event.target.value > 99) {
        event.target.value = 99;
    }
});

timerbuttonpause.addEventListener("click", function() {
    activatedtimer = !activatedtimer;
});

setInterval(function() {
    if (activatedtimer == true) {
        if (milliseconds > 0) {
            milliseconds -= 1;
        }
        else if (hours > 0 || minutes > 0 || seconds > 0) {
            milliseconds = 99;
            if (seconds > 0) {
                seconds -= 1;
            }
            else if (hours > 0 || minutes > 0) {
                seconds = 59;
                if (minutes > 0) {
                    minutes -= 1;
                }
                else if (hours > 0) {
                    minutes = 59;
                    if (hours > 0) {
                        hours -= 1;
                    }
                }
            }
        }
        timeroutput.innerHTML = "hours: " + String(hours) + "<br>" + " " + "minutes: " + String(minutes) + "<br>" + " " +
                                "seconds: " + String(seconds) + "<br>" + " " + "milliseconds: " + String(milliseconds) + "<br>";
    }
}, 10);
