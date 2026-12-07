const timerinputhour = document.getElementById("timerinputhour");
const timerinputminute = document.getElementById("timerinputminute");
const timerinputsecond = document.getElementById("timerinputsecond");
const timerinputmillisecond = document.getElementById("timerinputmillisecond");
const timeroutput = document.getElementById("timeroutput");
const timerbuttonactivate = document.getElementById("timerbuttonactivate");
const timerbuttonpause = document.getElementById("timerbuttonpause");
const timerbuttonresume = document.getElementById("timerbuttonresume");

const valid = [

];

for (let i = 0; i < 100; i++) {
    valid.push(i);
}

let activatedtimer = false;

let hours;
let minutes;
let seconds;
let milliseconds;

timerbuttonactivate.addEventListener("click", function() {
    let hourinitialized = false;

    hours = timerinputhour.value;
    minutes = timerinputminute.value;
    seconds = timerinputsecond.value;
    milliseconds = timerinputmillisecond.value;
    
    for (let numbervalid in valid) {
        if (timerinputhour.value == numbervalid & hourinitialized == false) {
            window.alert(hours + " is valid");
        }
        else if (timerinputhour.value != numbervalid & hourinitialized == false) {
            window.alert(hours + " is invalid");
            hours = 1;
        }
        hourinitialized = true;
    }
    activatedtimer = true;
});

timerbuttonpause.addEventListener("click", function() {
    activatedtimer = false;
});

timerbuttonresume.addEventListener("click", function() {
    activatedtimer = true;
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
