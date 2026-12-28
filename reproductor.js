const audio = document.getElementById("myAudio");
const btn = document.getElementById("playPauseBtn");

const mostrarEstado = () => {
  btn.classList.toggle("pause", !audio.paused);
  btn.classList.toggle("play", audio.paused);
};
audio.addEventListener("play", mostrarEstado);
audio.addEventListener("pause", mostrarEstado);

const reproducir = () => audio.play().catch((e) => {
  mostrarEstado();
  console.warn("No se pudo reproducir el audio:", e);
});

// Primera interacción: arranca la música sola
const eventos = ["scroll", "click", "touchend"];
function activarAudioUnaVez(e) {
  if (btn.contains(e.target)) return; // el botón se maneja aparte
  reproducir().then(() => {
    if (!audio.paused) eventos.forEach((ev) => document.removeEventListener(ev, activarAudioUnaVez));
  });
}
eventos.forEach((ev) => document.addEventListener(ev, activarAudioUnaVez, { passive: true }));

// Botón de play/pause manual
btn.addEventListener("click", () => {
  eventos.forEach((ev) => document.removeEventListener(ev, activarAudioUnaVez));
  audio.paused ? reproducir() : audio.pause();
});
