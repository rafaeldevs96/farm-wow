export function transition(container, renderFn) {
  container.classList.remove("fade-in");
  container.classList.add("fade-out");

  setTimeout(() => {
    renderFn(); // cuando termina el fade-out, renderiza
     console.log("→ Ejecutando fade-in");
    container.classList.remove("fade-out");
     void container.offsetWidth; 
    container.classList.add("fade-in");
  }, 400); // debe coincidir con el tiempo del fade-out
}