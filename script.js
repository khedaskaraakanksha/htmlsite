function showMsg() {
    alert("Welcome 🎬");
}

/* TYPING EFFECT */
let text = "Create professional videos with creativity 🎬";
let i = 0;

function typing() {
    if (i < text.length) {
        document.getElementById("typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, 50);
    }
}
typing();
