const audio = new Audio();

const audioContext = new (window.AudioContext || window.webkitAudioContext)();
const analyser = audioContext.createAnalyser();
analyser.fftSize = 256;
const bufferLength = analyser.frequencyBinCount;
const dataArray = new Uint8Array(bufferLength);
let source;

function connectAudio() {
    if (!source) {
        source = audioContext.createMediaElementSource(audio);
        source.connect(analyser);
        analyser.connect(audioContext.destination);
    }
}

let animationId;

/* ================= ALBUM DATA ================= */
const albums = [
    {
        
        name: "Thriller",
        cover: "pics/thriller album.jpg",
        songs: [
            { title: "Billie Jean", file: "music/BILLIE JEAN.weba", artist: "Michael Jackson" },
            { title: "Baby Be Mine", file: "music/Baby Be Mine.mp3", artist: "Michael Jackson" },
            { title: "Beat It", file: "music/Beat It.mp3", artist: "Michael Jackson" },
            { title: "The Lady in My Life", file: "music/The Lady in My Life.mp3", artist: "Michael Jackson" },
            { title: "Wanna Be Startin' Somethin'", file: "music/Wanna Be Startin' Somethin'.mp3", artist: "Michael Jackson" },
            { title: "The Girl Is Mine", file: "music/The Girl Is Mine.mp3", artist: "Michael Jackson" },
            { title: "P.Y.T. (Pretty Young Thing)", file: "music/P.Y.T. (Pretty Young Thing).mp3", artist: "Michael Jackson" },
            { title: "Human Nature", file: "music/Human Nature.mp3", artist: "Michael Jackson" }
        ]
    },
    {
            name: "Chicken-N-Beer",
            cover: "pics/chicken.jfif",
            songs: [
                { title: "Act A Fool", file: "music/Act A Fool luda.mp3", artist: "Ludacris" },
                { title: "Hard Times", file: "music/Hard Times luda.mp3", artist: "Ludacris" },
                { title: "Blow It Out", file: "music/Blow It Out luda.mp3", artist: "Ludacris" },
                { title: "Stand Up", file: "music/Stand Up luda.mp3", artist: "Ludacris" },
                { title: "Move Bitch", file: "music/Move Bitch 2.mp3", artist: "Ludacris" },
                { title: "How Low", file: "music/Ludacris - How Low.mp3", artist: "Ludacris" },
                { title: "Pimpin' All Over The World", file: "music/pimp.mp3", artist: "Ludacris" },
                { title: "Get Back", file: "music/Get Back.mp3", artist: "Ludacris" }
            ]
        },
        {
            name: "2000s heat",
            cover: "pics/Screenshot 2026-05-06 205827.png",
            songs: [
                { title: "Move Bitch", file: "music/Move Bitch 2.mp3", artist: "Ludacris" },
                { title: "Yeah!", file: "music/Yeah! 2.mp3", artist: "Usher" },
                { title: "Lollipop", file: "music/Lollipop 2.mp3", artist: "Lil Wayne" },
                { title: "Crank That", file: "music/Crank That (Soulja Boy).mp3", artist: "Soulja Boy" },
                { title: "Low(feat. T-Pain)", file: "music/low 2.mp3", artist: "Flo Rida" },
                { title: "Drop It Like It's Hot", file: "music/Drop It Like It's Hot.mp3", artist: "Snoop Dogg" },
                { title: "Kiss Me Thru The Phone", file: "music/Kiss Me Thru The Phone.mp3", artist: "Soulja Boy" },
                { title: "Pretty Boy Swag", file: "music/Pretty Boy Swag.mp3", artist: "Soulja Boy" }
            ]
        },
        {
            name: "Hev Aboy atbp.",
            cover: "pics/Screenshot 2026-05-06 210314.png",
            songs: [
                { title: "Babaero", file: "music/Babaero hm.mp3", artist: "Hev Abi" },
                { title: "Lil Kasalanan Shortie", file: "music/Lil Kasalanan Shortie hm.mp3", artist: "Hev Abi" },
                { title: "Walang Makapa", file: "music/Walang Makapa hm.mp3", artist: "Hev Abi" },
                { title: "Para Sa Streets", file: "music/Para Sa Streets hm.mp3", artist: "Hev Abi" },
                { title: "Pakundangan", file: "music/Pakundangan (feat. Hev Abi) hm.mp3", artist: "DEMI" },
                { title: "Aba Ginoong Napupuno Ng Swag", file: "music/ABA GINOONG NAPUPUNO NG SWAG.mp3", artist: "NIO" },
                { title: "Alam Mo Ba Girl", file: "music/Alam Mo Ba Girl.mp3", artist: "Hev Abi" },
                { title: "Paano Ka Ba?", file: "music/Paano Ka Ba?.mp3", artist: "Hev Abi" }
            ]
        },
        {
            name: "Saggin my Pants",
            cover: "pics/Screenshot 2026-05-06 225209.png",
            songs: [
                { title: "Nonstop", file: "music/Nonstop.mp3", artist: "Drake" },
                { title: "Jimmy Cooks", file: "music/Jimmy Cooks.mp3", artist: "Drake" },
                { title: "Hotline Bling", file: "music/Hotline Bling.mp3", artist: "Drake" },
                { title: "Pretty Boy Swag", file: "music/Pretty Boy Swag.mp3", artist: "Soulja Boy" },
                { title: "Kiss Me Thru The Phone", file: "music/Kiss Me Thru The Phone.mp3", artist: "Soulja Boy" },
                { title: "God's Plan", file: "music/God's Plan.mp3", artist: "Drake" },
                { title: "Crank That", file: "music/Crank That (Soulja Boy).mp3", artist: "Soulja Boy" },
                { title: "Pretty Boy Swag", file: "music/Pretty Boy Swag.mp3", artist: "Soulja Boy" }
            ]
        },
        {
            name: "The Weeknd Hits",
            cover: "pics/The Weeknd.jfif",
            songs: [
                { title: "I Was Never There", file: "music/I Was Never There.mp3", artist: "The Weeknd" },
                { title: "The Hills", file: "music/The Hills.mp3", artist: "The Weeknd" },
                { title: "The Morning", file: "music/The Morning.mp3", artist: "The Weeknd" },
                { title: "What You Need", file: "music/What You Need.mp3", artist: "The Weeknd" },
                { title: "Coming Down", file: "music/Coming Down.mp3", artist: "The Weeknd" },
                { title: "The Party & The After Party", file: "music/The Party & The After Party.mp3", artist: "The Weeknd" },
                { title: "Die For You", file: "music/Die For You.mp3", artist: "The Weeknd" },
                { title: "Sao Paulo", file: "music/sao.mp3", artist: "The Weeknd" }
            ]
        },
        {
            name: "10 PM Playlist",
            cover: "pics/sad.png",
            songs: [
                { title: "Imahe", file: "music/Imahe.mp3", artist: "Magnus Haven" },
                { title: "Unti-Unti", file: "music/Unti.mp3", artist: "Up Dharma Down" },
                { title: "Nobela", file: "music/Nobela.mp3", artist: "Join The Club" },
                { title: "Oo", file: "music/Oo.mp3", artist: "Up Dharma Down" },
                { title: "Tadhana", file: "music/Tadhana.mp3", artist: "Up Dharma Down" },
                { title: "Huwag Na Huwag Mong Sasabihin", file: "music/Huwag Na Huwag Mong Sasabihin.mp3", artist: "Kitchie Nadal" },
                { title: "Ako Na Lang", file: "music/Ako Na Lang.mp3", artist: "Zia Quizon" },
                { title: "Ako'y Sa'yo", file: "music/ako.mp3", artist: "First Circle" }
            ]
        },
        {
            name: "freak",
            cover: "pics/freak.png",
            songs: [
                { title: "E85", file: "music/e85.mp3", artist: "Don Toliver" },
                { title: "Tiramisu", file: "music/Tiramisu.mp3", artist: "Don Toliver" },
                { title: "No Pole", file: "music/No Pole.mp3", artist: "Don Toliver" },
                { title: "Freek' n You", file: "music/Freek'n You.mp3", artist: "Jodeci" },
                { title: "The Party & The After Party", file: "music/The Party & The After Party.mp3", artist: "The Weeknd" },
                { title: "Calling On You", file: "music/Calling On You.mp3", artist: "Jon B." },
                { title: "No Idea", file: "music/No Idea.mp3", artist: "Don Toliver" },
                { title: "Don't", file: "music/dont.mp3", artist: "Bryson Tiller" }
            ]
        }
];

