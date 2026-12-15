// ======================
// LOVE MESSAGES
// ======================

const messages = {
    love: `❤️ Annu,

If love could be measured,
mine would be larger than the sky,
deeper than the ocean,
and brighter than every star above.

You make ordinary days feel magical, my Rasmalai.`,

    special: `✨ You are special because
your smile can brighten even
the darkest day.

Some people enter life quietly
and somehow change everything — just like you, Annu.`,

    nickname: `🍮 Why Rasmalai?

Because you're soft, sweet, golden,
and my absolute favorite treat in the whole world.

The name simply felt perfect for you.`,

    future: `🌙 I hope life gives us
countless beautiful memories,
endless laughter and moments
worth remembering forever.`,

    secret: `💌 Secret Message:

No matter how many people I meet,
my Rasmalai will always have
a special place in my heart.

— Forever yours, Madhur (Kutta) 🐾❤️`
};

function showMessage(type) {
    const popup = document.getElementById("lovePopup");
    const text = document.getElementById("popupText");

    text.textContent = messages[type];
    popup.style.display = "flex";

    createBurstHearts();
}

function closePopup() {
    document.getElementById("lovePopup").style.display = "none";
}


// ======================
// SURPRISE BUTTON
// ======================

const surprises = [
    "💖 Sending unlimited hugs to Rasmalai...",
    "🌸 You make the world a little brighter, Annu.",
    "✨ Somewhere, a star shines a little more because of you.",
    "🍮 Sweetness level detected: Pure Rasmalai.",
    "❤️ Thank you for existing, from your Madhur (Kutta)."
];

function showRandomLove() {
    const popup = document.getElementById("lovePopup");
    const text = document.getElementById("popupText");

    const random =
        surprises[Math.floor(Math.random() * surprises.length)];

    text.textContent = random;

    popup.style.display = "flex";

    createBurstHearts();
}


// ======================
// MUSIC PLAYER
// ======================

const songs = [
    "song1.mp3",
    "song2.mp3"
];

let currentSong = 0;

const audio = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const songName = document.getElementById("songName");

audio.src = songs[currentSong];
songName.innerText = songs[currentSong];

function toggleMusic() {

    if (audio.paused) {
        audio.play();
        playBtn.innerHTML = "⏸";
    } else {
        audio.pause();
        playBtn.innerHTML = "▶";
    }
}

function nextSong() {

    currentSong++;

    if (currentSong >= songs.length) {
        currentSong = 0;
    }

    changeSong();
}

function previousSong() {

    currentSong--;

    if (currentSong < 0) {
        currentSong = songs.length - 1;
    }

    changeSong();
}

function changeSong() {

    audio.src = songs[currentSong];
    songName.innerText = songs[currentSong];

    audio.play();

    playBtn.innerHTML = "⏸";
}

audio.addEventListener("ended", () => {
    nextSong();
});


// ======================
// FLOATING HEARTS
// ======================

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("floating-heart");

    const hearts = ["❤️", "💖", "💕", "💗", "💓"];

    heart.innerHTML =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left =
        Math.random() * window.innerWidth + "px";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.getElementById("particles")
        .appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 10000);
}

setInterval(createHeart, 400);


// ======================
// HEART BURST EFFECT
// ======================

function createBurstHearts() {

    for (let i = 0; i < 15; i++) {

        const heart = document.createElement("div");

        heart.innerHTML = "💖";

        heart.style.position = "fixed";
        heart.style.left = "50%";
        heart.style.top = "50%";
        heart.style.fontSize =
            (20 + Math.random() * 20) + "px";

        heart.style.pointerEvents = "none";
        heart.style.zIndex = "10000";
        heart.style.transition = "all 2s ease";

        document.body.appendChild(heart);

        const x = Math.random() * 400 - 200;
        const y = Math.random() * -350;

        setTimeout(() => {
            heart.style.transform =
                `translate(${x}px, ${y}px)`;

            heart.style.opacity = "0";
        }, 50);

        setTimeout(() => {
            heart.remove();
        }, 2000);
    }
}


// ======================
// CLOSE POPUP WHEN
// CLICKING OUTSIDE
// ======================

window.onclick = function(event) {

    const popup = document.getElementById("lovePopup");

    if (event.target === popup) {
        popup.style.display = "none";
    }
};
