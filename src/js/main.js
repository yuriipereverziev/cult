import scrollSmooth from './helpers/smooth-scroll.js';
import menu from './modules/header.js';
import tickets from './modules/tickets.js';
import expozone from './modules/expozone.js';
import charity from './modules/charity.js';
import galary from './modules/galary.js';
// import footer from './modules/footer.js';

function main() {
  tickets()
  galary()
  // footer()

}

// charity()
expozone()
scrollSmooth();
menu()

const loader = document.querySelector(".loader");

setTimeout(() => {
  loader.classList.add("hidden");
  setTimeout(() => {
    loader.style.display = "none";
  }, 500);
}, 2000);

if (document.documentElement.clientWidth < 480) {
  window.addEventListener('scroll',
    function () {
      return setTimeout(main, 1000);
    }, {
    once: true
  });
} else {
  main();
};
