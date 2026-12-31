const gate = document.getElementById('secretGate');

function unlock() {
    if (document.getElementById('secretCode').value.trim() === '26022026') {
        gate.remove();
        document.body.classList.remove('locked');
        hearts(45);
    } else {
        document.getElementById('gateError').textContent =
            'Oops! Try our special date again ❤️';
    }
}

document.getElementById('unlockBtn').addEventListener('click', unlock);
document.getElementById('secretCode').addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        unlock();
    }
});

const images = [
    'images/photo14.jpg',
    'images/photo02.jpg',
    'images/photo03.jpg',
    'images/photo04.jpg',
    'images/photo05.jpg',
    'images/photo06.jpg',
    'images/photo07.jpg',
    'images/photo08.jpg',
    'images/photo09.jpg',
    'images/photo10.jpg',
    'images/photo11.jpg',
    'images/photo12.jpg',
    'images/photo13.jpg',
    'images/photo01.jpg',
    'images/photo15.jpg',
    'images/photo16.jpg',
    'images/photo17.jpg'
];

const captions = [
    'The beginning of beautiful moments',
    'Little hearts, big memories',
    'Our moonlit moments',
    'A walk worth remembering',
    'Together in every frame',
    'Black & white magic',
    'A beautiful smile',
    'The warmest moments',
    'Just us, being us',
    'Little moonlight memories',
    'Another page in our story',
    'The comfort of a hug',
    'A moment in your eyes',
    'One of my favorite frames',
    'Our superhero moment',
    'A secret little memory',
    'Forever close'
];

document.getElementById('featureImg').src = images[8];

const gallery = document.getElementById('gallery');

images.forEach((src, index) => {
    const card = document.createElement('button');
    card.className = 'photo';
    card.style.setProperty('--rot', ((index % 5) - 2) * 1.7 + 'deg');
    card.setAttribute('aria-label', 'Open memory ' + (index + 1));

    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Memory ' + (index + 1);
    img.loading = 'lazy';

    const paragraph = document.createElement('p');
    paragraph.textContent = captions[index] + ' ♡';

    card.append(img, paragraph);
    card.addEventListener('click', () => {
        document.getElementById('modalImg').src = src;
        document.getElementById('modal').classList.add('show');
    });

    gallery.append(card);
});

const modal = document.getElementById('modal');

function closeModal() {
    modal.classList.remove('show');
}

document.getElementById('closeModal').addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closeModal();
    }
});

function updateClock() {
    const now = new Date();
    const elapsed = Math.max(
        0,
        Math.floor((now - new Date(2026, 1, 26)) / 1000)
    );

    document.getElementById('days').textContent = Math.floor(elapsed / 86400);
    document.getElementById('hours').textContent = Math.floor(elapsed / 3600) % 24;
    document.getElementById('mins').textContent = Math.floor(elapsed / 60) % 60;
    document.getElementById('secs').textContent = elapsed % 60;

    function diff(target) {
        const difference = target - now;

        if (difference <= 0) {
            return null;
        }

        const days = Math.floor(difference / 86400000);
        const hours = Math.floor(difference / 3600000) % 24;
        const minutes = Math.floor(difference / 60000) % 60;
        const seconds = Math.floor(difference / 1000) % 60;

        return `${days}d ${hours}h ${minutes}m ${seconds}s`;
    }

    document.getElementById('newyear').textContent =
        diff(new Date(2027, 0, 1)) || 'Happy New Year 2027! ✨';

    document.getElementById('anniversary').textContent =
        diff(new Date(2027, 1, 26)) || 'Our first anniversary has arrived! ❤️';
}

updateClock();
setInterval(updateClock, 1000);

document.getElementById('openLetter').addEventListener('click', () => {
    const letter = document.getElementById('letterBody');
    letter.hidden = !letter.hidden;

    if (!letter.hidden) {
        letter.scrollIntoView({ behavior: 'smooth', block: 'start' });
        hearts(15);
    }
});

const gifts = [
    'You make ordinary moments special. ❤️',
    'Your smile is one of my favorite sights. 🌷',
    'I want to make many more memories with you. 📸',
    'Thank you for being part of my life. 🫂',
    'Here’s to another beautiful chapter of us. ♾️'
];

gifts.forEach((text, index) => {
    const button = document.createElement('button');
    button.className = 'gift';
    button.innerHTML =
        '<span class="emoji">🎁</span><span>Surprise ' + (index + 1) + '</span>';

    button.addEventListener('click', () => {
        button.classList.add('revealed');
        button.textContent = text;
        hearts(9);
    });

    document.getElementById('gifts').append(button);
});

function hearts(count) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    for (let index = 0; index < count; index++) {
        const spark = document.createElement('span');
        spark.className = 'spark';
        spark.textContent = ['♥', '✦', '♡', '✨'][index % 4];
        spark.style.left = Math.random() * 100 + 'vw';
        spark.style.fontSize = (12 + Math.random() * 23) + 'px';
        spark.style.animationDuration = (2 + Math.random() * 4) + 's';
        spark.style.animationDelay = Math.random() * 1.3 + 's';
        document.body.append(spark);
        setTimeout(() => spark.remove(), 7500);
    }
}

function finale(message) {
    document.getElementById('finalResponse').textContent =
        message + ' Lucky ♥ Itisha';
    hearts(120);
}

document.getElementById('wishBtn').addEventListener('click', () => {
    const wish = document.getElementById('wish').value.trim();

    document.getElementById('wishResult').textContent =
        wish ? 'Your wish is with the stars now ✨' : 'Pehle apni wish likho 💗';

    if (wish) {
        hearts(35);
    }
});

const audio = document.getElementById('audio');
const musicButton = document.getElementById('musicBtn');

musicButton.addEventListener('click', async () => {
    if (audio.paused) {
        try {
            await audio.play();
            musicButton.textContent = '⏸ Pause Khat';
        } catch (error) {
            musicButton.textContent = '🎵 Add song/khat.mp3 first';
            alert(
                'Please put your MP3 in the song folder and name it khat.mp3.'
            );
        }
    } else {
        audio.pause();
        musicButton.textContent = '▶ Play Khat';
    }
});
