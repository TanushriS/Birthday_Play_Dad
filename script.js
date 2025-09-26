document.addEventListener('DOMContentLoaded', () => {
    // --- CUSTOMIZE YOUR DETAILS HERE ---
    const secretPassword = "Ponda"; // Change this to your secret password
    const finalMessage = "Happy Birthday to the first man I ever loved. Looking back at my life, every happy memory has you in it. You were the one who taught me to be brave, to be kind, and to never settle for less than I deserve.You’ve always been my silent strength. You never said much, but your actions always spoke the loudest. Thank you for every sacrifice you made without a word, for every dream you put aside for my dreams.You are my hero, not for any one big thing, but for a million little things you do every day. Your love is my greatest comfort and your faith in me is my biggest strength.Today, I just wish for you to be as happy as you’ve made me my whole life. May your day be filled with all the joy you bring to others.I love you more than words can say. Thank you for being my Papa.";
    // ------------------------------------

    const pages = document.querySelectorAll('.page');
    const passwordInput = document.getElementById('password-input');
    const passwordBtn = document.getElementById('password-btn');
    const readyBtn = document.getElementById('ready-btn');
    const musicBtn = document.getElementById('music-btn');
    const lightsOnBtn = document.getElementById('lights-on-btn');
    const countdownText = document.getElementById('countdown-text');
    const wishYesBtn = document.getElementById('wish-yes-btn');
    const wishNoBtn = document.getElementById('wish-no-btn');
    const wishMadeBtn = document.getElementById('wish-made-btn');
    const blowCandleBtn = document.getElementById('blow-candle-btn');
    const birthdayAudio = document.getElementById('birthdayAudio');

    // --- UPGRADE 1: Interactive Candle Logic ---
const micStatus = document.getElementById('mic-status');
const micFallbackBtn = document.getElementById('mic-fallback-btn');
const flame = document.getElementById('flame');
const smoke = document.getElementById('smoke');
let audioContext;
let analyser;

function blowOutCandle() {
    if (audioContext) audioContext.close(); // Stop listening
    flame.style.opacity = '0';
    smoke.style.transition = 'all 2s ease-out';
    smoke.style.opacity = '0.7';
    smoke.style.transform = 'translateX(-50%) translateY(-50px) scale(2)';

    setTimeout(() => {
        showPage('page-final');
        startFinalReveal();
    }, 1500); // Wait for smoke to animate
}

micFallbackBtn.addEventListener('click', blowOutCandle);

// This function is called when the candle page is shown
function setupMicrophone() {
    navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
            micStatus.textContent = "Listening... now blow!";
            audioContext = new (window.AudioContext || window.webkitAudioContext)();
            analyser = audioContext.createAnalyser();
            const microphone = audioContext.createMediaStreamSource(stream);
            microphone.connect(analyser);
            analyser.fftSize = 512;
            const bufferLength = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);

            function detectBlow() {
                analyser.getByteFrequencyData(dataArray);
                let sum = dataArray.reduce((a, b) => a + b, 0);
                let average = sum / bufferLength;

                // Threshold for 'blow' sound. You might need to tweak this value.
                if (average > 50) { 
                    blowOutCandle();
                } else {
                    requestAnimationFrame(detectBlow);
                }
            }
            detectBlow();
        })
        .catch(err => {
            console.error("Microphone access denied:", err);
            micStatus.textContent = "Microphone access denied!";
            micFallbackBtn.classList.remove('hidden');
        });
}

// Modify the button clicks that lead to the candle page
wishYesBtn.addEventListener('click', () => {
    showPage('page-candle');
    setupMicrophone();
});
wishMadeBtn.addEventListener('click', () => {
    showPage('page-candle');
    setupMicrophone();
});

