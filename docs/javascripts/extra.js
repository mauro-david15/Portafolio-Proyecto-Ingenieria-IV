// Efectos de la portada: aparición al hacer scroll, contadores, bitácora animada
// y brillo que sigue al mouse. Se vuelven a iniciar en cada cambio de página
// porque navigation.instant no recarga el documento.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initReveal() {
  const items = document.querySelectorAll(".nv-reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  items.forEach((el) => observer.observe(el));
}

function animateCount(el) {
  const target = Number(el.dataset.count);
  if (reduceMotion) {
    el.textContent = target.toLocaleString("es-MX");
    return;
  }
  const duration = 1400;
  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased).toLocaleString("es-MX");
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCount);
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((el) => observer.observe(el));
}

let logTimer;

function initLog() {
  clearTimeout(logTimer);
  const log = document.querySelector(".nv-log__lines");
  if (!log) return;
  const lines = JSON.parse(log.dataset.lines);
  if (reduceMotion) {
    log.innerHTML = lines.map((l) => `<div>${l}</div>`).join("");
    return;
  }
  let lineIndex = 0;
  let charIndex = 0;
  log.innerHTML = "";
  let current = document.createElement("div");
  log.appendChild(current);

  const tick = () => {
    if (!document.body.contains(log)) return;
    const text = lines[lineIndex];
    if (charIndex <= text.length) {
      current.textContent = text.slice(0, charIndex);
      charIndex += 1;
      logTimer = setTimeout(tick, 28);
      return;
    }
    lineIndex += 1;
    charIndex = 0;
    if (lineIndex === lines.length) {
      logTimer = setTimeout(() => {
        log.innerHTML = "";
        lineIndex = 0;
        current = document.createElement("div");
        log.appendChild(current);
        tick();
      }, 3200);
      return;
    }
    current = document.createElement("div");
    log.appendChild(current);
    logTimer = setTimeout(tick, 650);
  };
  tick();
}

function initGlow() {
  document.querySelectorAll(".nv-glow").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    });
  });
}

document$.subscribe(() => {
  initReveal();
  initCounters();
  initLog();
  initGlow();
});
