document.addEventListener('DOMContentLoaded', () => {
    // 1. Loader dismissal
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500);
        }, 1500);
    });

    // 2. Countdown Timer
    // Set the date we're counting down to (May 24, 2026)
    const countDownDate = new Date("May 24, 2026 17:00:00").getTime();

    const countdownFunction = setInterval(function() {
        const now = new Date().getTime();
        const distance = countDownDate - now;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerHTML = String(days).padStart(2, '0');
        document.getElementById("hours").innerHTML = String(hours).padStart(2, '0');
        document.getElementById("minutes").innerHTML = String(minutes).padStart(2, '0');
        document.getElementById("seconds").innerHTML = String(seconds).padStart(2, '0');

        if (distance < 0) {
            clearInterval(countdownFunction);
            document.querySelector(".countdown-container").innerHTML = "<h3>¡Llegó el día esperado!</h3>";
        }
    }, 1000);

    // 3. Fade-in on scroll
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('active');
            appearOnScroll.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 4. Reveal Action
    const btnReveal = document.getElementById('btn-reveal');
    const revealBox = document.getElementById('reveal-box');
    const revealResult = document.getElementById('reveal-result');
    const revealHint = document.querySelector('.hint');

    let isRevealed = false;

    const handleReveal = () => {
        if (isRevealed) return;
        isRevealed = true;

        // Animate the box
        revealBox.classList.add('reveal-active');
        revealHint.style.display = 'none';

        // Wait for box animation to finish before showing result
        setTimeout(() => {
            revealBox.style.display = 'none';
            revealResult.classList.remove('hidden');
            
            // Trigger the result animation
            setTimeout(() => {
                revealResult.classList.add('show');
            }, 100);

            // Change page theme slightly? maybe some confetti
            createConfetti('blue'); // Blue for boy
        }, 600);
        
        btnReveal.style.display = 'none';
    };

    btnReveal.addEventListener('click', handleReveal);
    revealBox.addEventListener('click', handleReveal);

    // 5. Confetti Effect (Simple pure JS approach)
    function createConfetti(color) {
        const colors = color === 'blue' ? ['#ade8f4', '#90e0ef', '#00b4d8', '#ffffff'] : ['#f8c8dc', '#d8a0b5', '#ffc2d1', '#ffffff'];
        const canvas = document.createElement('div');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '999';
        document.body.appendChild(canvas);

        for (let i = 0; i < 150; i++) {
            const confetti = document.createElement('div');
            confetti.style.position = 'absolute';
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.top = '-10px';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.borderRadius = '50%';
            confetti.style.opacity = Math.random();
            confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
            
            canvas.appendChild(confetti);

            const duration = Math.random() * 3 + 2;
            const delay = Math.random() * 2;

            confetti.animate([
                { transform: `translate(0, 0) rotate(0deg)`, top: '-10px' },
                { transform: `translate(${Math.random() * 200 - 100}px, 100vh) rotate(${Math.random() * 720}deg)`, top: '100vh' }
            ], {
                duration: duration * 1000,
                delay: delay * 1000,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                fill: 'forwards'
            });
        }

        setTimeout(() => {
            document.body.removeChild(canvas);
        }, 6000);
    }
});
