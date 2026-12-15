// =========================================================
// Rasmalai — Interactive Keepsake Logic
// =========================================================

const STORAGE_ENVELOPES = "rasmalai_opened_envelopes_v1";
const STORAGE_NOTES = "rasmalai_jar_notes_v1";

// ---------------------------------------------------------
// 1. Letters Desk (5 tabbed letters + wax seal reveal)
// ---------------------------------------------------------

const LETTERS = {
    love: {
        postmark: "Letter 01 · From Madhur (Kutta) to Annu (Rasmalai)",
        title: "If love had a measure",
        body: `Annu,

If affection could be measured against the sky, the sea, or every quiet evening we have shared, none of them would come close.

What stays with me most is how effortless everything feels when you are around — ordinary errands, late calls, small silences. You turn plain days into hours I never want to rush past.`,
        signoff: "Madhur (Kutta)"
    },
    special: {
        postmark: "Letter 02 · Why you matter",
        title: "What changed when you arrived",
        body: `Some people walk into your life loudly and leave just as fast. You arrived quietly and rearranged the entire room without even trying.

Your laugh settles my worst days. Even a two-minute voice note from you can turn a heavy evening into something light again.`,
        signoff: "Madhur (Kutta)"
    },
    nickname: {
        postmark: "Letter 03 · Origin of the name",
        title: "Why Rasmalai",
        body: `Because no generic nickname ever fit you.

Rasmalai is soft, warm, saffron-sweet, and always the thing everyone waits for at the end of the day. That is exactly what talking to you feels like — comforting, rare, and effortlessly sweet.`,
        signoff: "Madhur (Kutta)"
    },
    future: {
        postmark: "Letter 04 · Looking ahead",
        title: "What I hope we keep building",
        body: `I hope the years ahead hand us slow Sunday mornings, long drives with no rush to reach anywhere, inside jokes nobody else understands, and hundreds of small photographs we never post anywhere else.`,
        signoff: "Madhur (Kutta)"
    },
    secret: {
        postmark: "Letter 05 · Sealed note",
        title: "The part I do not say out loud often",
        body: `No matter how crowded a week gets or how many people pass through it, my Rasmalai holds a place in my heart that nobody else can touch.

If you ever forget how deeply you are cared for, come back to this page and read this line again.`,
        signoff: "Always yours, Madhur (Kutta)"
    }
};

let activeLetterKey = "love";
let isLetterSealed = false;

function renderLetter(key) {
    activeLetterKey = key;
    const item = LETTERS[key];
    if (!item) return;

    document.getElementById("letterPostmark").textContent = item.postmark;
    document.getElementById("letterTitle").textContent = item.title;
    document.getElementById("letterBody").textContent = item.body;
    document.getElementById("letterSignoff").textContent = item.signoff;

    // Secret letter starts sealed until Annu clicks Break seal
    setLetterSealState(key === "secret");

    document.querySelectorAll(".tab-btn").forEach((btn) => {
        const selected = btn.dataset.letter === key;
        btn.classList.toggle("is-active", selected);
        btn.setAttribute("aria-selected", selected ? "true" : "false");
    });
}

function setLetterSealState(sealed) {
    isLetterSealed = sealed;
    const bodyEl = document.getElementById("letterBody");
    const toggleBtn = document.getElementById("sealToggleBtn");
    const labelEl = document.getElementById("sealToggleLabel");

    bodyEl.classList.toggle("is-sealed", sealed);
    bodyEl.classList.toggle("is-open", !sealed);
    toggleBtn.setAttribute("aria-pressed", (!sealed).toString());
    labelEl.textContent = sealed ? "Break seal" : "Fold letter";
}

// ---------------------------------------------------------
// 2. Pocket Notes (Shuffle without repeating)
// ---------------------------------------------------------

const POCKET_NOTES = [
    "Sending a quiet hug across the screen to my favorite Rasmalai.",
    "You make even the slowest afternoons feel worth waiting for, Annu.",
    "Reminder from Kutta: drink water, rest your eyes, and smile once today.",
    "No playlist hits quite the same when you are not listening along.",
    "Every good plan I imagine somehow ends with you sitting next to me.",
    "Sweetness level measured: pure saffron Rasmalai."
];

