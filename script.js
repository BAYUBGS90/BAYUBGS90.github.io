// ==================== NAVBAR DROPDOWN ==================== //
function hamburg() {
  const dropdown = document.querySelector(".dropdown");
  if (dropdown) {
    dropdown.classList.add("active");
  }
}

function cancel() {
  const dropdown = document.querySelector(".dropdown");
  if (dropdown) {
    dropdown.classList.remove("active");
  }
}

// ✅ Cegah navbar atau dropdown muncul dua kali di halaman selain index
document.addEventListener("DOMContentLoaded", () => {
  const dropdowns = document.querySelectorAll(".dropdown");
  if (dropdowns.length > 1) {
    for (let i = 1; i < dropdowns.length; i++) {
      dropdowns[i].remove();
    }
  }

  // ✅ Tambahan: pastikan hanya satu navbar aktif
  const navbars = document.querySelectorAll("nav");
  if (navbars.length > 1) {
    for (let i = 1; i < navbars.length; i++) {
      navbars[i].remove();
    }
  }
});

// ==================== TYPEWRITER ==================== //
const texts = ["DEVELOPING", "GRAPHIC DESIGN", "LLM", "ADMINISTRATION"];
let speed = 100;
const textElements = document.querySelector(".typewriter-text");

let textIndex = 0;
let characterIndex = 0;

function typeWriter() {
  if (!textElements) return; // ✅ pastikan elemen hanya ada di halaman index
  if (characterIndex < texts[textIndex].length) {
    textElements.innerHTML += texts[textIndex].charAt(characterIndex);
    characterIndex++;
    setTimeout(typeWriter, speed);
  } else {
    setTimeout(eraseText, 1000);
  }
}

function eraseText() {
  if (!textElements) return;
  if (textElements.innerHTML.length > 0) {
    textElements.innerHTML = textElements.innerHTML.slice(0, -1);
    setTimeout(eraseText, 50);
  } else {
    textIndex = (textIndex + 1) % texts.length;
    characterIndex = 0;
    setTimeout(typeWriter, 500);
  }
}

window.onload = typeWriter;
