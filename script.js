// ==========================================
// 1. WELCOME OVERLAY & MUSIC
// ==========================================
const welcomeOverlay = document.getElementById('welcome-overlay');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const icon = musicToggle.querySelector('i');
let isMusicPlaying = false;

// Stop scrolling while overlay is active
document.body.style.overflow = "hidden";

const startExperience = () => {
    welcomeOverlay.classList.add('hidden');
    document.body.style.overflow = "auto";
    
    // Play the background music right when they tap
    if (!isMusicPlaying) {
        bgMusic.play().then(() => {
            isMusicPlaying = true;
            musicToggle.classList.add('playing');
            icon.className = 'fas fa-music';
        }).catch(err => console.log("Audio play failed:", err));
    }
};

// A simple, pure click event is universally trusted by mobile browsers 
// to unlock audio. We remove touchstart to avoid preventDefault() 
// blocking the native browser gesture validation on Android.
welcomeOverlay.addEventListener('click', startExperience, { once: true });

musicToggle.addEventListener('click', (e) => {
    e.stopPropagation(); // prevent body click override
    if (isMusicPlaying) {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        icon.className = 'fas fa-music';
    } else {
        bgMusic.play();
        musicToggle.classList.add('playing');
        icon.className = 'fas fa-music';
    }
    isMusicPlaying = !isMusicPlaying;
});

// ==========================================
// 2. SCROLL REVEAL (Intersection Observer)
// ==========================================
const reveals = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 100; // Trigger point

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        }
    }
};

window.addEventListener('scroll', revealOnScroll);
// Trigger once on load
revealOnScroll();

// ==========================================
// 3. MEMORY GALLERY LIGHTBOX
// ==========================================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const captionText = document.getElementById('lightbox-caption');
const galleryItems = document.querySelectorAll('.gallery-item');
const closeLightbox = document.querySelector('.close-lightbox');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const cap = item.querySelector('.caption').innerText;
        lightbox.style.display = "block";
        lightboxImg.src = img.src;
        captionText.innerHTML = cap;
    });
});

closeLightbox.addEventListener('click', () => {
    lightbox.style.display = "none";
});

// Close when clicking outside image
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});

// ==========================================
// 4. TYPEWRITER EFFECT FOR LOVE NOTES
// ==========================================
const typewriterTextElement = document.getElementById('typewriter-text');
const messages = [
    "I love the way you smile.",
    "Every moment with you is magic.",
    "You are my today and all of my tomorrows.",
    "I fall in love with you more every single day.",
    "Thank you for being my safe place."
];
let msgIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 100;

function typeWriter() {
    const currentMessage = messages[msgIndex];
    
    if (isDeleting) {
        typewriterTextElement.textContent = currentMessage.substring(0, charIndex - 1);
        charIndex--;
        typingDelay = 50; // delete faster
    } else {
        typewriterTextElement.textContent = currentMessage.substring(0, charIndex + 1);
        charIndex++;
        typingDelay = 100;
    }

    if (!isDeleting && charIndex === currentMessage.length) {
        isDeleting = true;
        typingDelay = 1500; // Pause at end of sentence
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        msgIndex = (msgIndex + 1) % messages.length;
        typingDelay = 500; // Pause before new typing
    }

    setTimeout(typeWriter, typingDelay);
}

// Start typewriter when notes section is visible
const notesObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
        setTimeout(typeWriter, 500);
        notesObserver.disconnect(); // Run only once
    }
});
notesObserver.observe(document.getElementById('notes'));


// ==========================================
// 5. INTERACTIVE TRICKY BUTTON (Do you love me?)
// ==========================================
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const sweetMessage = document.getElementById('sweetMessage');

// For desktop hover and mobile touch
const escapeAction = () => {
    // Only escape if window width is > 768px (Desktop). 
    // On mobile, jumping buttons can be frustrating, but we'll implement a smaller jump
    const isMobile = window.innerWidth <= 768;
    
    const maxShiftX = isMobile ? 100 : 300;
    const maxShiftY = isMobile ? 100 : 300;
    
    const randomX = Math.floor(Math.random() * maxShiftX * 2) - maxShiftX;
    const randomY = Math.floor(Math.random() * maxShiftY * 2) - maxShiftY;
    
    noBtn.style.position = 'absolute';
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
};