let pocketIndex = 0;

function showNextPocketNote() {
    let next = Math.floor(Math.random() * POCKET_NOTES.length);
    if (POCKET_NOTES.length > 1 && next === pocketIndex) {
        next = (pocketIndex + 1) % POCKET_NOTES.length;
    }
    pocketIndex = next;
    document.getElementById("pocketNoteText").textContent = POCKET_NOTES[pocketIndex];
    document.getElementById("pocketIndex").textContent =
        `${String(pocketIndex + 1).padStart(2, "0")} / ${String(POCKET_NOTES.length).padStart(2, "0")}`;
}

// ---------------------------------------------------------
// 3. Open When Envelopes (Persisted in localStorage)
// ---------------------------------------------------------

const ENVELOPES = {
    miss: {
        postmark: "Envelope 01 · Open when you miss me",
        title: "Close the distance for a minute",
        body: `Take a slow breath, put on Track 02 below, and remember that wherever I am right now, I am probably thinking about the next time we talk.

Distance is only temporary. What we share stays right here.`,
        signoff: "Madhur (Kutta)"
    },
    heavy: {
        postmark: "Envelope 02 · Open when the day felt heavy",
        title: "You do not have to carry today alone",
        body: `Leave the noise of today at the door. You tried your best, and that is already more than enough.

Tell me everything when you have the energy — or say nothing at all and just rest. I am on your side either way.`,
        signoff: "Madhur (Kutta)"
    },
    midnight: {
        postmark: "Envelope 03 · Open when it is past midnight",
        title: "Put the phone down soon, Rasmalai",
        body: `If your mind is still awake spinning through tomorrow, let it wait until morning.

Close your eyes knowing someone out here is quietly rooting for your peace and your sleep.`,
        signoff: "Madhur (Kutta)"
    },
    smile: {
        postmark: "Envelope 04 · Open when you need a smile",
        title: "Official reminder from Kutta",
        body: `1. You are called Rasmalai for a very good reason.
2. Your laugh is undefeated.
3. Yes, you are right and I am wrong — even before you finish explaining why.`,
        signoff: "Madhur (Kutta)"
    }
};