/* ================= STATE (FIXED CORE) ================= */
let favorites = [];
let recent = [];

let currentList = albums[0].songs;   // default playlist
let currentIndex = 0;
let currentSource = "queue";

/* ================= ELEMENTS ================= */
const grid = document.getElementById("albumGrid");
const queueList = document.getElementById("queueList");
const favList = document.getElementById("favList");
const recentList = document.getElementById("recentList");

const npTitle = document.getElementById("npTitle");
const npArtist = document.getElementById("npArtist");
const npImage = document.getElementById("npImage");

const progressBar = document.getElementById("progressBar");
const playPauseBtn = document.getElementById("playPauseBtn");

const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");

const searchInput = document.querySelector(".search-box input");
const searchResults = document.getElementById("searchResults");

/* ================= ALBUMS ================= */
function loadAlbums() {
    // Reset profile-specific layout and show welcome/panels
    const topbar = document.querySelector('.topbar');
    const main = document.querySelector('.main');
    topbar.classList.remove('profile-mode');
    document.querySelector('.topbar > div:first-child').style.display = 'block';
    document.querySelector('.music-panels').style.display = 'flex';
    main.style.padding = '';
    main.style.height = '';
    document.querySelector('.grid').style.height = '';

    grid.innerHTML = "";

    albums.forEach((album, i) => {
        const card = document.createElement("div");
        card.className = "album-card";
        card.dataset.album = album.name;

        card.innerHTML = `
            <div class="album-cover">
                <img src="${album.cover}">
                <div class="overlay">▶</div>
            </div>
            <div style="padding:10px">
                <h4>${album.name}</h4>
                <small>${album.songs.length} songs</small>
            </div>
        `;

        const overlay = card.querySelector('.overlay');
        overlay.onclick = (e) => {
            e.stopPropagation();
            currentAlbumName = album.name;
            setPlaylist(album.songs, 0, "queue");
            highlightActiveAlbum();
            audio.play().catch(() => {});
            playPauseBtn.textContent = "⏸";
        };

        card.onclick = () => {
            currentAlbumName = album.name;
            setPlaylist(album.songs, 0, "queue");
            highlightActiveAlbum();
        };

        grid.appendChild(card);
    });

    highlightActiveAlbum();
}