noBtn.addEventListener('mouseover', escapeAction);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Prevent click
    escapeAction();
});
noBtn.addEventListener('click', (e) => {
    e.preventDefault(); 
    // Just in case they manage to click it
    alert("Nice try, but you can't click NO! 😉");
});

yesBtn.addEventListener('click', () => {
    sweetMessage.classList.add('show');
    generateQuickConfetti();
});


// ==========================================
// 6. FINAL SURPRISE CONFETTI
// ==========================================
const confettiBtn = document.getElementById('confettiBtn');

confettiBtn.addEventListener('click', () => {
    // Using canvas-confetti library loaded in index.html
    var duration = 3 * 1000;
    var animationEnd = Date.now() + duration;
    var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    var interval = setInterval(function() {
        var timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        var particleCount = 50 * (timeLeft / duration);
        confetti(Object.assign({}, defaults, { particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
        }));
        confetti(Object.assign({}, defaults, { particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
        }));
    }, 250);
});

function generateQuickConfetti() {
    confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
    });
}

// ==========================================
// 7. COUNTDOWN TIMER TO APRIL 1ST
// ==========================================
const countDownDate = new Date(`April 1, ${new Date().getFullYear()} 00:00:00`).getTime();

const updateCountdown = setInterval(function() {
    const now = new Date().getTime();
    let distance = countDownDate - now;

    // If April 1st has passed this year, set for next year
    if (distance < 0) {
        const nextYear = new Date().getFullYear() + 1;
        const nextDate = new Date(`April 1, ${nextYear} 00:00:00`).getTime();
        distance = nextDate - now;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("c-days").innerHTML = days.toString().padStart(2, '0');
    document.getElementById("c-hours").innerHTML = hours.toString().padStart(2, '0');
    document.getElementById("c-minutes").innerHTML = minutes.toString().padStart(2, '0');
    document.getElementById("c-seconds").innerHTML = seconds.toString().padStart(2, '0');
}, 1000);

// ==========================================
// 8. FLOATING HEARTS GENERATOR
// ==========================================
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    
    // Heart symbols
    const hearts = ['❤️', '💖', '💕', '💗', '💓'];
    heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];
    
    // Randomize starting state
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 4 + 's'; // 4s to 7s
    heart.style.fontSize = Math.random() * 20 + 10 + 'px'; // 10px to 30px
    
    document.getElementById('hearts-container').appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Create a new heart every 500ms
setInterval(createHeart, 500);

// ==========================================
// 9. SURPRISE VIDEO MODAL
// ==========================================
const surpriseVideoBtn = document.getElementById('surpriseVideoBtn');
const videoLightbox = document.getElementById('video-lightbox');
const surpriseVideo = document.getElementById('surprise-video');
const closeVideo = document.getElementById('close-video');
let musicWasPlayingBeforeVideo = false;

if (surpriseVideoBtn) {
    surpriseVideoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        videoLightbox.style.display = "block";
        
        musicWasPlayingBeforeVideo = isMusicPlaying;
        if (isMusicPlaying) {
            bgMusic.pause();
            isMusicPlaying = false;
            musicToggle.classList.remove('playing');
            icon.className = 'fas fa-music';
        }
        surpriseVideo.play();
    });
}

// Ensure background music stops if user manually plays the video
surpriseVideo.addEventListener('play', () => {
    if (isMusicPlaying) {
        musicWasPlayingBeforeVideo = true;
        bgMusic.pause();
        isMusicPlaying = false;
        musicToggle.classList.remove('playing');
        icon.className = 'fas fa-music';
    }
});

const closeVideoModal = () => {
    videoLightbox.style.display = "none";
    surpriseVideo.pause();
    surpriseVideo.currentTime = 0; // reset video
    
    // Resume background music if it was previously enabled
    if (musicWasPlayingBeforeVideo) {
        bgMusic.play().catch(() => {});
        isMusicPlaying = true;
        musicToggle.classList.add('playing');
        musicWasPlayingBeforeVideo = false;
    }
    
    // Return to the top/landing page
    window.scrollTo({ top: 0, behavior: 'smooth' });
};

closeVideo.addEventListener('click', closeVideoModal);

// Close when clicking outside the video
videoLightbox.addEventListener('click', (e) => {
    if (e.target === videoLightbox) {
        closeVideoModal();
    }
});

// Auto close and return to landing page when video finishes
surpriseVideo.addEventListener('ended', () => {
    closeVideoModal();
});
