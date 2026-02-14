(function () {
  var mainScreen = document.getElementById('main-screen');
  var thanksScreen = document.getElementById('thanks-screen');
  var btnYes = document.getElementById('btn-yes');
  var btnNo = document.getElementById('btn-no');
  var buttonsWrap = document.querySelector('.buttons-wrap');

  if (!mainScreen || !thanksScreen || !btnYes || !btnNo || !buttonsWrap) return;

  // Make the "No" button run away on click or touch
  function getRandomPosition() {
    var wrap = buttonsWrap.getBoundingClientRect();
    var btn = btnNo.getBoundingClientRect();
    var padding = 16;
    var maxX = Math.max(0, window.innerWidth - btn.width - padding);
    var maxY = Math.max(0, window.innerHeight - btn.height - padding);
    var x = Math.random() * maxX;
    var y = Math.random() * maxY;
    return { x: x, y: y };
  }

  function moveNoButton() {
    var pos = getRandomPosition();
    btnNo.style.position = 'fixed';
    btnNo.style.left = pos.x + 'px';
    btnNo.style.top = pos.y + 'px';
    btnNo.style.transform = 'scale(1)';
    btnNo.style.zIndex = '9999';
  }

  function runAway() {
    moveNoButton();
  }

  btnNo.addEventListener('click', function (e) {
    e.preventDefault();
    runAway();
  });

  btnNo.addEventListener('mouseenter', function () {
    runAway();
  });

  btnNo.addEventListener('touchstart', function (e) {
    e.preventDefault();
    runAway();
  }, { passive: false });

  // Yes: show thanks screen + falling hearts
  var heartsContainer = document.getElementById('hearts-fall');
  var heartChars = ['❤️', '💕', '💗', '💖', '💝', '❤', '🩷'];
  var heartInterval;

  function createFallingHeart() {
    if (!heartsContainer) return;
    var heart = document.createElement('span');
    heart.className = 'heart-fall';
    heart.textContent = heartChars[Math.floor(Math.random() * heartChars.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (4 + Math.random() * 4) + 's';
    heart.style.animationDelay = Math.random() * 2 + 's';
    heart.style.fontSize = (0.9 + Math.random() * 1.2) + 'rem';
    heartsContainer.appendChild(heart);
    setTimeout(function () {
      if (heart.parentNode) heart.parentNode.removeChild(heart);
    }, 10000);
  }

  function startHearts() {
    if (!heartsContainer) return;
    var i = 0;
    for (i = 0; i < 12; i++) {
      setTimeout(createFallingHeart, i * 180);
    }
    heartInterval = setInterval(function () {
      createFallingHeart();
    }, 400);
  }

  function stopHearts() {
    if (heartInterval) clearInterval(heartInterval);
  }

  var greetingCard = document.getElementById('greeting-card');
  var heartsPopWrap = document.getElementById('hearts-pop-wrap');
  var thanksMessage = document.getElementById('thanks-message');
  var thanksHearts = thanksScreen.querySelector('.thanks-hearts');
  var thanksTitle = thanksScreen.querySelector('.thanks-title');
  var signature = thanksScreen.querySelector('.signature');

  var HEARTS_POP_DURATION = 1200;
  var CARD_APPEAR_AFTER = 1200;
  var CARD_OPEN_DELAY = 800;
  var CARD_OPEN_DURATION = 2200;
  var TEXT_REVEAL_AFTER_OPEN = 150;
  var LINE_REVEAL_INTERVAL = 320;

  function revealTextSequence() {
    if (thanksHearts) thanksHearts.classList.add('is-visible');
    if (thanksTitle) thanksTitle.classList.add('is-visible');
    var lines = thanksMessage ? thanksMessage.querySelectorAll('.message-line') : [];
    lines.forEach(function (line, i) {
      setTimeout(function () {
        line.classList.add('is-visible');
      }, TEXT_REVEAL_AFTER_OPEN + (i + 1) * LINE_REVEAL_INTERVAL);
    });
    if (signature) {
      setTimeout(function () {
        signature.classList.add('is-visible');
      }, TEXT_REVEAL_AFTER_OPEN + (lines.length + 1) * LINE_REVEAL_INTERVAL);
    }
  }

  btnYes.addEventListener('click', function () {
    mainScreen.classList.add('hidden');
    thanksScreen.classList.remove('hidden');
    startHearts();

    if (heartsPopWrap) {
      heartsPopWrap.classList.remove('is-done');
    }
    if (greetingCard) {
      greetingCard.classList.remove('card-open', 'is-visible');
      greetingCard.classList.add('greeting-card--hidden');
    }
    if (thanksHearts) thanksHearts.classList.remove('is-visible');
    if (thanksTitle) thanksTitle.classList.remove('is-visible');
    if (thanksMessage) {
      thanksMessage.querySelectorAll('.message-line').forEach(function (el) {
        el.classList.remove('is-visible');
      });
    }
    if (signature) signature.classList.remove('is-visible');

    setTimeout(function () {
      if (heartsPopWrap) heartsPopWrap.classList.add('is-done');
      if (greetingCard) {
        greetingCard.classList.remove('greeting-card--hidden');
        requestAnimationFrame(function () {
          greetingCard.classList.add('is-visible');
          setTimeout(function () {
            greetingCard.classList.add('card-open');
            setTimeout(revealTextSequence, CARD_OPEN_DURATION + TEXT_REVEAL_AFTER_OPEN);
          }, CARD_OPEN_DELAY);
        });
      }
    }, CARD_APPEAR_AFTER);
  });
})();
