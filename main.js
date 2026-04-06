// -------------------------------------------------------------------------- //
//                       Countdown Timer Logic                                //
// -------------------------------------------------------------------------- //
const eventDate = new Date('May 15, 2026 16:00:00').getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = eventDate - now;

    if (distance < 0) {
        document.querySelector('.countdown-container').innerHTML = "<h3>¡El evento ha comenzado!</h3>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = days.toString().padStart(2, '0');
    document.getElementById('hours').innerText = hours.toString().padStart(2, '0');
    document.getElementById('minutes').innerText = minutes.toString().padStart(2, '0');
    document.getElementById('seconds').innerText = seconds.toString().padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// -------------------------------------------------------------------------- //
//                       Scroll Reveal Animation                              //
// -------------------------------------------------------------------------- //
const revealElements = document.querySelectorAll('[data-reveal]');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(el => revealObserver.observe(el));

// -------------------------------------------------------------------------- //
//                       RSVP Form Handling                                   //
// -------------------------------------------------------------------------- //
const rsvpForm = document.getElementById('rsvp-form');
const statusMsg = document.getElementById('rsvp-status');

if (rsvpForm) {
    rsvpForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const submitBtn = rsvpForm.querySelector('button');
        const originalText = submitBtn.innerText;
        
        // Disable button and show loading
        submitBtn.disabled = true;
        submitBtn.innerText = 'Enviando...';
        
        // Simulate API call
        setTimeout(() => {
            statusMsg.innerText = '¡Gracias! Tu confirmación ha sido enviada con éxito.';
            statusMsg.className = 'status-msg success';
            submitBtn.innerText = '¡Enviado!';
            
            // Reset form
            rsvpForm.reset();
            
            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerText = originalText;
            }, 3000);
        }, 1500);
    });
}

// -------------------------------------------------------------------------- //
//                       Click Smooth Scroll                                  //
// -------------------------------------------------------------------------- //
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop,
                behavior: 'smooth'
            });
        }
    });
});
