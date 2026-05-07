"use strict";

(() => {

  // Button (☰) für das mobile Menü holen
  const toggle = document.querySelector(".menu-toggle");

  // Navigation (Liste mit Links) holen
  const nav = document.querySelector(".nav");

  // wenn etwas fehlt, Script stoppen (keine Fehler im Browser)
  if (!toggle || !nav) return;

  // Klick auf den Menü-Button
  toggle.addEventListener("click", () => {

    // Klasse "active" hinzufügen oder entfernen
    // -> steuert im CSS, ob Menü sichtbar ist oder nicht
    nav.classList.toggle("active");

  });

})();