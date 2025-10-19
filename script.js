let clicks = 0;
const emoji = document.getElementById('emoji');
const contador = document.getElementById('contador');
const startScreen = document.getElementById('start-screen');
const finalScreen = document.getElementById('final-screen');
const music = document.getElementById('music');
let musicStarted = false;

emoji.addEventListener('click', () => {
  clicks++;
  contador.textContent = clicks;
  emoji.classList.add('pulse');
  setTimeout(() => emoji.classList.remove('pulse'), 200);

  if (!musicStarted) {
    document.getElementById("background-music").play();
    musicStarted = true;
  }

  if (clicks === 20) {
    startScreen.classList.remove('active');
    finalScreen.classList.add('active');
  }
});
