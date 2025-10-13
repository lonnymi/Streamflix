document.addEventListener('DOMContentLoaded', () => {

  // Sélecteurs utilitaires
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Références principales
  const sections = $$('section');
  const footer = $('footer');
  const searchInput = $('#search');
  const modal = $('#modal');
  const modalBody = $('#modal-body');
  const modalCloseBtn = modal ? modal.querySelector('.close') : null;

  // Fonction utilitaire pour créer un bouton
  const makeButton = (label, classes = []) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = label;
    btn.classList.add(...classes);
    return btn;
  };

  // ===================================
  // Afficher / masquer les sections
  // ===================================

  sections.forEach(section => {
    const toggleBtn = makeButton('Masquer', ['toggle-section']);
    section.parentNode.insertBefore(toggleBtn, section);

    toggleBtn.addEventListener('click', () => {
      // Bascule la classe .hidden sur la section entière
      section.classList.toggle('hidden');
      // Met à jour le libellé du bouton
      toggleBtn.textContent = section.classList.contains('hidden') ? 'Afficher' : 'Masquer';
    });
  });

  // ===================================
  // Compteur de films
  // ===================================

  // Met à jour le texte du pied de page avec le nombre total d’<article>
  function updateMovieCount() {
    const count = $$('article').length;
    const line = document.createElement('p');
    line.textContent = `Catalogue : ${count} films disponibles`;

    const existing = footer.querySelector('.movie-count');
    if (existing) existing.remove();
    line.classList.add('movie-count');
    footer.appendChild(line);
  }
  updateMovieCount();

  // ===================================
  // Marquer les films comme vus (.watched)
  // ===================================

  // Marque l’article comme "vu" en alternance, sauf clic sur le bouton .open-details
  document.addEventListener('click', (e) => {
    const article = e.target.closest('article');
    if (e.target.closest('.open-details')) return;
    if (article) {
      article.classList.toggle('watched');
    }
  });

  // ===================================
  // Recherche de films
  // ===================================

  // Crée le conteneur du message "Aucun résultat"
  const noResultMsg = document.createElement('p');
  noResultMsg.textContent = 'Aucun résultat';
  noResultMsg.style.display = 'none';
  noResultMsg.setAttribute('aria-live', 'polite'); // Annonce douce pour les lecteurs d’écran

  // Insère le message après le champ de recherche, s’il existe
  if (searchInput && searchInput.parentNode) {
    searchInput.parentNode.insertBefore(noResultMsg, searchInput.nextSibling);
  }

  // Masque/affiche les articles selon le terme recherché et affiche un message si aucun résultat
  function applySearch(term) {
    const articles = $$('article');
    let visibleCount = 0;

    articles.forEach(article => {
      const titleNode = article.querySelector('h3');
      const title = titleNode ? titleNode.textContent.toLowerCase() : '';
      const match = title.includes(term);
      article.style.display = match ? 'block' : 'none';
      if (match) visibleCount++;
    });

    noResultMsg.style.display = visibleCount === 0 ? 'block' : 'none';
  }

  if (searchInput) {
    // Applique une recherche initiale vide pour normaliser l’affichage
    applySearch('');
    searchInput.addEventListener('input', function () {
      const searchTerm = this.value.trim().toLowerCase();
      applySearch(searchTerm);
    });
  }

  // ===================================
  // Fenêtre modale : détails d’un film
  // ===================================

  // Ajoute un bouton "Détails" dans chaque article (s’il n’existe pas déjà)
  const allArticles = $$('article');
  allArticles.forEach(article => {
    if (!article.querySelector('.open-details')) {
      const detailsBtn = makeButton('Détails', ['open-details']);
      detailsBtn.style.marginTop = '8px'; // Style inline minimal (à externaliser en CSS)
      article.appendChild(detailsBtn);
    }
  });

  // Ouvre la modale avec le titre du film
  function openModal(title) {
    if (!modal) return;
    modalBody.innerHTML = `<h2>${title}</h2>`;
    modal.style.display = 'block';
    // À l’ouverture, place le focus sur le bouton de fermeture (accessibilité)
    modalCloseBtn?.focus();
  }

  // Ferme la modale
  function closeModal() {
    if (!modal) return;
    modal.style.display = 'none';
  }

  // Ouvre la modale lors d’un clic sur le bouton "Détails"
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.open-details');
    if (!btn) return;

    const article = btn.closest('article');
    const title = article?.querySelector('h3')?.textContent?.trim() || 'Détails';
    openModal(title);
  });

  // Gestion des différents moyens de fermeture (croix, backdrop, Escape)
  modalCloseBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.style.display === 'block') {
      closeModal();
    }
  });

  // ===================================
  // Changement de thème (clair / sombre)
  // ===================================

  // Ajoute un bouton de bascule de thème dans le header (si absent)
  const header = document.querySelector('header');
  if (header && !header.querySelector('.theme-toggle')) {
    const themeBtn = makeButton('Mode sombre', ['theme-toggle']);
    header.appendChild(themeBtn);

    
    const updateThemeBtnLabel = () => {
      const isDark = document.body.classList.contains('dark-theme');
      themeBtn.textContent = isDark ? 'Mode clair' : 'Mode sombre';
    };

    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-theme');
      updateThemeBtnLabel();
    });

    updateThemeBtnLabel();
  }


});