function highlightActiveAlbum() {
    document.querySelectorAll('.album-card').forEach(card => {
        card.classList.toggle('active', card.dataset.album === currentAlbumName);
    });
}

let viewMode = "albums"; // albums | artists | favorites | queue

const artists = [
    { name: "Michael Jackson", image: "pics/thriller album.jpg" },
    { name: "Ludacris", image: "pics/chicken.jfif" },
    { name: "The Weeknd", image: "pics/The Weeknd.jfif" },
    { name: "Drake", image: "pics/Drake.jfif" },
    { name: "Usher", image: "pics/Usher.jfif" },
    { name: "Lil Wayne", image: "pics/Lil Wayne.jfif" },
    { name: "Soulja Boy", image: "pics/Soulja.jfif" },
    { name: "Flo Rida", image: "pics/Flo Rida.jfif" },
    { name: "Snoop Dogg", image: "pics/Snoop.jfif" },
    { name: "Hev Abi", image: "pics/Hev.jfif" },
    { name: "DEMI", image: "pics/DEMI.jfif" },
    { name: "Kitchie Nadal", image: "pics/Kitchie.jfif" },
    { name: "Magnus Haven", image: "pics/Magnus.jfif" },
    { name: "Up Dharma Down", image: "pics/Up.jfif" },
    { name: "Join The Club", image: "pics/JTC.jfif" },
    { name: "NIO", image: "pics/Nio.jfif" }
];

