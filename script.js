/*
  Projet : Fanpage Rick & Morty - Portfolio Matthias Piet
  Auteur : Matthias Piet
  Date : Novembre 2025
  Fichier : script.js
  Description : Script JavaScript pour les interactions du site (menu mobile, galerie, formulaire)
*/

// Attendre que le DOM soit complètement chargé avant d'exécuter le code
document.addEventListener('DOMContentLoaded', function () {
  
  // ========== MENU MOBILE ==========
  initMobileMenu();
  
  // ========== GALERIE LIGHTBOX ==========
  initGalleryLightbox();
  
  // ========== VALIDATION FORMULAIRE ==========
  initFormValidation();
  
});

/**
 * Initialise le menu mobile (hamburger)
 * Gère l'ouverture/fermeture du menu de navigation sur petits écrans
 */
function initMobileMenu() {
  const navToggle = document.getElementById('nav-toggle');
  const siteNav = document.getElementById('site-nav');

  // Vérifier que les éléments existent
  if (!navToggle || !siteNav) return;

  // Gestionnaire de clic sur le bouton hamburger
  navToggle.addEventListener('click', function () {
    const isExpanded = this.getAttribute('aria-expanded') === 'true';
    
    // Inverser l'état du menu
    this.setAttribute('aria-expanded', String(!isExpanded));
    
    // Afficher ou masquer le menu
    if (isExpanded) {
      siteNav.style.display = 'none';
    } else {
      siteNav.style.display = 'block';
    }
  });

  // Fermer le menu mobile quand on clique sur un lien
  const navLinks = siteNav.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      // Uniquement sur mobile (largeur <= 820px)
      if (window.innerWidth <= 820) {
        siteNav.style.display = 'none';
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // Réafficher le menu en mode desktop lors du redimensionnement
  window.addEventListener('resize', function() {
    if (window.innerWidth > 820) {
      siteNav.style.display = '';
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

/**
 * Initialise la galerie avec système lightbox
 * Permet d'agrandir les images en cliquant dessus
 */
function initGalleryLightbox() {
  const galleryImages = document.querySelectorAll('.gallery-image');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.querySelector('.lightbox-close');

  // Vérifier que la lightbox existe
  if (!lightbox) return;

  // Ajouter un gestionnaire de clic sur chaque image de la galerie
  galleryImages.forEach(image => {
    image.addEventListener('click', function() {
      // Récupérer l'image et sa légende
      const src = this.getAttribute('src');
      const alt = this.getAttribute('alt');
      const caption = this.closest('.gallery-item').querySelector('.gallery-caption h3');
      
      // Afficher la lightbox avec l'image
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      lightboxCaption.textContent = caption ? caption.textContent : alt;
      lightbox.style.display = 'block';
      
      // Empêcher le scroll du body
      document.body.style.overflow = 'hidden';
    });
  });

  // Fermer la lightbox avec le bouton X
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  // Fermer la lightbox en cliquant en dehors de l'image
  lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
      closeLightbox();
    }
  });

  // Fermer la lightbox avec la touche Échap
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && lightbox.style.display === 'block') {
      closeLightbox();
    }
  });

  // Fonction pour fermer la lightbox
  function closeLightbox() {
    lightbox.style.display = 'none';
    document.body.style.overflow = '';
  }
}

/**
 * Initialise la validation du formulaire de contact
 * Valide les champs et affiche des messages d'erreur/succès
 */
