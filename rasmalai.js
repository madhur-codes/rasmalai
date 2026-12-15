// =========================================================
// Rasmalai — Romantic Keepsake Interactions
// =========================================================

const STORAGE_ENVELOPES = "rasmalai_opened_envelopes_v1";
const STORAGE_NOTES = "rasmalai_jar_notes_v1";
const STORAGE_HUGS = "rasmalai_hugs_count_v1";

// ---------------------------------------------------------
// 1. Love Letters (5 intimate letters + wax seal)
// ---------------------------------------------------------

const LETTERS = {
    love: {
        postmark: "For Annu, my sweet Rasmalai",
        title: "If my heart could speak plainly",
        body: `Meri jaan Annu,

If I ever tried to measure how much I love you, even the night sky and every ocean between us would fall short.

It is in the smallest things — how my whole mood lifts the second your name lights up my phone, how tired evenings stop feeling heavy the moment I hear your voice, and how even silence feels warm when I am sharing it with you.

You are not just someone I love. You are the part of every day I look forward to most.`,
        signoff: "Yours completely, Madhur (Kutta)"
    },
    special: {
        postmark: "Why nobody compares to you",
        title: "You changed everything softly",
        body: `Some people walk into a room loudly and disappear just as fast. You walked into my life gently, and without even trying, you became the center of everything I care about.

Your smile fixes days you never even knew were hard for me. Even on the quietest night, knowing you exist in my world makes me the luckiest man alive.`,
        signoff: "Forever grateful for you, Madhur (Kutta)"
    },
    nickname: {
        postmark: "Our favorite name",
        title: "Why I call you Rasmalai",
        body: `Because no ordinary pet name ever came close to how sweet you really are.

Soft-hearted, golden, comforting, and impossible not to crave after a long day — my Rasmalai is the sweetest part of my entire life. Every time you smile at that name, I fall for you a little deeper.`,
        signoff: "Your Kutta, always"
    },
    future: {
        postmark: "Every tomorrow with you",
        title: "All the days still waiting for us",
        body: `I dream about slow mornings where neither of us checks the clock, holding your hand on late evening walks, sharing street chai in the rain, and laughing over silly things until our cheeks hurt.

Wherever life takes us next, I want every single chapter to have you right beside me.`,
        signoff: "Counting every tomorrow, Madhur (Kutta)"
    },
    secret: {
        postmark: "Sealed just for Annu",
        title: "The promise I keep closest",
        body: `No matter how busy the world gets, no matter how many miles sit between us on any given night, my Rasmalai will always have my whole heart.

You never have to wonder where you stand with me. In every lifetime, I would still find you and still choose you first.`,
        signoff: "All my love, Madhur (Kutta)"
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
    labelEl.textContent = sealed ? "Break the seal" : "Fold letter";
}

// ---------------------------------------------------------
// 2. Reasons I Adore You (Intimate deck) + Send a Hug Petals
// ---------------------------------------------------------

const REASONS = [
    "The way your voice softens when you are sleepy, and suddenly nothing else in the world matters.",
    "Because one sweet text from my Rasmalai turns my heaviest day around in seconds.",
    "The way you care so deeply about little things without ever making a show of it.",
    "Because holding onto you in my thoughts is still my favorite habit.",
    "Your laugh — the kind that makes me forget whatever I was pretending to be grumpy about.",
    "Because even from miles away, you still feel closer to my heart than anyone else."
];

let reasonIndex = 0;

function showNextReason() {
    let next = Math.floor(Math.random() * REASONS.length);
    if (REASONS.length > 1 && next === reasonIndex) {
        next = (reasonIndex + 1) % REASONS.length;
    }
    reasonIndex = next;
    document.getElementById("reasonQuoteText").textContent = REASONS[reasonIndex];
    document.getElementById("reasonIndex").textContent =
        `${String(reasonIndex + 1).padStart(2, "0")} / ${String(REASONS.length).padStart(2, "0")}`;
}

function loadHugCount() {
    try {
        return Number(localStorage.getItem(STORAGE_HUGS) || "0");
    } catch {
        return 0;
    }
}

function saveHugCount(n) {
    try {
        localStorage.setItem(STORAGE_HUGS, String(n));
    } catch {
        // ignore storage errors
    }
}

function updateHugUI() {
    const count = loadHugCount();
    const el = document.getElementById("hugCountText");
    if (el) {
        el.textContent = count === 1 ? "1 hug sent to Kutta" : `${count} hugs sent to Kutta`;
    }
}

function releaseHugPetals(originEl) {
    const layer = document.getElementById("petalLayer");
    if (!layer) return;

    const rect = originEl.getBoundingClientRect();
    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
        const el = document.createElement("span");
        el.className = "petal-heart";
        el.innerHTML = `<svg width="${12 + (i % 3) * 4}" height="${12 + (i % 3) * 4}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
        el.style.left = `${startX}px`;
        el.style.top = `${startY}px`;
        el.style.opacity = "0.95";
        layer.appendChild(el);

        const dx = (Math.random() - 0.5) * 260;
        const dy = -120 - Math.random() * 220;
        const rot = (Math.random() - 0.5) * 60;

        requestAnimationFrame(() => {
            el.style.transform = `translate(${dx}px, ${dy}px) rotate(${rot}deg)`;
            el.style.opacity = "0";
        });

        setTimeout(() => el.remove(), 2250);
    }
}

// ---------------------------------------------------------
// 3. Open When Envelopes
// ---------------------------------------------------------

const ENVELOPES = {
    miss: {
        postmark: "Open when you miss me",
        title: "Close your eyes for five seconds",
        body: `Imagine my hand holding yours right now, no distance and no screen between us.

I miss you in all the quiet moments between our calls too, Annu. Play our song below and remember that every mile between us is only temporary — my heart is already right there with you.`,
        signoff: "Yours, Madhur (Kutta)"
    },
    heavy: {
        postmark: "Open when the day felt heavy",
        title: "Let me hold the weight with you",
        body: `You do not have to be strong every single hour, Rasmalai. Put today down and rest your head on me for a little while.

Tell me everything that bothered you when you feel like talking, or just stay quiet with me on call. No matter how messy a day gets, you will always have me in your corner.`,
        signoff: "Always by your side, Madhur (Kutta)"
    },
    midnight: {
        postmark: "Open when it is past midnight",
        title: "Goodnight, my Rasmalai",
        body: `If it is late and your thoughts are still wandering, let tomorrow wait for morning.

Wrap yourself up warm, close your eyes, and drift off knowing you are deeply loved, fiercely cared for, and the very last person on my mind tonight.`,
        signoff: "Dream sweet, Madhur (Kutta)"
    },
    smile: {
        postmark: "Open when you need a smile",
        title: "Three honest truths from your Kutta",
        body: `1. You are effortlessly adorable even when you pretend to be annoyed with me.
2. Calling you Rasmalai is still my proudest decision.
3. Yes, you are completely right and I am already apologizing in advance with extra hugs.`,
        signoff: "Smiling just thinking of you, Madhur (Kutta)"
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
            stateText.textContent = isOpened ? "Read with love" : "Sealed with love";
        }
    });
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
        date: "Memory I · Cherry blossoms",
        title: "Walks under cherry blossoms",
        story: "Walking together without checking the clock, where every pause felt just as warm as holding your hand."
    },
    {
        src: "MEMORY2.jpeg",
        date: "Memory II · Moonlight",
        title: "Beside you under the moon",
        story: "Even a thousand city lights fade quietly the moment you lean your head against my shoulder."
    },
    {
        src: "MEMORY3.jpeg",
        date: "Memory III · Fireworks",
        title: "Sparklers by the water",
        story: "Everyone else looked up at the fireworks, while I kept looking at the warm light across your smile."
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
// 5. Our Soundtrack & Spinning Vinyl Player
// ---------------------------------------------------------

const TRACKS = [
    {
        src: "song1.mp3",
        title: "Our First Song",
        artist: "Dedicated to Rasmalai · song1.mp3"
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
const vinylDisc = document.getElementById("vinylDisc");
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
    playPauseBtn.setAttribute("aria-label", playing ? "Pause song" : "Play song");

    navAudioBtn.classList.toggle("is-playing", playing);
    vinylDisc.classList.toggle("is-spinning", playing);

    document.getElementById("navAudioLabel").textContent = playing
        ? `Playing: ${TRACKS[currentTrack].title}`
        : "Play our song";
    document.getElementById("playerStatusLabel").textContent = playing
        ? "Playing for Annu"
        : "Ready whenever you are";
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
// 6. Love Notes Board
// ---------------------------------------------------------

const DEFAULT_NOTES = [
    {
        id: "seed-1",
        tag: "For my Rasmalai",
        author: "Madhur (Kutta)",
        body: "Whenever you feel quiet or tired, remember my heart is always wide open for you.",
        pinned: true
    },
    {
        id: "seed-2",
        tag: "A wish for us",
        author: "Madhur (Kutta)",
        body: "One long evening walk together with warm chai, soft music, and nowhere we need to hurry.",
        pinned: true
    },
    {
        id: "seed-3",
        tag: "Sweet memory",
        author: "Madhur (Kutta)",
        body: "The way you laugh mid-sentence and make me fall in love with you all over again.",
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

    // Love letter tabs & seal
    document.querySelectorAll(".tab-btn").forEach((btn) => {
        btn.addEventListener("click", () => renderLetter(btn.dataset.letter));
    });
    document.getElementById("sealToggleBtn").addEventListener("click", () => {
        setLetterSealState(!isLetterSealed);
    });
    renderLetter("love");

    // Reasons shuffle & virtual hug
    document.getElementById("nextReasonBtn").addEventListener("click", showNextReason);
    updateHugUI();
    document.getElementById("sendHugBtn").addEventListener("click", (e) => {
        const next = loadHugCount() + 1;
        saveHugCount(next);
        updateHugUI();
        releaseHugPetals(e.currentTarget);
    });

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

    // Love notes form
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

    // Keyboard shortcuts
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