function getSongsByArtist(name) {
    let songs = [];

    albums.forEach(album => {
        album.songs.forEach(song => {
            if (song.artist === name) {
                songs.push(song);
            }
        });
    });

    return songs;
}
function renderArtists() {
    // Reset profile-specific layout and show welcome/panels
    const topbar = document.querySelector('.topbar');
    const main = document.querySelector('.main');
    topbar.classList.remove('profile-mode');
    document.querySelector('.topbar > div:first-child').style.display = 'block';
    document.querySelector('.music-panels').style.display = 'flex';
    main.style.padding = '';
    main.style.height = '';
    document.querySelector('.grid').style.height = '';

    grid.innerHTML = "";

    artists.forEach(artist => {
        const card = document.createElement("div");
        card.className = "artist-card";

        card.innerHTML = `
            <img src="${artist.image}">
            <p>${artist.name}</p>
        `;

        card.onclick = () => {
            const songs = getSongsByArtist(artist.name);
            setPlaylist(songs, 0, "artist");
        };

        grid.appendChild(card);
    });
}

function renderLibrary() {
    // Reset profile-specific layout and show welcome/panels
    const topbar = document.querySelector('.topbar');
    const main = document.querySelector('.main');
    topbar.classList.remove('profile-mode');
    document.querySelector('.topbar > div:first-child').style.display = 'block';
    document.querySelector('.music-panels').style.display = 'flex';
    main.style.padding = '';
    main.style.height = '';
    document.querySelector('.grid').style.height = '';

    grid.innerHTML = "";

    const allSongs = albums.flatMap(album => album.songs.map(song => ({ ...song, album: album.name, cover: album.cover })));

    allSongs.forEach((song, i) => {
        const card = document.createElement("div");
        card.className = "song-card";

        card.innerHTML = `
            <img src="${song.cover}">
            <div>
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
                <small>${song.album}</small>
            </div>
        `;

        card.onclick = () => {

    const exists = currentList.find(
        s =>
            s.title === song.title &&
            s.artist === song.artist
    );

    if (!exists) {
        currentList.push(song);
    }

    currentIndex = currentList.findIndex(
        s =>
            s.title === song.title &&
            s.artist === song.artist
    );

    currentSource = "queue";

    renderAllLists();

    playSong();
};

        grid.appendChild(card);
    });
}

