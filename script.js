document.addEventListener("DOMContentLoaded", () => {
  const screens = document.querySelectorAll(".screen");
  let current = 0;
  let autoSlide;

  function showScreen(index) {
    screens.forEach((s, i) => s.classList.toggle("hidden", i !== index));
    current = index;

    // Animación agradecimientos
    if (screens[current].id === "agradecimientos") {
      const mensajes = document.querySelectorAll("#mensajes p");
      mensajes.forEach((msg, i) => {
        msg.style.animationDelay = `${i * 3}s`;
      });
    }

    // Animación galería
    if (screens[current].id === "galeria") {
      const cards = document.querySelectorAll(".card");
      cards.forEach((card, i) => {
        setTimeout(() => card.classList.add("show"), i * 800);
      });
    }

    startAutoSlide();
  }

  function showNext() {
    let next = current + 1;
    if (next >= screens.length) return;
    showScreen(next);
  }

  function showPrev() {
    let prev = current - 1;
    if (prev < 0) return;
    showScreen(prev);
  }

  // Auto avance
  function startAutoSlide() {
    clearTimeout(autoSlide);
    let duration = screens[current].id === "galeria" ? 20000 : 15000; // 20s en galería
    autoSlide = setTimeout(showNext, duration);
  }

  // Botones
  document.getElementById("btn-next").addEventListener("click", () => {
    showNext();
  });
  document.getElementById("btn-prev").addEventListener("click", () => {
    showPrev();
  });

  // Inicio
  showScreen(0);
  setTimeout(showNext, 10000); // Intro dura 10s
});