function initFormValidation() {
  const form = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  // Vérifier que le formulaire existe
  if (!form || !formMessage) return;

  // Gestionnaire de soumission du formulaire
  form.addEventListener('submit', function(e) {
    e.preventDefault(); // Empêcher l'envoi par défaut
    
    // Réinitialiser les messages d'erreur
    clearErrors();
    
    // Récupérer les valeurs des champs
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');
    
    let isValid = true;

    // Validation du nom
    if (!name.value.trim()) {
      showError('name', 'Veuillez entrer votre nom complet');
      isValid = false;
    } else if (name.value.trim().length < 2) {
      showError('name', 'Le nom doit contenir au moins 2 caractères');
      isValid = false;
    }

    // Validation de l'email
    if (!email.value.trim()) {
      showError('email', 'Veuillez entrer votre adresse email');
      isValid = false;
    } else if (!isValidEmail(email.value.trim())) {
      showError('email', 'Veuillez entrer une adresse email valide');
      isValid = false;
    }

    // Validation du sujet
    if (!subject.value) {
      showError('subject', 'Veuillez choisir un sujet');
      isValid = false;
    }

    // Validation du message
    if (!message.value.trim()) {
      showError('message', 'Veuillez entrer votre message');
      isValid = false;
    } else if (message.value.trim().length < 10) {
      showError('message', 'Le message doit contenir au moins 10 caractères');
      isValid = false;
    }

    // Si le formulaire est valide
    if (isValid) {
      // Afficher un message de succès
      showFormMessage('success', 'Merci ! Votre message a été envoyé avec succès. Je vous répondrai dans les plus brefs délais.');
      
      // Réinitialiser le formulaire après 2 secondes
      setTimeout(() => {
        form.reset();
      }, 2000);
    } else {
      // Afficher un message d'erreur général
      showFormMessage('error', 'Veuillez corriger les erreurs dans le formulaire avant de soumettre.');
    }
  });

  // Gestionnaire pour effacer les erreurs quand l'utilisateur tape
  const inputs = form.querySelectorAll('input, select, textarea');
  inputs.forEach(input => {
    input.addEventListener('input', function() {
      const errorElement = document.getElementById(this.id + '-error');
      if (errorElement) {
        errorElement.style.display = 'none';
        errorElement.textContent = '';
      }
      this.style.borderColor = '';
    });
  });

  /**
   * Affiche un message d'erreur pour un champ spécifique
   * @param {string} fieldId - ID du champ
   * @param {string} message - Message d'erreur à afficher
   */
  function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + '-error');
    
    if (field && errorElement) {
      errorElement.textContent = message;
      errorElement.style.display = 'block';
      field.style.borderColor = '#ff6b6b';
      
      // Scroll vers le champ en erreur (premier seulement)
      if (document.querySelector('.form-error[style*="display: block"]') === errorElement) {
        field.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  /**
   * Efface tous les messages d'erreur du formulaire
   */
  function clearErrors() {
    const errors = form.querySelectorAll('.form-error');
    errors.forEach(error => {
      error.style.display = 'none';
      error.textContent = '';
    });
    
    const fields = form.querySelectorAll('input, select, textarea');
    fields.forEach(field => {
      field.style.borderColor = '';
    });
    
    formMessage.className = 'form-message';
    formMessage.textContent = '';
  }

  /**
   * Affiche un message de succès ou d'erreur général
   * @param {string} type - Type de message ('success' ou 'error')
   * @param {string} message - Message à afficher
   */
  function showFormMessage(type, message) {
    formMessage.className = 'form-message ' + type;
    formMessage.textContent = message;
    formMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /**
   * Valide le format d'une adresse email
   * @param {string} email - Adresse email à valider
   * @returns {boolean} - True si l'email est valide, false sinon
   */
  function isValidEmail(email) {
    // Expression régulière pour valider le format email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}

/**
 * Fonction utilitaire pour détecter si l'utilisateur est sur mobile
 * @returns {boolean} - True si mobile, false sinon
 */
function isMobile() {
  return window.innerWidth <= 820;
}

/**
 * Animation au scroll (optionnel - peut être ajouté plus tard)
 * Détecte quand les éléments entrent dans le viewport et leur ajoute une classe
 */
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observer tous les éléments avec la classe .section
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    observer.observe(section);
  });
}

// Décommenter la ligne ci-dessous pour activer les animations au scroll
// initScrollAnimations();

/* 
 * Note : Ce script peut être étendu avec d'autres fonctionnalités :
 * - Système de thème clair/sombre
 * - Recherche en temps réel
 * - Filtres pour la galerie
 * - Envoi réel du formulaire via API (fetch)
 * - Animations avancées
 * - etc.
 */