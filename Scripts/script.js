// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {

    const targetId = this.getAttribute('href');

    if(targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      e.preventDefault();
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }

  });
});

const arrowBtns = document.querySelectorAll('.arrow-btn');
const cardBtns = document.querySelectorAll('.card');
const hasGsap = typeof window.gsap !== 'undefined';
let currentCard = 2;
let dir = 1;

if (hasGsap && arrowBtns.length && cardBtns.length) {
  moveCards();

  arrowBtns.forEach((btn, i) => {
    btn.onpointerenter = () => gsap.to(btn, {
      ease: 'expo',
      'box-shadow': '0 3px 4px #00000050'
    });

    btn.onpointerleave = () => gsap.to(btn, {
      ease: 'expo',
      'box-shadow': '0 6px 8px #00000030'
    });

    btn.onclick = () => {
      dir = (i == 0) ? 1 : -1;
      if (i == 0) {
        currentCard--;
        currentCard = Math.max(0, currentCard);
      }
      else {
        currentCard++;
        currentCard = Math.min(4, currentCard);
      }
      moveCards(0.75);
    };
  });

  cardBtns.forEach((btn, i) => {
    btn.onpointerenter = () => gsap.to(btn, {
      ease: 'power3',
      overwrite: 'auto',
      'box-shadow': () => (i == currentCard) ? '0 6px 11px #00000030' : '0 6px 11px #00000030'
    });

    btn.onpointerleave = () => gsap.to(btn, {
      ease: 'power3',
      overwrite: 'auto',
      'box-shadow': () => (i == currentCard) ? '0 6px 11px #00000030' : '0 0px 0px #00000030'
    });

    btn.onclick = () => {
      dir = (i < currentCard) ? 1 : -1;
      currentCard = i;
      moveCards(0.75);
    };
  });
}

function moveCards(dur = 0) {
  if (!hasGsap) return;
  gsap.timeline({ defaults: { duration: dur, ease: 'power3', stagger: { each: -0.03 * dir } } })
    .to('.card', {
      x: -270 * currentCard,
      y: (i) => (i == currentCard) ? 0 : 15,
      height: (i) => (i == currentCard) ? 270 : 240,
      ease: 'elastic.out(0.4)'
    }, 0)
    .to('.card', {
      cursor: (i) => (i == currentCard) ? 'default' : 'pointer',
      'box-shadow': (i) => (i == currentCard) ? '0 6px 11px #00000030' : '0 0px 0px #00000030',
      border: (i) => (i == currentCard) ? '2px solid #26a' : '0px solid #fff',
      background: (i) => (i == currentCard) ? 'radial-gradient(100% 100% at top, #fff 0%, #fff 99%)' : 'radial-gradient(100% 100% at top, #fff 20%, #eee 175%)',
      ease: 'expo'
    }, 0)
    .to('.icon svg', {
      attr: {
        stroke: (i) => (i == currentCard) ? 'transparent' : '#36a',
        fill: (i) => (i == currentCard) ? '#36a' : 'transparent'
      }
    }, 0)
    .to('.arrow-btn-prev', {
      autoAlpha: (currentCard == 0) ? 0 : 1
    }, 0)
    .to('.arrow-btn-next', {
      autoAlpha: (currentCard == 4) ? 0 : 1
    }, 0)
    .to('.card h4', {
      y: (i) => (i == currentCard) ? 0 : 8,
      opacity: (i) => (i == currentCard) ? 1 : 0,
    }, 0);
}

console.log("Portfolio loaded");

