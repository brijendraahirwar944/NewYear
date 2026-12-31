// Background music (independent of script.js)
document.addEventListener("DOMContentLoaded", () => {

  const music = document.getElementById("bgMusic");
  const toggle = document.getElementById("musicToggle");
  const beginButton = document.getElementById("beginButton");

  music.volume = 0.6; // 0 = silent, 1 = full (some phones ignore this)

  function playMusic() {
    // If the browser refuses, the button simply stays on "play"
    music.play().catch(() => {});
  }

  function updateButton() {
    const playing = !music.paused;
    const label = playing ? "Pause music" : "Play music";
    toggle.classList.toggle("playing", playing);
    toggle.setAttribute("aria-label", label);
    toggle.title = label;
  }

  music.addEventListener("play", updateButton);
  music.addEventListener("pause", updateButton);

  // Browsers block sound until a tap, so start on "Let's Begin"
  beginButton.addEventListener("click", playMusic, { once: true });

  toggle.addEventListener("click", () => {
    if (music.paused) {
      playMusic();
    } else {
      music.pause();
    }
  });

});
