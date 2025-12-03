const ALL_IMAGES = [
    '2.jpg',
    '22.jpeg',
    '32.jpeg',
    '34.jpeg',
    '6.jpeg',
    '7.jpeg',
    '8.jpeg',
    '9.jpeg',
    'adAD.jpeg',
    'af.jpeg',
    'afs.jpeg',
    'asfa.jpeg',
    'asfgag.jpeg',
    'awfa.jpeg',
    'dark-fantasy-creature-scene.jpg',
    'download (1).jpeg',
    'download.jpeg',
    'download3.jpeg',
    'download4.jpeg',
    'download5.jpeg',
    'dsd.jpeg',
    'efe.jpeg',
    'ergs.jpeg',
    'full-shot-spooky-character-posing.jpg',
    'ghost1.jpeg',
    'ghost2.jpeg',
    'ghost3.jpeg',
    'ghost4.jpeg',
    'haunted-house-gothic-style.jpg',
    'images (1).jpeg',
    'images (2).jpeg',
    'images.jpeg',
    'nathan-wright-igpwuxZofgo-unsplash.jpg',
    'sdf.jpeg',
    'sfaf.jpeg',
    'svasv.jpeg',
    'vgedrb.jpeg',
    'view-mysterious-entity-dark-foggy-room.jpg'
];

const SHOW_COUNT = 12;

function loadImages() {
    
    const gallery = document.getElementById('gallery');
    
    gallery.innerHTML = '';
    
    const availableImages = [...ALL_IMAGES];
 
    const selectedImages = [];
    for (let i = 0; i < SHOW_COUNT && availableImages.length > 0; i++) {
        const randomIndex = Math.floor(Math.random() * availableImages.length);
        const imageName = availableImages.splice(randomIndex, 1)[0];
        selectedImages.push(imageName);
    }

    selectedImages.forEach(imageName => {
        const img = document.createElement('img');
        const timestamp = Date.now();
        const randomSeed = Math.random();
   
        img.src = `images/${imageName}?t=${timestamp}&r=${randomSeed}`;
        img.alt = `Scary Ghost`;

        img.loading = 'lazy';

        img.onerror = function() {
            console.warn(`Failed to load: ${imageName}`);
            this.style.display = 'none';
        };
        
        gallery.appendChild(img);
    });
}

const audio = document.getElementById('horrorAudio');
const splashScreen = document.getElementById('splashScreen');
const enterButton = document.getElementById('enterButton');

function playAudio() {
    console.log('Attempting to play audio...');
    
    audio.volume = 0.7;
    
    audio.play()
        .then(() => {
            console.log('Audio is playing successfully!');
        })
        .catch(error => {
            console.error('Audio playback failed:', error);
        });
}

audio.addEventListener('loadeddata', () => {
    console.log('Audio file loaded successfully');
});

audio.addEventListener('error', (e) => {
    console.error('Audio loading error:', e);
    console.error('Check if file exists at: sounds/horror-ambient.wav');
});

enterButton.addEventListener('click', () => {
    playAudio();
    
    splashScreen.classList.add('hidden');
    
    setTimeout(() => {
        splashScreen.style.display = 'none';
        loadImages();
    }, 500);
});

setInterval(() => {
    if (splashScreen.style.display === 'none') {
        loadImages();
    }
}, 3000);
