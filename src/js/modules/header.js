export default () => {
    const showMenuBtn = document.querySelector('.js-show-menu');
    const closeMenuBtn = document.querySelector('.js-close-menu');
    const menu = document.querySelector('.js-menu');
    const overlay = document.querySelector('.overlay');
    const menuLinks = menu.querySelectorAll('a');
    const html = document.querySelector('html');

    function closeMenu() {
        menu.classList.remove('menu-open');
        overlay.classList.remove('active');
        html.style.overflow = 'visible';
        window.removeEventListener('resize', checkScreenWidth);
    }

    function openMenu() {
        menu.classList.add('menu-open');
        overlay.classList.add('active');
        html.style.overflow = 'hidden';
        window.addEventListener('resize', checkScreenWidth);
    }

    closeMenuBtn.addEventListener('click', closeMenu);
    showMenuBtn.addEventListener('click', openMenu);

    for (let i = 0; i < menuLinks.length; i++) {
        menuLinks[i].addEventListener("click", function () {
            closeMenu();
        });
    }

    function checkScreenWidth() {
        if (window.innerWidth >= 1024) {
            closeMenu();
        }
    }

    checkScreenWidth();

    const headerLinks = document.querySelectorAll(".header__link");
    const sections = Array.from(headerLinks).map(link => {
        const id = link.getAttribute("href").substring(1);
        return document.getElementById(id);
    });

    function onScroll() {
        const scrollPos = window.scrollY + window.innerHeight / 2;

        sections.forEach((section, index) => {
            const link = headerLinks[index];
            if (!section) return;

            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;

            if (scrollPos >= top && scrollPos < bottom) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    }

    window.addEventListener("scroll", onScroll);
    onScroll();
}