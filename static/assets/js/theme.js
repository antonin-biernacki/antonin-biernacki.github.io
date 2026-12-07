/**
 * JS: Bouton de thème de la barre de navigation (clair / sombre).
 * Usage: layouts/_default/baseof.html ; bouton dans layouts/partials/navbar.html.
 *
 * Comportement :
 *   - Tant que rien n'a été choisi, le site suit le réglage du système (variables.css).
 *   - Un clic passe au thème opposé à celui affiché, puis chaque clic alterne clair / sombre.
 *   - Le choix est gardé dans localStorage ("theme" = "light" ou "dark") et appliqué par
 *     l'attribut data-theme de <html>. Un script dans <head> (baseof.html) l'applique
 *     avant l'affichage pour éviter un clignotement.
 *   - L'icône montre le thème vers lequel on va : lune en clair, soleil en sombre.
 *   - Sans JavaScript, le bouton reste caché et le site suit le système.
 */

document.addEventListener('DOMContentLoaded', () => {

    const bouton = document.getElementById('theme-toggle');
    if (!bouton) {
        return;
    }

    const racine = document.documentElement;
    const systemeSombre = window.matchMedia('(prefers-color-scheme: dark)');

    // Couleur de la barre du navigateur (mobile) pour chaque thème.
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    const couleurs = { light: '#e9e5e1', dark: '#131424' };

    // Thème affiché : le choix enregistré, sinon celui du système.
    const themeAffiche = () => racine.dataset.theme || (systemeSombre.matches ? 'dark' : 'light');

    const mettreAJourBouton = () => {
        const suivant = themeAffiche() === 'dark' ? 'light' : 'dark';
        const libelle = suivant === 'dark' ? 'Passer en thème sombre' : 'Passer en thème clair';
        bouton.dataset.next = suivant;
        bouton.setAttribute('aria-label', libelle);
        bouton.setAttribute('title', libelle);
    };

    const appliquer = (theme) => {
        racine.dataset.theme = theme;
        metas.forEach((meta) => {
            meta.removeAttribute('media');
            meta.setAttribute('content', couleurs[theme]);
        });
        mettreAJourBouton();
    };

    bouton.addEventListener('click', () => {
        const suivant = themeAffiche() === 'dark' ? 'light' : 'dark';
        try {
            localStorage.setItem('theme', suivant);
        } catch (e) {
            // localStorage indisponible (navigation privée stricte) : le choix vaut pour cette page.
        }
        appliquer(suivant);
    });

    // Sans choix enregistré, l'icône suit un changement du réglage du système.
    systemeSombre.addEventListener('change', mettreAJourBouton);

    if (racine.dataset.theme) {
        appliquer(racine.dataset.theme);
    } else {
        mettreAJourBouton();
    }
    bouton.hidden = false;

});