function renderProfile() {

    const topbar = document.querySelector('.topbar');

    document.querySelector('.topbar > div:first-child').style.display = 'none';

    document.querySelector('.topbar > div:nth-child(2)').style.display = 'flex';

    topbar.classList.add('profile-mode');

    document.querySelector('.music-panels').style.display = 'none';

    const main = document.querySelector('.main');

    main.style.padding = '0 20px 20px 20px';
    main.style.height = '100vh';

    document.querySelector('.grid').style.height = '100%';

    const artistCounts = {};

    recent.forEach(song => {
        artistCounts[song.artist] =
            (artistCounts[song.artist] || 0) + 1;
    });

    const topArtists = Object.entries(artistCounts)
        .sort((a, b) => b[1] - a[1]);

    const mostPlayedArtist =
        topArtists[0] ? topArtists[0][0] : 'None';

    const maxCount =
        topArtists.length > 0
            ? Math.max(...topArtists.map(([_, count]) => count))
            : 1;

    grid.innerHTML = `
        <div class="dashboard-container">

            <div class="profile-stats">

                <div class="stat-card">
                    <h3>Total Played</h3>
                    <p>${recent.length}</p>
                </div>

                <div class="stat-card">
                    <h3>Favorites</h3>
                    <p>${favorites.length}</p>
                </div>

                <div class="stat-card">
                    <h3>Playlists</h3>
                    <p>${albums.length}</p>
                </div>

                <div class="stat-card">
                    <h3>Most Played</h3>
                    <p>${mostPlayedArtist}</p>
                </div>

            </div>

            <div class="chart">

                <h3>Top Artists by Recent Plays</h3>

                <div class="bars">

                    ${
                        topArtists.length > 0
                        ? topArtists.map(([artist, count]) => `
                        
                            <div class="bar-container">

                                <div class="bar-count">
                                    ${count}
                                </div>

                                <div
                                    class="bar"
                                    data-height="${20 + (count / maxCount) * 120}"
                                ></div>

                                <span>${artist}</span>

                            </div>

                        `).join('')
                        : '<p>No recent plays yet</p>'
                    }

                </div>

            </div>

        </div>
    `;

    setTimeout(() => {

        document.querySelectorAll('.bar').forEach(bar => {

            bar.style.height =
                bar.dataset.height + 'px';

        });

    }, 100);
}


/* ================= SETTINGS ================= */

const settingsBtn = document.getElementById("settingsBtn");
const settingsPanel = document.getElementById("settingsPanel");
const closeSettings = document.getElementById("closeSettings");

const darkModeToggle = document.getElementById("darkModeToggle");
const autoplayToggle = document.getElementById("autoplayToggle");
const waveToggle = document.getElementById("waveToggle");

/* OPEN/CLOSE */
settingsBtn.onclick = () => {
    settingsPanel.classList.toggle("active");
};

closeSettings.onclick = () => {
    settingsPanel.classList.remove("active");
};

document.addEventListener("click", (e) => {
    if (!settingsPanel.contains(e.target) && !settingsBtn.contains(e.target)) {
        settingsPanel.classList.remove("active");
    }
});

/* DARK MODE */
darkModeToggle.onchange = () => {
    document.body.classList.toggle("dark", darkModeToggle.checked);
};

/* AUTOPLAY CONTROL */
let autoplay = autoplayToggle.checked;

autoplayToggle.addEventListener("change", () => {

    autoplay = autoplayToggle.checked;

    console.log("Autoplay:", autoplay ? "ON" : "OFF");

});

/* MODIFY ONLY END EVENT (SAFE ADD) */
audio.addEventListener("ended", () => {
    console.log('Song ended, autoplay:', autoplay);
    if (autoplay) nextSong();
});

/* ================= PLAYLIST HANDLER (IMPORTANT FIX) ================= */
function setPlaylist(list, index, source) {

    shuffleBaseList = [...list]; // always store original

    currentList = [...list];
    currentIndex = index;
    currentSource = source;

    isShuffled = false;
    if (shuffleBtn) shuffleBtn.classList.remove("active");

    audio.pause();

    progressBar.value = 0;
    currentTimeEl.textContent = "0:00";
    durationEl.textContent = "0:00";

    loadSong(index);

    audio.currentTime = 0;

    audio.play().then(() => {
        playPauseBtn.textContent = "⏸";
    }).catch(err => console.log(err));

    renderAllLists();
    highlightActiveAlbum();
}

/* ================= LOAD SONG ================= */
function loadSong(index) {

    const song = currentList[index];

    if (!song) return;

    audio.pause();

    audio.src = song.file;

    audio.load();

    audio.currentTime = 0;

    progressBar.value = 0;

    currentTimeEl.textContent = "0:00";
    durationEl.textContent = "0:00";

    connectAudio();

    npTitle.textContent = song.title;
    npArtist.textContent = song.artist;

    const album = albums.find(a => a.songs.includes(song));

    npImage.src = album ? album.cover : "";

    addRecent(song);

    renderAllLists();
}

