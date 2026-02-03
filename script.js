const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const heart = document.getElementById('heart');

let isAnimating = false;

function animateHeartFlight() {
  if (isAnimating) return;
  isAnimating = true;

  // open flap
  envelope.classList.add('is-open');

  // Reset before animation (in case of repeated clicks)
  letter.style.transform = 'translateY(0px)';
  heart.style.opacity = '1';
  heart.style.transform = 'translate(-50%, -50%) rotate(45deg) scale(1)';

  // --- Animate letter slightly up
  letter.animate(
    [
      { transform: 'translateY(0px)' },
      { transform: 'translateY(-22px)' },
      { transform: 'translateY(-16px)' }
    ],
    { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' }
  );

  // --- Heart flight (up + a little side wobble + scale)
  const flight = heart.animate(
    [
      { transform: 'translate(-50%, -50%) rotate(45deg) scale(1)', offset: 0 },
      { transform: 'translate(-48%, -110%) rotate(45deg) scale(1.08)', offset: 0.45 },
      { transform: 'translate(-52%, -165%) rotate(45deg) scale(1.02)', offset: 0.75 },
      { transform: 'translate(-50%, -190%) rotate(45deg) scale(1.00)', offset: 1 }
    ],
    { duration: 900, easing: 'cubic-bezier(.18,.9,.22,1)', fill: 'forwards' }
  );

  // --- Fade out after reaching the top (optional, looks cute)
  const fade = heart.animate(
    [
      { opacity: 1, offset: 0 },
      { opacity: 1, offset: 0.75 },
      { opacity: 0, offset: 1 }
    ],
    { duration: 1050, easing: 'linear', fill: 'forwards' }
  );

  Promise.all([flight.finished, fade.finished]).then(() => {
    // Close + reset so you can replay
    setTimeout(() => {
      envelope.classList.remove('is-open');
      letter.style.transform = 'translateY(0px)';
      heart.style.opacity = '1';
      heart.style.transform = 'translate(-50%, -50%) rotate(45deg) scale(1)';
      isAnimating = false;
    }, 450);
  });
}

envelope.addEventListener('click', animateHeartFlight);

// Optional: press Enter/Space when focused
envelope.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    animateHeartFlight();
  }
});
