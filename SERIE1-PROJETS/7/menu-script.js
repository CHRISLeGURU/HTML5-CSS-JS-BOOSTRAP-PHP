// Menu responsive et dropdown

document.addEventListener('DOMContentLoaded', function () {
    const navbarToggler = document.getElementById('navbarToggler');
    const navbarMenu = document.getElementById('navbarMenu');
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');

    // Hamburger menu toggle
    navbarToggler.addEventListener('click', function () {
        navbarMenu.classList.toggle('open');
        navbarToggler.classList.toggle('active');
    });

    // Dropdown logic
    dropdownToggles.forEach(function (toggle) {
        const parent = toggle.parentElement;
        // Sur mobile : toggle au clic
        toggle.addEventListener('click', function (e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                parent.classList.toggle('open');
            }
        });
        // Sur desktop : toggle au survol
        parent.addEventListener('mouseenter', function () {
            if (window.innerWidth > 768) {
                parent.classList.add('open');
            }
        });
        parent.addEventListener('mouseleave', function () {
            if (window.innerWidth > 768) {
                parent.classList.remove('open');
            }
        });
    });

    // Fermer le menu si on resize en desktop
    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
            navbarMenu.classList.remove('open');
            navbarToggler.classList.remove('active');
            document.querySelectorAll('.dropdown').forEach(function (dropdown) {
                dropdown.classList.remove('open');
            });
        }
    });
});