/* ================= PLAY SONG ================= */
function playSong() {

    if (!currentList || currentList.length === 0) return;

    const song = currentList[currentIndex];
    if (!song) return;

    audio.pause();
    audio.src = song.file;
    audio.load();

    connectAudio();

    // 🔥 IMPORTANT FIX
    audioContext.resume();

    npTitle.textContent = song.title;
    npArtist.textContent = song.artist;

    const album = albums.find(a => a.songs.includes(song));
    npImage.src = album ? album.cover : "";

    audio.currentTime = 0;

    audio.play()
        .then(() => {
            playPauseBtn.textContent = "⏸";
        })
        .catch(err => {
            console.log("Play blocked:", err);
        });

    addRecent(song);
    renderAllLists();
}

/* ================= NEXT / PREV ================= */
function nextSong() {

    if (!currentList || currentList.length === 0) return;

    currentIndex++;

    if (currentIndex >= currentList.length) {
        currentIndex = 0;
    }

    playSong();
}

function prevSong() {

    if (!currentList || currentList.length === 0) return;

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = currentList.length - 1;
    }

    playSong();
}

/* ================= PLAY / PAUSE ================= */
playPauseBtn.onclick = () => {
    if (audio.paused) {
        audio.play();
        playPauseBtn.textContent = "⏸";
    } else {
        audio.pause();
        playPauseBtn.textContent = "▶";
    }
};

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

prevBtn.onclick = prevSong;
nextBtn.onclick = nextSong;

// SHUFFLE
const shuffleBtn = document.getElementById("shuffleBtn");

let isShuffled = false;
let originalList = [];

function shuffleQueue() {

    if (!isShuffled) {
        shuffleBaseList = [...currentList];
    }

    isShuffled = !isShuffled;

    if (isShuffled) {
        currentList = [...currentList]
            .sort(() => Math.random() - 0.5);
        shuffleBtn.classList.add("active");
    } else {
        currentList = [...shuffleBaseList];
        shuffleBtn.classList.remove("active");
    }

    currentIndex = 0;
    renderAllLists();
    playSong();
}

shuffleBtn.onclick = shuffleQueue;

/* ================= PROGRESS (FIXED STABLE) ================= */
audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;

    progressBar.value = (audio.currentTime / audio.duration) * 100;

    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
});

progressBar.oninput = () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
};

