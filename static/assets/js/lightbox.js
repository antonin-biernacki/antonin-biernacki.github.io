/**
 * JS: Ouvre en grand, par-dessus la page, les images liées depuis un texte Markdown.
 * Usage: chargé par layouts/_default/baseof.html sur les pages qui ont un lien [data-lightbox]
 *        (ajouté par layouts/_default/_markup/render-link.html).
 *
 * Comportement :
 *   - Un clic sur le lien ouvre l'image dans une fenêtre <dialog>, avec le texte du lien en légende.
 *   - Fermeture par le bouton, la touche Échap ou un clic à côté de l'image.
 *   - À la fermeture, le focus revient sur le lien.
 *   - Sans JavaScript, le lien ouvre l'image comme un lien normal.
 */

document.addEventListener('DOMContentLoaded', () => {

    const liens = document.querySelectorAll('a[data-lightbox]');
    if (liens.length === 0 || typeof HTMLDialogElement !== 'function') {
        return;
    }

    const dialog = document.createElement('dialog');
    dialog.className = 'lightbox';
    dialog.innerHTML =
        '<button type="button" class="lightbox_close" aria-label="Fermer l\'image">&times;</button>' +
        '<figure class="lightbox_figure">' +
            '<img class="lightbox_img" alt="">' +
            '<figcaption class="lightbox_caption"></figcaption>' +
        '</figure>';
    document.body.appendChild(dialog);

    const img = dialog.querySelector('.lightbox_img');
    const legende = dialog.querySelector('.lightbox_caption');
    let lienOuvert = null;

    dialog.querySelector('.lightbox_close').addEventListener('click', () => dialog.close());

    // Un clic en dehors de l'image et de la légende (sur le fond) ferme la fenêtre.
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog || event.target.classList.contains('lightbox_figure')) {
            dialog.close();
        }
    });

    dialog.addEventListener('close', () => {
        img.removeAttribute('src');
        if (lienOuvert) {
            lienOuvert.focus();
            lienOuvert = null;
        }
    });

    liens.forEach((lien) => {
        lien.addEventListener('click', (event) => {
            // Ctrl/Cmd + clic ou clic du milieu : comportement normal du navigateur.
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) {
                return;
            }
            event.preventDefault();

            const texte = lien.dataset.lightbox;
            img.src = lien.href;
            img.alt = texte;
            legende.textContent = texte;
            dialog.setAttribute('aria-label', texte);
            lienOuvert = lien;
            dialog.showModal();
        });
    });

});
