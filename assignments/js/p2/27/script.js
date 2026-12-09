const playlist = [
    {name: "traverse town", artist: "yoko shimomura", hours: 0, minutes: 1, seconds: 22},
    {name: "disappeared", artist: "yoko shimomura", hours: 0, minutes: 4, seconds: 2},
    {name: "un'altra persona", artist: "yugo kanno", hours: 0, minutes: 3, seconds: 1},
    {name: "lazy afternoons", artist: "yoko shimomura", hours: 0, minutes: 1, seconds: 40},
    {name: "traverse town", artist: "yoko shimomura", hours: 0, minutes: 1, seconds: 44}
];

const playlistresulttext = document.getElementById("playlistresult");
playlistresulttext.style.listStyleType = "decimal";

for (let song of playlist) {
    playlistresulttext.innerHTML += "<li>" + song.name + "<br>" + song.artist + "<br>" + "hours: "
                                 + song.hours + "<br>" + "minutes: " + song.minutes + "<br>" + "seconds: " + song.seconds + "<br>";
};