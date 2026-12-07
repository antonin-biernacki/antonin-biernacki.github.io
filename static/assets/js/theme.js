/**
 * JS: Bouton de thème de la barre de navigation (automatique, clair, sombre).
 * Usage: layouts/_default/baseof.html ; bouton dans layouts/partials/navbar.html.
 *
 * Comportement :
 *   - Chaque clic passe au thème suivant : automatique -> clair -> sombre -> automatique.
 *   - Le choix est gardé dans localStorage ("theme" = "light" ou "dark" ; absent = automatique).
 *   - Le thème est appliqué par l'attribut data-theme de <html> (voir variables.css).
 *     Un script dans <head> (baseof.html) l'applique avant l'affichage pour éviter un clignotement.
 *   - Sans JavaScript, le bouton reste caché et le site suit le réglage du système.
 */

document.addEventListener('DOMContentLoaded', () => {

    const bouton = document.getElementById('theme-toggle');
    if (!bouton) {
        return;
    }

    const racine = document.documentElement;
    const ordre = ['auto', 'light', 'dark'];
    const noms = { auto: 'automatique', light: 'clair', dark: 'sombre' };

    // Couleur de la barre du navigateur (mobile) pour chaque thème forcé.
    const metas = document.querySelectorAll('meta[name="theme-color"]');
    const couleurs = { light: '#e9e5e1', dark: '#131424' };

    const lire = () => {
        try {
            const valeur = localStorage.getItem('theme');
            return valeur === 'light' || valeur === 'dark' ? valeur : 'auto';
        } catch (e) {
            return 'auto';
        }
    };

    const appliquer = (theme) => {
        if (theme === 'auto') {
            delete racine.dataset.theme;
        } else {
            racine.dataset.theme = theme;
        }

        metas.forEach((meta) => {
            if (!meta.dataset.media) {
                meta.dataset.media = meta.getAttribute('media') || '';
            }
            if (theme === 'auto') {
                meta.setAttribute('media', meta.dataset.media);
                meta.setAttribute('content', meta.dataset.media.includes('dark') ? couleurs.dark : couleurs.light);
            } else {
                meta.removeAttribute('media');
                meta.setAttribute('content', couleurs[theme]);
            }
        });

        const suivant = ordre[(ordre.indexOf(theme) + 1) % ordre.length];
        const libelle = 'Thème : ' + noms[theme] + '. Passer en ' + noms[suivant];
        bouton.dataset.theme = theme;
        bouton.setAttribute('aria-label', libelle);
        bouton.setAttribute('title', libelle);
    };

    let actuel = lire();

    bouton.addEventListener('click', () => {
        const suivant = ordre[(ordre.indexOf(actuel) + 1) % ordre.length];
        try {
            if (suivant === 'auto') {
                localStorage.removeItem('theme');
            } else {
                localStorage.setItem('theme', suivant);
            }
        } catch (e) {
            // localStorage indisponible (navigation privée stricte) : le choix vaut pour cette page.
        }
        actuel = suivant;
        appliquer(actuel);
    });

    appliquer(actuel);
    bouton.hidden = false;

});