// REMOVE the old blowCandleBtn listener
// blowCandleBtn.addEventListener('click', () => { ... });

    // Function to switch between pages
    function showPage(pageId) {
        pages.forEach(page => {
            page.classList.remove('active');
        });
        document.getElementById(pageId).classList.add('active');
    }

    // 1. Password Check
    passwordBtn.addEventListener('click', () => {
        if (passwordInput.value === secretPassword) {
            showPage('page-ready');
        } else {
            alert('Oops! Wrong password. Try again.');
        }
    });

    // 2. Ready for celebration
    readyBtn.addEventListener('click', () => showPage('page-music'));

    // 3. Start the music
    musicBtn.addEventListener('click', () => {
        birthdayAudio.play();
        showPage('page-darkness');
        document.body.classList.add('dark-mode');
    });

    // 4. Turn on the lights
    
const lightSwitch = document.getElementById('light-switch');
lightSwitch.addEventListener('click', () => {
    document.body.classList.remove('dark-mode');
    showPage('page-countdown');
    startCountdown();
});

    // 5. Countdown
    function startCountdown() {
        let count = 3;
        countdownText.textContent = count;
        const interval = setInterval(() => {
            count--;
            if (count > 0) {
                countdownText.textContent = count;
            } else {
                clearInterval(interval);
                showPage('page-ask-wish');
            }
        }, 1000);
    }
    
    // 6. Ask about wish
    wishYesBtn.addEventListener('click', () => showPage('page-candle'));
    wishNoBtn.addEventListener('click', () => showPage('page-make-wish'));

    // 7. Made a wish
    wishMadeBtn.addEventListener('click', () => showPage('page-candle'));
    
    // // 8. Blow the candle
    // blowCandleBtn.addEventListener('click', () => {
    //     showPage('page-final');
    //     startFinalReveal();
    // });

    // 9 & 10. Final Reveal
// This is the complete function for the final page
function startFinalReveal() {
    // 1. Typing effect logic
    let i = 0;
    const speed = 70; // typing speed
    const finalMessageElem = document.getElementById('final-message');
    function typeWriter() {
        if (i < finalMessage.length) {
            finalMessageElem.innerHTML += finalMessage.charAt(i);
            i++;
            setTimeout(typeWriter, speed);
        }
    }
    typeWriter();

    // 2. Confetti setup logic
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let confetti = [];
    const confettiCount = 300; // Initial falling confetti
    const colors = ['#fbc531', '#e53935', '#1e88e5', '#43a047', '#d81b60', '#5e35b1'];

    // Create the initial batch of falling confetti
    for (let i = 0; i < confettiCount; i++) {
        confetti.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            radius: Math.random() * 5 + 2,
            color: colors[Math.floor(Math.random() * colors.length)],
            speed: Math.random() * 3 + 1.5
        });
    }

    // 3. New function for creating bursts on click
    function createConfettiBurst(x, y) {
        for (let i = 0; i < 50; i++) { // Create a burst of 50 particles
            confetti.push({
                x: x,
                y: y,
                radius: Math.random() * 3 + 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                speed: Math.random() * 5 + 2,
                angle: Math.random() * Math.PI * 2, // Fly out in all directions
                friction: 0.95, // Slow down over time
                gravity: 0.1
            });
        }
    }

    // Add the click listener to the canvas for bursts
    canvas.addEventListener('click', (e) => {
        createConfettiBurst(e.clientX, e.clientY);
    });

    // 4. The NEW, upgraded animateConfetti function
    function animateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = confetti.length - 1; i >= 0; i--) {
            let p = confetti[i];
            
            // Check if it's a burst particle (has an 'angle')
            if (p.angle) { 
                p.x += Math.cos(p.angle) * p.speed;
                p.y += Math.sin(p.angle) * p.speed + p.gravity;
                p.speed *= p.friction;
                p.gravity += 0.05;

                // Remove burst particles that have slowed down
                if (p.speed < 0.5) {
                    confetti.splice(i, 1);
                }
            } else { // This is a regular falling particle
                p.y += p.speed;
                // Reset falling particles that go off-screen
                if (p.y > canvas.height) {
                    p.x = Math.random() * canvas.width;
                    p.y = -20;
                }
            }
            // Draw the particle
            ctx.beginPath();
            ctx.fillStyle = p.color;
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fill();
        }
        requestAnimationFrame(animateConfetti);
    }
    
    // Start the animation loop!
    animateConfetti();


        
    }

});
