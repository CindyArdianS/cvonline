// ================= HAMBURGER =================

const hamburger = document.getElementById("hamburger");

const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {

  navMenu.classList.toggle("active");

});

// ================= CLOSE MENU MOBILE =================

document.querySelectorAll(".nav-menu a").forEach((link) => {

  link.addEventListener("click", () => {

    navMenu.classList.remove("active");

  });

});

// ================= DARK MODE =================

const themeToggle = document.getElementById("theme-toggle");

const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("dark-mode");

  if(document.body.classList.contains("dark-mode")){

    localStorage.setItem("theme","dark");

    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");

  }else{

    localStorage.setItem("theme","light");

    themeIcon.classList.remove("fa-sun");
    themeIcon.classList.add("fa-moon");

  }

});

// ================= LOAD THEME =================

if(localStorage.getItem("theme") === "dark"){

  document.body.classList.add("dark-mode");

  themeIcon.classList.remove("fa-moon");
  themeIcon.classList.add("fa-sun");

}

// ================= SCROLL REVEAL =================

const reveals = document.querySelectorAll(".reveal");

function revealSection(){

  reveals.forEach((element) => {

    const windowHeight = window.innerHeight;

    const revealTop = element.getBoundingClientRect().top;

    if(revealTop < windowHeight - 100){

      element.classList.add("active");

    }

  });

}

window.addEventListener("scroll", revealSection);

revealSection();

// ================= HEADER SHADOW =================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    header.classList.add("active");

  }else{

    header.classList.remove("active");

  }

});

// ================= CONTACT FORM =================

const form = document.getElementById("contact-form");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Pesan berhasil dikirim!");

  form.reset();

});

function createStar() {
  const container = document.querySelector('.stars-container');
  if (!container) return;

  const star = document.createElement('div');
  star.classList.add('star');

  // UKURAN BARU: Lebih gede (antara 15px sampai 30px)
  const size = Math.random() * 15 + 15 + 'px'; 
  star.style.width = size;
  star.style.height = size;

  // Posisi acak yang sedikit lebih lebar areanya
  const x = (Math.random() * 140 - 20) + '%'; // Menyebar ke samping lebih luas
  const y = (Math.random() * 140 - 20) + '%';
  star.style.left = x;
  star.style.top = y;

  container.appendChild(star);

  setTimeout(() => {
    star.remove();
  }, 1800); // Durasi disamakan dengan animasi CSS
}

// Interval tetap 300ms agar tidak terlalu penuh, tapi bintangnya terasa 'bobot'-nya
setInterval(createStar, 300);