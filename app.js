document.addEventListener('DOMContentLoaded', () => {
    const inputView = document.getElementById('input-view');
    const loadingView = document.getElementById('loading-view');
    const resultsView = document.getElementById('results-view');
    const cardsContainer = document.getElementById('cards-container');
    const analyzeBtn = document.getElementById('analyze-btn');
    const resetBtn = document.getElementById('reset-btn');
    const moodInput = document.getElementById('mood-input');

    // Select elements
    const genreSelect = document.getElementById('genre-select');
    const focusSelect = document.getElementById('focus-select');
    const activitySelect = document.getElementById('activity-select');

    let currentAudio = null;
    let playingCard = null;

    const songDatabase = {
        lofi: [
            { title: "Snowman", artist: "WYS", match: "%98 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
            { title: "Close Your Eyes", artist: "Burbank", match: "%95 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
            { title: "Night Owls", artist: "Birocratic", match: "%90 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
            { title: "Coffee", artist: "Killedmyself", match: "%88 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
        ],
        electronic: [
            { title: "Midnight City", artist: "M83", match: "%99 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
            { title: "Nightcall", artist: "Kavinsky", match: "%94 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
            { title: "Harder, Better", artist: "Daft Punk", match: "%89 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
            { title: "Faded", artist: "Alan Walker", match: "%85 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" }
        ],
        jazz: [
            { title: "Take Five", artist: "Dave Brubeck", match: "%97 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3" },
            { title: "So What", artist: "Miles Davis", match: "%92 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3" },
            { title: "Blue Train", artist: "John Coltrane", match: "%89 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-11.mp3" },
            { title: "Feeling Good", artist: "Nina Simone", match: "%84 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3" }
        ],
        ambient: [
            { title: "Weightless", artist: "Marconi Union", match: "%99 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-13.mp3" },
            { title: "Avril 14th", artist: "Aphex Twin", match: "%91 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-14.mp3" },
            { title: "Treefingers", artist: "Radiohead", match: "%88 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3" },
            { title: "To Heal", artist: "Underworld", match: "%85 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-16.mp3" }
        ],
        acoustic: [
            { title: "Blackbird", artist: "The Beatles", match: "%95 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
            { title: "Fast Car", artist: "Tracy Chapman", match: "%92 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
            { title: "Fire and Rain", artist: "James Taylor", match: "%89 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" },
            { title: "Landslide", artist: "Fleetwood Mac", match: "%86 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3" }
        ],
        default: [
            { title: "Space Song", artist: "Beach House", match: "%96 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3" },
            { title: "Daydreaming", artist: "Radiohead", match: "%94 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3" },
            { title: "Goth", artist: "Sidewalks and Skeletons", match: "%91 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3" },
            { title: "Inside Out", artist: "Duster", match: "%87 Eşleşme", previewUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3" }
        ]
    };

    analyzeBtn.addEventListener('click', () => {
        const text = moodInput.value.trim();
        if (!text) {
            moodInput.focus();
            return;
        }

        // Hide input view with transition
        inputView.style.opacity = '0';

        setTimeout(() => {
            inputView.style.display = 'none';

            // Show loading with animation
            loadingView.style.display = 'flex';
            loadingView.style.opacity = '0';

            requestAnimationFrame(() => {
                loadingView.style.transition = 'opacity 0.6s ease';
                loadingView.style.opacity = '1';
            });

            // Simulate LLM Processing time (3.5 seconds)
            setTimeout(() => {

                loadingView.style.opacity = '0';

                setTimeout(() => {
                    loadingView.style.display = 'none';

                    resultsView.style.display = 'flex';
                    resultsView.style.opacity = '0';

                    requestAnimationFrame(() => {
                        resultsView.style.transition = 'opacity 0.6s ease';
                        resultsView.style.opacity = '1';

                        const genre = genreSelect.value;
                        const activity = activitySelect.value;
                        let activeList = songDatabase.default;

                        if (genre && songDatabase[genre]) {
                            activeList = songDatabase[genre];
                        } else if (activity === 'sleep' || activity === 'rain') {
                            activeList = songDatabase.ambient;
                        } else if (activity === 'focus') {
                            activeList = songDatabase.lofi;
                        }

                        renderCards(activeList);
                    });

                }, 600); // Wait for loading fade out
            }, 3500); // Simulate API call duration
        }, 500); // Wait for input fade out

        // Set initial animation properties for elements
        inputView.style.transition = 'opacity 0.5s ease';
    });

    resetBtn.addEventListener('click', () => {
        if (currentAudio) {
            currentAudio.pause();
            currentAudio = null;
        }
        if (playingCard) {
            playingCard.classList.remove('playing');
            playingCard = null;
        }
        resultsView.style.opacity = '0';

        setTimeout(() => {
            resultsView.style.display = 'none';
            cardsContainer.innerHTML = '';
            moodInput.value = '';

            genreSelect.value = '';
            focusSelect.value = '';
            activitySelect.value = '';

            inputView.style.display = 'flex';
            inputView.style.opacity = '0';

            requestAnimationFrame(() => {
                inputView.style.opacity = '1';
            });

        }, 600);
    });

    function renderCards(suggestions) {
        cardsContainer.innerHTML = '';
        suggestions.forEach((song, index) => {
            const card = document.createElement('div');
            card.className = 'song-card';

            card.innerHTML = `
        <div class="album-art">
          <svg viewBox="0 0 24 24"><use href="#music-icon"></use></svg>
        </div>
        <div class="song-info">
          <div class="song-title">${song.title}</div>
          <div class="song-artist">${song.artist}</div>
        </div>
        <div class="sentiment-match">${song.match}</div>
      `;

            cardsContainer.appendChild(card);

            // Add click event for audio playback
            card.addEventListener('click', () => {
                // If it's the same audio and it's playing, pause it
                if (currentAudio && currentAudio.src === song.previewUrl) {
                    if (!currentAudio.paused) {
                        currentAudio.pause();
                        card.classList.remove('playing');
                    } else {
                        currentAudio.play();
                        card.classList.add('playing');
                    }
                } else {
                    // Otherwise stop current audio and play new one
                    if (currentAudio) {
                        currentAudio.pause();
                    }
                    if (playingCard) {
                        playingCard.classList.remove('playing');
                    }

                    currentAudio = new Audio(song.previewUrl);
                    currentAudio.play();

                    card.classList.add('playing');
                    playingCard = card;

                    // Remove playing class when audio ends
                    currentAudio.addEventListener('ended', () => {
                        card.classList.remove('playing');
                        playingCard = null;
                    });
                }
            });

            // Apply staggering effect
            setTimeout(() => {
                card.classList.add('visible');
            }, 100 + (index * 150));
        });
    }
});
