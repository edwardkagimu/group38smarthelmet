/* ============================================
   SMART MOTORCYCLE HELMET SAFETY SYSTEM
   NAVBAR JAVASCRIPT
============================================ */

// Wait until page loads
document.addEventListener("DOMContentLoaded", function () {

    const navbar = document.querySelector(".custom-navbar");
    const navLinks = document.querySelectorAll(".nav-link");
    const navbarCollapse = document.querySelector(".navbar-collapse");
    const toggler = document.querySelector(".navbar-toggler");

    /*==============================
        CHANGE NAVBAR ON SCROLL
    ==============================*/

    function navbarScroll() {

        if (window.scrollY > 40) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

    }

    navbarScroll();

    window.addEventListener("scroll", navbarScroll);

    /*==============================
        ACTIVE PAGE
    ==============================*/

    const currentPage = window.location.pathname.split("/").pop();

    navLinks.forEach(link => {

        const linkPage = link.getAttribute("href").split("/").pop();

        if (linkPage === currentPage || (currentPage === "" && linkPage === "index.html")) {

            link.classList.add("active");

        } else {

            link.classList.remove("active");

        }

    });

    /*==============================
        CLOSE MOBILE MENU
    ==============================*/

    navLinks.forEach(link => {

        link.addEventListener("click", function () {

            if (window.innerWidth < 992) {

                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);

                if (bsCollapse) {

                    bsCollapse.hide();

                }

            }

        });

    });

    /*==============================
        LOGO ANIMATION
    ==============================*/

    const logo = document.querySelector(".logo");

    logo.addEventListener("mouseenter", function () {

        this.style.transform = "scale(1.05)";

    });

    logo.addEventListener("mouseleave", function () {

        this.style.transform = "scale(1)";

    });

});