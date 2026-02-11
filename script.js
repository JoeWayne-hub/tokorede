const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const response = document.getElementById('response');
const responseMessage = document.getElementById('responseMessage');

yesBtn.addEventListener('click', function() {
    responseMessage.textContent = "You've made me the happiest person! 💕 Can't wait to celebrate with you!";
    response.classList.remove('hidden');
    response.classList.add('visible');
    createConfetti();
    noBtn.style.display = 'none';
});

noBtn.addEventListener('click', function() {
    const randomX = Math.random() * (window.innerWidth - 100);
    const randomY = Math.random() * (window.innerHeight - 50);

    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
});

function createConfetti() {
    const confettiPieces = 50;

    for (let i = 0; i < confettiPieces; i++) {
        const confetti = document.createElement('div');

        confetti.style.position = 'fixed';
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-10px';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = getRandomColor();
        confetti.style.borderRadius = '50%';
        confetti.style.pointerEvents = 'none';
        confetti.style.zIndex = '1000';

        document.body.appendChild(confetti);
        animateConfetti(confetti);
    }
}

function animateConfetti(confetti) {
    const duration = Math.random() * 3 + 2;
    const startX = parseFloat(confetti.style.left);
    const endX = startX + (Math.random() - 0.5) * 300;

    let startTime = null;

    function animate(currentTime) {
        if (!startTime) startTime = currentTime;
        const elapsed = (currentTime - startTime) / 1000;
        const progress = elapsed / duration;

        if (progress < 1) {
            confetti.style.left = (startX + (endX - startX) * progress) + 'px';
            confetti.style.top = (window.innerHeight * progress) + 'px';
            confetti.style.opacity = 1 - progress;
            requestAnimationFrame(animate);
        } else {
            confetti.remove();
        }
    }

    requestAnimationFrame(animate);
}

function getRandomColor() {
    const colors = ['#FF6B6B', '#FFA500', '#FFD700', '#FF69B4', '#FF1493'];
    return colors[Math.floor(Math.random() * colors.length)];
}
