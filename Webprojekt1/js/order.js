"use strict";

(() => {
  // Formular und Box für Meldungen holen
  const form = document.getElementById("orderForm");
  const box = document.getElementById("formMessages");

  // falls etwas davon nicht gefunden wird, soll das Script nichts machen
  if (!form || !box) return;

  // wichtige Eingabefelder einmal sammeln
  const el = {
    ziel: form.querySelector("#ziel"),
    meal: form.querySelector("#meal"),
    menge: form.querySelector("#menge"),
    name: form.querySelector("#name"),
    contactWay: form.querySelector("#contactWay"),
    contactInfo: form.querySelector("#contactInfo"),
    address: form.querySelector("#address"),
  };

  // alte Meldungen aus dem Meldungsbereich löschen
  const clearMessages = () => {
    box.innerHTML = "";
  };

  // neue Meldung erstellen und in die Meldungsbox einfügen
  const addMessage = (type, text) => {
    const p = document.createElement("p");
    p.className = `msg msg--${type}`;
    p.textContent = text;
    box.appendChild(p);
  };

  // erstes ungültiges Feld suchen, damit der Fokus später dahin springt
  const firstInvalid = () => form.querySelector(":invalid");

  const setSpecificValidity = () => {
    // zuerst alle alten eigenen Fehlermeldungen zurücksetzen
    Object.values(el).forEach((input) => {
      if (input && typeof input.setCustomValidity === "function") input.setCustomValidity("");
    });

    // Prüfung vom Ziel
    if (el.ziel.validity.valueMissing) {
      el.ziel.setCustomValidity("Bitte wähle ein Ziel: Cutting oder Bulking.");
    }

    // Prüfung von der Gerichtsnummer
    if (el.meal.validity.valueMissing) {
      el.meal.setCustomValidity("Bitte gib eine Gerichtsnummer ein (z.B. C1 oder B2).");
    } else if (el.meal.validity.patternMismatch) {
      el.meal.setCustomValidity("Ungültige Nummer. Erlaubt sind C1–C3 oder B1–B3.");
    } else {
      // extra Prüfung: passt die Nummer überhaupt zum ausgewählten Ziel?
      const v = el.meal.value.trim().toUpperCase();
      const z = el.ziel.value;
      if (z === "cutting" && v.startsWith("B")) {
        el.meal.setCustomValidity("Du hast Cutting gewählt, aber eine Bulking-Nummer eingegeben (B1–B3).");
      }
      if (z === "bulking" && v.startsWith("C")) {
        el.meal.setCustomValidity("Du hast Bulking gewählt, aber eine Cutting-Nummer eingegeben (C1–C3).");
      }
    }

    // Prüfung von der Menge
    if (el.menge.validity.valueMissing) {
      el.menge.setCustomValidity("Bitte gib eine Menge an.");
    } else if (el.menge.validity.rangeUnderflow) {
      el.menge.setCustomValidity("Die Menge muss mindestens 1 sein.");
    } else if (el.menge.validity.rangeOverflow) {
      el.menge.setCustomValidity("Die Menge darf maximal 20 sein.");
    }

    // Prüfung vom Namen
    if (el.name.validity.valueMissing) {
      el.name.setCustomValidity("Bitte gib deinen Namen an.");
    } else if (el.name.validity.tooShort) {
      el.name.setCustomValidity("Der Name ist zu kurz (mindestens 2 Zeichen).");
    }

    // Prüfung vom Kontaktweg
    if (el.contactWay.validity.valueMissing) {
      el.contactWay.setCustomValidity("Bitte wähle einen Kontaktweg (WhatsApp oder E-Mail).");
    }

    // Kontaktinfo prüfen, je nachdem ob WhatsApp oder E-Mail gewählt wurde
    const info = el.contactInfo.value.trim();
    const way = el.contactWay.value;

    if (el.contactInfo.validity.valueMissing) {
      el.contactInfo.setCustomValidity("Bitte gib deine Kontaktinfo ein (Nummer oder E-Mail).");
    } else if (way === "email") {
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info);
      if (!emailOk) el.contactInfo.setCustomValidity("Bitte gib eine gültige E-Mail-Adresse ein.");
    } else if (way === "whatsapp") {
      const phoneOk = /^\+?[0-9 ()-]{7,}$/.test(info);
      if (!phoneOk) el.contactInfo.setCustomValidity("Bitte gib eine gültige Telefonnummer ein (z.B. +49 176 1234567).");
    }

    // Adresse darf nicht leer sein
    if (el.address.validity.valueMissing) {
      el.address.setCustomValidity("Bitte gib deine Lieferadresse an.");
    }
  };

  const showAllErrors = () => {
    clearMessages();

    // alle ungültigen Felder finden und passende Meldungen anzeigen
    const invalids = Array.from(form.querySelectorAll(":invalid"));
    invalids.forEach((input) => {
      const label = form.querySelector(`label[for="${input.id}"]`);
      const fieldName = label ? label.textContent : "Feld";
      addMessage("error", `${fieldName}: ${input.validationMessage}`);
    });

    // Fokus auf das erste fehlerhafte Feld setzen
    const first = firstInvalid();
    if (first) first.focus();
  };

  // bei jeder Eingabe die Validierung neu prüfen
  form.addEventListener("input", () => {
    setSpecificValidity();
  });

  // beim Absenden: prüfen, Meldungen zeigen oder weiterleiten
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    setSpecificValidity();

    if (!form.checkValidity()) {
      showAllErrors();
      return;
    }

    clearMessages();
    addMessage("success", "✅ Bestellung erfolgreich abgesendet! Du wirst gleich weitergeleitet…");

    // Formulardaten sammeln und als Objekt ausgeben
    const data = new FormData(form);
    const json = Object.fromEntries(data.entries());
    console.log("FormData JSON:", json);

    // nach erfolgreichem Absenden zur Danke-Seite gehen
    window.location.href = "danke.html";
  });

  // beim Zurücksetzen auch Meldungen und Prüfungen zurücksetzen
  form.addEventListener("reset", () => {
    clearMessages();

    // kleiner Moment warten, dann die Validierung neu setzen
    setTimeout(setSpecificValidity, 0);
  });

  // direkt am Anfang vorbereiten
  setSpecificValidity();
})();