function formatTime(s) {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec < 10 ? "0" : ""}${sec}`;
}

/* ================= FAVORITES (FIXED SYNC) ================= */
function toggleFavorite(song) {
    const exists = favorites.find(f => f.title === song.title);

    if (exists) {
        favorites = favorites.filter(f => f.title !== song.title);
    } else {
        favorites.push(song);
    }

    renderAllLists();
}

/* ================= RECENT ================= */
function addRecent(song) {
    recent = recent.filter(s => s.title !== song.title);
    recent.unshift(song);
    if (recent.length > 10) recent.pop();
}

/* ================= RENDER ALL LISTS (IMPORTANT FIX) ================= */
function renderAllLists() {
    renderQueue();
    renderFavorites();
    renderRecent();
}

/* ================= QUEUE ================= */
function renderQueue() {
    queueList.innerHTML = "";

    currentList.forEach((song, i) => {
        const div = document.createElement("div");
        div.className = "queue-item";

        const isFav = favorites.some(f => f.title === song.title);

        div.innerHTML = `
            <span>${song.title}</span>
            <span class="heart ${isFav ? "active" : ""}">
                ${isFav ? "♥" : "♡"}
            </span>
        `;

        div.onclick = () => {
            currentIndex = i;
            playSong();
        };

        div.querySelector(".heart").onclick = (e) => {
            e.stopPropagation();
            toggleFavorite(song);
        };

        queueList.appendChild(div);
    });

    highlightActive(queueList);
}

/* ================= FAVORITES ================= */
function renderFavorites() {
    favList.innerHTML = "";

    favorites.forEach((song, i) => {
        const div = document.createElement("div");
        div.className = "queue-item";
        div.textContent = song.title;

        div.onclick = () => {
            setPlaylist(favorites, i, "fav");
        };

        favList.appendChild(div);
    });
}

/* ================= RECENT ================= */
function renderRecent() {
    recentList.innerHTML = "";

    recent.forEach((song, i) => {
        const div = document.createElement("div");
        div.className = "queue-item";
        div.textContent = song.title;

        div.onclick = () => {
            setPlaylist(recent, i, "recent");
        };

        recentList.appendChild(div);
    });
}

/* ================= ACTIVE HIGHLIGHT (GLOBAL FIX) ================= */
function highlightActive(container) {
    const items = container.querySelectorAll(".queue-item");
    items.forEach((el, i) => {
        el.classList.toggle("active", i === currentIndex);
    });
}

const wave = document.getElementById("wave");

let waveEnabled = true;

waveToggle.onchange = () => {

    waveEnabled = waveToggle.checked;

    if (!wave) return;

    if (waveEnabled) {

        wave.classList.remove("off");

        if (!audio.paused) {

            updateWaveBars();

        }

    } else {

        wave.classList.add("off");

        cancelAnimationFrame(animationId);

    }

};

/* sync when music plays */
function syncWave() {

    if (!wave || !waveEnabled) return;

    if (audio.paused) {
        wave.style.opacity = "0.3";
        wave.classList.add("off");
        cancelAnimationFrame(animationId);
    } else {
        wave.style.opacity = "1";
        wave.classList.remove("off");
        updateWaveBars();
    }

}

function updateWaveBars() {

    if (!waveEnabled || audio.paused) {
        cancelAnimationFrame(animationId);
        return;
    }

    analyser.getByteFrequencyData(dataArray);

    const spans = wave.querySelectorAll("span");

    for (let i = 0; i < spans.length; i++) {

        const value =
            dataArray[Math.floor(i * bufferLength / spans.length)];

        const height = 5 + (value / 255) * 15;

        spans[i].style.height = height + "px";
    }

    animationId = requestAnimationFrame(updateWaveBars);
}

audio.addEventListener("play", syncWave);
audio.addEventListener("pause", syncWave);

const albumGrid = document.getElementById("albumGrid");
const scrollLeft = document.getElementById("scrollLeft");
const scrollRight = document.getElementById("scrollRight");

document.querySelectorAll(".menu-item").forEach(item => {
    item.addEventListener("click", () => {

        // remove active from all
        document.querySelectorAll(".menu-item")
            .forEach(i => i.classList.remove("active"));

        // add active to clicked
        item.classList.add("active");

        const tab = item.textContent.trim();

        if (tab === "Home") {
            viewMode = "albums";
            loadAlbums();
        }

        if (tab === "Artists") {
            viewMode = "artists";
            renderArtists();
        }

        if (tab === "Library") {
            viewMode = "library";
            renderLibrary();
        }

        if (tab === "Profile") {
            viewMode = "profile";
            renderProfile();
        }
    });
});

/* ================= SEARCH WORKING ================= */

const searchBar = document.getElementById("searchInput");

searchBar.addEventListener("input", () => {

    const value = searchBar.value.toLowerCase();

    searchResults.innerHTML = "";

    if (value.trim() === "") {
        searchResults.classList.remove("active");
        return;
    }

    let found = [];

    albums.forEach(album => {

        album.songs.forEach(song => {

            if (
                song.title.toLowerCase().includes(value) ||
                song.artist.toLowerCase().includes(value)
            ) {
                found.push(song);
            }

        });

    });

    if (found.length === 0) {

        searchResults.innerHTML = `
            <div class="search-item">
                No results found
            </div>
        `;

    } else {

        found.forEach(song => {

            const div = document.createElement("div");

            div.className = "search-item";

            div.innerHTML = `
                <strong>${song.title}</strong>
                <br>
                <small>${song.artist}</small>
            `;

            div.onclick = () => {

                setPlaylist(found, found.indexOf(song), "search");

                searchResults.classList.remove("active");

                searchBar.value = "";
            };

            searchResults.appendChild(div);

        });

    }

    searchResults.classList.add("active");

});

/* CLOSE SEARCH WHEN CLICK OUTSIDE */

document.addEventListener("click", (e) => {

    if (
        !searchResults.contains(e.target) &&
        !searchBar.contains(e.target)
    ) {
        searchResults.classList.remove("active");
    }

});

/* ================= NOTIFICATIONS ================= */

const notifBtn = document.getElementById("notifBtn");
const notifPanel = document.getElementById("notifPanel");

notifBtn.onclick = () => {
    notifPanel.classList.toggle("active");
};

/* ================= PROFILE COLLAPSIBLE ================= */

const profileBtn = document.getElementById("profileBtn");
const profilePanel = document.getElementById("profilePanel");

profileBtn.onclick = () => {
    profilePanel.classList.toggle("active");
};

/* PROFILE ITEMS */
const profileItems = profilePanel.querySelectorAll('.profile-item');

profileItems[0].onclick = () => { // My Profile
    viewMode = "profile";
    renderProfile();
    profilePanel.classList.remove("active");
    document.querySelectorAll(".menu-item").forEach(i => i.classList.remove("active"));
};

profileItems[1].onclick = () => { // Your Playlist
    viewMode = "library";
    renderLibrary();
    profilePanel.classList.remove("active");
    document.querySelectorAll(".menu-item").forEach(i => i.classList.remove("active"));
};

profileItems[2].onclick = () => { // Account Settings
    alert("Account Settings coming soon!");
    profilePanel.classList.remove("active");
};

function handleLogout() {
    const message = "Are you sure you want to log out? Your playlist and favorites will be deleted.";
    const confirmed = confirm(message);

    if (!confirmed) {
        return;
    }

    favorites = [];
    recent = [];
    currentList = albums[0].songs;
    currentIndex = 0;
    currentSource = "queue";

    loadAlbums();
    renderAllLists();
    audio.pause();
    playPauseBtn.textContent = "▶";
    npTitle.textContent = "Not Playing";
    npArtist.textContent = "—";
    npImage.src = "";

    alert("You have been logged out. Your playlist and favorites have been cleared.");
}

profileItems[3].onclick = () => { // Logout
    handleLogout();
    profilePanel.classList.remove("active");
};

/* CLOSE PANELS WHEN CLICK OUTSIDE */

document.addEventListener("click", (e) => {

    if (
        !profilePanel.contains(e.target) &&
        !profileBtn.contains(e.target)
    ) {
        profilePanel.classList.remove("active");
    }

    if (
        !notifPanel.contains(e.target) &&
        !notifBtn.contains(e.target)
    ) {
        notifPanel.classList.remove("active");
    }

    if (!settingsPanel.contains(e.target) && !settingsBtn.contains(e.target)) {
        settingsPanel.classList.remove("active");
    }

});

document.addEventListener("keydown", (e) => {

    // prevent space from scrolling page
    if (e.code === "Space") {

        e.preventDefault();

        // don't trigger when typing in input
        const tag = document.activeElement.tagName;

        if (
            tag === "INPUT" ||
            tag === "TEXTAREA"
        ) return;

        if (!audio.src) return;

        if (audio.paused) {

            audio.play();

            playPauseBtn.textContent = "⏸";

        } else {

            audio.pause();

            playPauseBtn.textContent = "▶";

        }

    }

});

function isMobile(){
    return window.innerWidth <= 768;
}

if(isMobile()){
    document.querySelector('.music-panels').style.display = 'none';
}

/* ================= INIT ================= */
loadAlbums();
renderAllLists();