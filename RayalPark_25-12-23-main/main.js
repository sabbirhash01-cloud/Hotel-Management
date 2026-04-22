
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute("class", isOpen ? "ri-close-line" : "ri-menu-line");
});

navLinks.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-line");
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

// header container
ScrollReveal().reveal(".header__container p", {
  ...scrollRevealOption,
});

ScrollReveal().reveal(".header__container h1", {
  ...scrollRevealOption,
  delay: 500,
});

// about container
ScrollReveal().reveal(".about__image img", {
  ...scrollRevealOption,
  origin: "left",
});

ScrollReveal().reveal(".about__content .section__subheader", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".about__content .section__header", {
  ...scrollRevealOption,
  delay: 1000,
});

ScrollReveal().reveal(".about__content .section__description", {
  ...scrollRevealOption,
  delay: 1500,
});

ScrollReveal().reveal(".about__btn", {
  ...scrollRevealOption,
  delay: 2000,
});

// room container
ScrollReveal().reveal(".room__card", {
  ...scrollRevealOption,
  interval: 500,
});

// service container
ScrollReveal().reveal(".service__list li", {
  ...scrollRevealOption,
  interval: 500,
  origin: "right",
});
ScrollReveal().reveal('.room__card', {
  delay: 200,
  distance: '50px',
  origin: 'bottom',
  interval: 200
});
// 1. Calendar Active kora
flatpickr("#check-dates", {
    mode: "range",
    dateFormat: "d M Y",
    minDate: "today",
    showMonths: 2
});

// 2. Dropdown Toggle
const trigger = document.getElementById('guest-trigger');
const dropdown = document.getElementById('guest-dropdown');

if(trigger) {
    trigger.addEventListener('click', function(e) {
        if(e.target.closest('.guest-dropdown')) return;
        dropdown.style.display = (dropdown.style.display === 'none') ? 'block' : 'none';
    });
}

// 3. Counter Function
let counts = { adults: 2, children: 0, rooms: 1 };

window.updateGuest = function(type, change) {
    if (counts[type] + change < (type === 'children' ? 0 : 1)) return;
    counts[type] += change;
    
    document.getElementById(`count-${type}`).innerText = counts[type];
    document.getElementById('guest-display').innerText = 
        `${counts.adults} adults · ${counts.children} children · ${counts.rooms} room`;
}
document.querySelector(".login__form").addEventListener("submit", function(e){
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if(user === "" || pass === ""){
    alert("Please fill all fields");
    e.preventDefault();
  }
});
function toggleDark(){
  document.body.classList.toggle("dark");
}