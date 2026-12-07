/**
 * JS: Gère la barre de navigation mobile (bouton hamburger).
 * Usage: layouts/_default/baseof.html
 *
 * Comportement :
 *   - Le bouton hamburger ouvre/ferme le menu sur mobile.
 *   - La touche Échap ferme le menu et remet le focus sur le bouton.
 *   - Si un élément est absent, le script s'arrête proprement.
 */

document.addEventListener('DOMContentLoaded', () => {

    const hamburger = document.getElementById('hamburger');
    const navMenu   = document.getElementById('nav-menu');

    if (!hamburger || !navMenu) {
        console.warn('navbar.js: éléments de navigation introuvables.');
        return;
    }

    const setOpen = (isOpen) => {
        navMenu.classList.toggle('open', isOpen);
        hamburger.classList.toggle('open', isOpen);

        // Garde les lecteurs d'écran synchronisés avec l'état visible.
        hamburger.setAttribute('aria-expanded', isOpen);
        hamburger.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    };

    hamburger.addEventListener('click', () => {
        setOpen(!navMenu.classList.contains('open'));
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu.classList.contains('open')) {
            setOpen(false);
            hamburger.focus();
        }
    });

});