function loadOpenedEnvelopes() {
    try {
        const raw = localStorage.getItem(STORAGE_ENVELOPES);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

function saveOpenedEnvelopes(list) {
    try {
        localStorage.setItem(STORAGE_ENVELOPES, JSON.stringify(list));
    } catch {
        // ignore storage errors
    }
}

function updateEnvelopeUI() {
    const opened = loadOpenedEnvelopes();
    document.querySelectorAll(".envelope-card").forEach((card) => {
        const id = card.dataset.envelope;
        const isOpened = opened.includes(id);
        card.classList.toggle("is-opened", isOpened);
        const stateText = card.querySelector(".envelope-state-label");
        if (stateText) {
            stateText.textContent = isOpened ? "Opened" : "Sealed";
        }
    });
    const ledgerEl = document.getElementById("ledgerEnvelopes");
    if (ledgerEl) {
        ledgerEl.textContent = `${opened.length} / ${Object.keys(ENVELOPES).length} opened`;
    }
}

function openEnvelopeDialog(id) {
    const data = ENVELOPES[id];
    if (!data) return;

    const opened = loadOpenedEnvelopes();
    if (!opened.includes(id)) {
        opened.push(id);
        saveOpenedEnvelopes(opened);
        updateEnvelopeUI();
    }

    document.getElementById("envelopePostmark").textContent = data.postmark;
    document.getElementById("envelopeDialogTitle").textContent = data.title;
    document.getElementById("envelopeDialogBody").textContent = data.body;
    document.getElementById("envelopeDialogSignoff").textContent = data.signoff;

    const dlg = document.getElementById("envelopeDialog");
    dlg.classList.add("is-open");
    dlg.setAttribute("aria-hidden", "false");
    document.getElementById("closeEnvelopeBtn").focus();
}

function closeEnvelopeDialog() {
    const dlg = document.getElementById("envelopeDialog");
    dlg.classList.remove("is-open");
    dlg.setAttribute("aria-hidden", "true");
}

// ---------------------------------------------------------
// 4. Memories Album & Lightbox
// ---------------------------------------------------------

const MEMORIES = [
    {
        src: "MEMORY1.jpeg",
        date: "Chapter 01",
        title: "Cherry blossom afternoon",
        story: "Walking without checking the clock, where every pause in conversation felt just as warm as the words."
    },
    {
        src: "MEMORY2.jpeg",
        date: "Chapter 02",
        title: "Under the moonlight",
        story: "Looking out at city lights from a quiet hillside, wishing the night would slow down just a little longer."
    },
    {
        src: "MEMORY3.jpeg",
        date: "Chapter 03",
        title: "Fireworks by the water",
        story: "Sparklers fading faster than expected, while your smile stayed lit long after the sky went dark."
    }
];

let activeMemoryIdx = 0;

function openLightbox(idx) {
    activeMemoryIdx = (idx + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[activeMemoryIdx];
    document.getElementById("lightboxImg").src = item.src;
    document.getElementById("lightboxImg").alt = item.title;
    document.getElementById("lightboxDate").textContent = `${item.date} · ${activeMemoryIdx + 1} of ${MEMORIES.length}`;
    document.getElementById("lightboxTitle").textContent = item.title;
    document.getElementById("lightboxStory").textContent = item.story;

    const dlg = document.getElementById("lightboxDialog");
    dlg.classList.add("is-open");
    dlg.setAttribute("aria-hidden", "false");
    document.getElementById("closeLightboxBtn").focus();
}

function closeLightbox() {
    const dlg = document.getElementById("lightboxDialog");
    dlg.classList.remove("is-open");
    dlg.setAttribute("aria-hidden", "true");
}

// ---------------------------------------------------------
// 5. Full Soundtrack Audio Player
// ---------------------------------------------------------

const TRACKS = [
    {
        src: "song1.mp3",
        title: "Our First Song",
        artist: "Track 01 · song1.mp3"
    },
    {
        src: "song2.mp3",
        title: "I Love You",
        artist: "Akull · song2.mp3"
    }
];

let currentTrack = 0;
let isLooping = false;
const audio = document.getElementById("audioPlayer");
const playPauseBtn = document.getElementById("playPauseBtn");
const navAudioBtn = document.getElementById("navAudioBtn");
const scrubber = document.getElementById("scrubber");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");

function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function updatePlayIcons(playing) {
    const playIcon = playPauseBtn.querySelector(".icon-play");
    const pauseIcon = playPauseBtn.querySelector(".icon-pause");
    playIcon.style.display = playing ? "none" : "block";
    pauseIcon.style.display = playing ? "block" : "none";
    playPauseBtn.setAttribute("aria-label", playing ? "Pause track" : "Play track");

    navAudioBtn.classList.toggle("is-playing", playing);
    document.getElementById("navAudioLabel").textContent = playing
        ? `Playing: ${TRACKS[currentTrack].title}`
        : "Play our song";
    document.getElementById("playerStatusLabel").textContent = playing ? "Now playing" : "Ready to play";
}

function loadTrack(idx, autoplay = false) {
    currentTrack = (idx + TRACKS.length) % TRACKS.length;
    const track = TRACKS[currentTrack];
    audio.src = track.src;
    document.getElementById("playerTitle").textContent = track.title;
    document.getElementById("playerArtist").textContent = track.artist;
    scrubber.value = 0;
    currentTimeEl.textContent = "00:00";
    totalTimeEl.textContent = "--:--";

    document.querySelectorAll(".track-row").forEach((row, i) => {
        row.classList.toggle("is-active", i === currentTrack);
    });

    if (autoplay) {
        audio.play().catch(() => {});
    } else {
        updatePlayIcons(false);
    }
}

function togglePlay() {
    if (audio.paused) {
        audio.play().catch(() => {});
    } else {
        audio.pause();
    }
}

// ---------------------------------------------------------
// 6. Note Jar (Annu & Madhur Keepsake Notes)
// ---------------------------------------------------------

const DEFAULT_NOTES = [
    {
        id: "seed-1",
        tag: "For Rasmalai",
        author: "Madhur (Kutta)",
        body: "Whenever you feel quiet or tired, remember you never have to pretend around me.",
        pinned: true
    },
    {
        id: "seed-2",
        tag: "A wish",
        author: "Madhur (Kutta)",
        body: "One late-evening walk with street tea, zero phone notifications, and no clock.",
        pinned: true
    },
    {
        id: "seed-3",
        tag: "A memory",
        author: "Madhur (Kutta)",
        body: "The first time you laughed and forgot what you were even upset about.",
        pinned: true
    }
];

function loadJarNotes() {
    try {
        const raw = localStorage.getItem(STORAGE_NOTES);
        if (!raw) return DEFAULT_NOTES;
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length ? parsed : DEFAULT_NOTES;
    } catch {
        return DEFAULT_NOTES;
    }
}

function saveJarNotes(notes) {
    try {
        localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes));
    } catch {
        // ignore storage errors
    }
}

function renderJarNotes() {
    const notes = loadJarNotes();
    const list = document.getElementById("jarNotesList");
    list.innerHTML = "";

    notes.forEach((note) => {
        const card = document.createElement("article");
        card.className = "jar-note-card";

        const top = document.createElement("div");
        top.className = "jar-note-top";

        const tag = document.createElement("span");
        tag.className = "jar-tag";
        tag.textContent = note.tag;
        top.appendChild(tag);

        if (!note.pinned) {
            const delBtn = document.createElement("button");
            delBtn.type = "button";
            delBtn.className = "jar-del";
            delBtn.setAttribute("aria-label", "Remove note");
            delBtn.innerHTML = `<svg class="icon icon-sm" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>`;
            delBtn.addEventListener("click", () => {
                const next = loadJarNotes().filter((n) => n.id !== note.id);
                saveJarNotes(next);
                renderJarNotes();
            });
            top.appendChild(delBtn);
        }

        const body = document.createElement("p");
        body.className = "jar-note-body";
        body.textContent = note.body;

        const author = document.createElement("div");
        author.className = "jar-note-author";
        author.textContent = note.author;

        card.appendChild(top);
        card.appendChild(body);
        card.appendChild(author);
        list.appendChild(card);
    });

    const ledgerNotes = document.getElementById("ledgerNotes");
    if (ledgerNotes) {
        ledgerNotes.textContent = `${notes.length} pinned`;
    }
}

// ---------------------------------------------------------
// 7. Wire up events on DOMContentLoaded
// ---------------------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
    // Mobile menu
    const menuToggle = document.getElementById("menuToggle");
    const mobileMenu = document.getElementById("mobileMenu");
    menuToggle.addEventListener("click", () => {
        const open = mobileMenu.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", open.toString());
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            mobileMenu.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Letters tabs & seal
    document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => renderLetter(btn.dataset.letter));
    });
    document.getElementById("sealToggleBtn").addEventListener("click", () => {
        setLetterSealState(!isLetterSealed);
    });
    renderLetter("love");

    // Pocket note shuffle
    document.getElementById("shufflePocketBtn").addEventListener("click", showNextPocketNote);

    // Envelopes
    document.querySelectorAll(".envelope-card").forEach((card) => {
        card.addEventListener("click", () => openEnvelopeDialog(card.dataset.envelope));
    });
    document.getElementById("closeEnvelopeBtn").addEventListener("click", closeEnvelopeDialog);
    document.getElementById("envelopeDialog").addEventListener("click", (e) => {
        if (e.target.id === "envelopeDialog") closeEnvelopeDialog();
    });
    document.getElementById("resetEnvelopesBtn").addEventListener("click", () => {
        saveOpenedEnvelopes([]);
        updateEnvelopeUI();
    });
    updateEnvelopeUI();

    // Memories Lightbox
    document.querySelectorAll(".memory-card").forEach((card) => {
        card.addEventListener("click", () => openLightbox(Number(card.dataset.memoryIndex)));
    });
    document.getElementById("closeLightboxBtn").addEventListener("click", closeLightbox);
    document.getElementById("prevMemoryBtn").addEventListener("click", () => openLightbox(activeMemoryIdx - 1));
    document.getElementById("nextMemoryBtn").addEventListener("click", () => openLightbox(activeMemoryIdx + 1));
    document.getElementById("lightboxDialog").addEventListener("click", (e) => {
        if (e.target.id === "lightboxDialog") closeLightbox();
    });

    // Audio player
    loadTrack(0, false);
    playPauseBtn.addEventListener("click", togglePlay);
    navAudioBtn.addEventListener("click", togglePlay);
    document.getElementById("heroPlayBtn").addEventListener("click", () => {
        if (audio.paused) {
            togglePlay();
        }
        document.getElementById("music").scrollIntoView({ behavior: "smooth" });
    });
    document.getElementById("prevTrackBtn").addEventListener("click", () => loadTrack(currentTrack - 1, true));
    document.getElementById("nextTrackBtn").addEventListener("click", () => loadTrack(currentTrack + 1, true));

    const loopBtn = document.getElementById("loopBtn");
    loopBtn.addEventListener("click", () => {
        isLooping = !isLooping;
        audio.loop = isLooping;
        loopBtn.classList.toggle("is-active", isLooping);
        loopBtn.setAttribute("aria-pressed", isLooping.toString());
    });

    const muteBtn = document.getElementById("muteBtn");
    muteBtn.addEventListener("click", () => {
        audio.muted = !audio.muted;
        muteBtn.classList.toggle("is-active", audio.muted);
        muteBtn.setAttribute("aria-pressed", audio.muted.toString());
    });

    document.querySelectorAll(".track-row").forEach((row) => {
        row.addEventListener("click", () => loadTrack(Number(row.dataset.trackIndex), true));
    });

    audio.addEventListener("play", () => updatePlayIcons(true));
    audio.addEventListener("pause", () => updatePlayIcons(false));
    audio.addEventListener("ended", () => {
        if (!isLooping) loadTrack(currentTrack + 1, true);
    });
    audio.addEventListener("loadedmetadata", () => {
        totalTimeEl.textContent = formatTime(audio.duration);
        const durBadge = document.querySelector(`.track-row[data-track-index="${currentTrack}"] .track-dur`);
        if (durBadge && Number.isFinite(audio.duration)) {
            durBadge.textContent = formatTime(audio.duration);
        }
    });
    audio.addEventListener("timeupdate", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            scrubber.value = Math.round((audio.currentTime / audio.duration) * 1000);
            currentTimeEl.textContent = formatTime(audio.currentTime);
        }
    });
    scrubber.addEventListener("input", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
            audio.currentTime = (Number(scrubber.value) / 1000) * audio.duration;
        }
    });

    // Note jar form
    renderJarNotes();
    document.getElementById("jarForm").addEventListener("submit", (e) => {
        e.preventDefault();
        const tag = document.getElementById("jarTag").value;
        const author = document.getElementById("jarAuthor").value.trim() || "Annu (Rasmalai)";
        const text = document.getElementById("jarText").value.trim();
        if (!text) return;

        const notes = loadJarNotes();
        notes.unshift({
            id: `note-${Date.now()}`,
            tag,
            author,
            body: text,
            pinned: false
        });
        saveJarNotes(notes);
        renderJarNotes();
        document.getElementById("jarText").value = "";
    });

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
        const tag = document.activeElement?.tagName;
        const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

        if (e.key === "Escape") {
            closeEnvelopeDialog();
            closeLightbox();
            return;
        }

        const lightboxOpen = document.getElementById("lightboxDialog").classList.contains("is-open");
        if (lightboxOpen && e.key === "ArrowLeft") {
            openLightbox(activeMemoryIdx - 1);
            return;
        }
        if (lightboxOpen && e.key === "ArrowRight") {
            openLightbox(activeMemoryIdx + 1);
            return;
        }

        if (!isTyping && e.code === "Space") {
            e.preventDefault();
            togglePlay();
        }
    });
});
