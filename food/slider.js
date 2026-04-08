let slides = document.querySelectorAll('.slide');
let dots = document.querySelectorAll('.dot');
let currentIndex = 0;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    dots[i].classList.remove('active');
    if (i === index) {
      slide.classList.add('active');
      dots[i].classList.add('active');
    }
  });
}

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    currentIndex = i;
    showSlide(currentIndex);
  });
});

setInterval(() => {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}, 2000);
const overlay = document.getElementById("auth-overlay");

// Check user state
onAuthStateChanged(auth, (user) => {
    if (user) {
        // user logged in → hide auth + remove blur
        overlay.style.display = "none";
        document.body.classList.remove("blur");
    } else {
        // user not logged in → show auth + blur
        overlay.style.display = "flex";
        document.body.classList.add("blur");
    }
});