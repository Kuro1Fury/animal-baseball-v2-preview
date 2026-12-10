// Keep Tab in the game while its canvas has keyboard focus. Other page controls
// keep normal browser tab navigation. Do not stop propagation: Godot needs the key.
window.addEventListener("keydown", (event) => {
  if (event.code === "Tab" && document.activeElement?.id === "canvas") {
    event.preventDefault();
  }
}, { capture: true });
