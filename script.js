// Sample songs data (replace with your own)
const songs = [
    { title: 'Rock Song 1', artist: 'Artist A', genre: 'rock', src: 'audio/rock-song1.mp3' },
    { title: 'Pop Song 1', artist: 'Artist B', genre: 'pop', src: 'audio/pop-song1.mp3' },
    { title: 'Jazz Song 1', artist: 'Artist C', genre: 'jazz', src: 'audio/jazz-song1.mp3' },
    { title: 'Rock Song 2', artist: 'Artist A', genre: 'rock', src: 'audio/rock-song2.mp3' },
    // Add more songs here
];

let currentSongIndex = 0;
const audio = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const volumeSlider = document.getElementById('volumeSlider');
const progressBar = document.getElementById('progressBar');
const currentSongDisplay = document.getElementById('currentSong');
const playlistUl = document.getElementById('playlist');
const searchInput = document.getElementById('searchInput');
const categorySelect = document.getElementById('categorySelect');

// Function to load and display playlist
function loadPlaylist(filteredSongs = songs) {
    playlistUl.innerHTML = '';
    filteredSongs.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = `${song.title} - ${song.artist} (${song.genre})`;
        li.addEventListener('click', () => playSong(index, filteredSongs));
        playlistUl.appendChild(li);
    });
    highlightCurrentSong();
}

// Function to play a song
function playSong(index, songList = songs) {
    currentSongIndex = index;
    const song = songList[currentSongIndex];
    audio.src = song.src;
    audio.play();
    playPauseBtn.textContent = 'Pause';
    currentSongDisplay.textContent = `${song.title} - ${song.artist}`;
    highlightCurrentSong();
}

// Highlight current song in playlist
function highlightCurrentSong() {
    const lis = playlistUl.querySelectorAll('li');
    lis.forEach((li, i) => {
        li.classList.toggle('active', i === currentSongIndex);
    });
}

// Play/Pause toggle
playPauseBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playPauseBtn.textContent = 'Pause';
    } else {
        audio.pause();
        playPauseBtn.textContent = 'Play';
    }
});

// Previous song
prevBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    playSong(currentSongIndex);
});

// Next song
nextBtn.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    playSong(currentSongIndex);
});

// Volume control
volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
});

// Progress bar update
audio.addEventListener('timeupdate', () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = `${progress}%`;
});

// Auto-play next on end
audio.addEventListener('ended', () => {
    nextBtn.click();
});

// Search functionality
searchInput.addEventListener('input', () => {
    filterPlaylist();
});

// Category filter
categorySelect.addEventListener('change', () => {
    filterPlaylist();
});

// Combined filter function
function filterPlaylist() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedGenre = categorySelect.value;
    
    const filtered = songs.filter(song => {
        const matchesSearch = song.title.toLowerCase().includes(searchTerm) || song.artist.toLowerCase().includes(searchTerm);
        const matchesGenre = selectedGenre === 'all' || song.genre === selectedGenre;
        return matchesSearch && matchesGenre;
    });
    
    loadPlaylist(filtered);
    // Reset current song if filtered list is empty or current index out of bounds
    if (filtered.length === 0) {
        audio.pause();
        currentSongDisplay.textContent = 'No songs found';
    } else if (currentSongIndex >= filtered.length) {
        currentSongIndex = 0;
        playSong(0, filtered);
    }
}

// Initial load
loadPlaylist();