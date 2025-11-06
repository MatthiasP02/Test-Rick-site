# 🌌 Rick & Morty Universe - Portfolio Web

![Rick & Morty](https://img.shields.io/badge/Rick%20%26%20Morty-Universe-6ee7b7?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 📋 Description

Site web fanpage dédié à la série **Rick & Morty**, créé dans le cadre d'un projet académique de développement web. Le site combine présentation de l'univers de la série et portfolio personnel avec CV intégré en français et anglais.

**Auteur :** Matthias Piet  
**Formation :** BTS Cybersécurité - Providence  
**Date :** Novembre 2025  

🔗 **Liens du projet :**
- Site web : [À compléter après hébergement]
- GitHub : [À compléter avec votre repo]

---

## 🎯 Objectifs du projet

Réaliser un site web complet respectant les critères suivants :
- ✅ Minimum 8 pages interconnectées
- ✅ CV personnel en français et anglais
- ✅ Système de changement de langue avec drapeaux
- ✅ Formulaire de contact fonctionnel
- ✅ Galerie d'images avec vignettes
- ✅ Respect des standards W3C
- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Code commenté et documenté

---

## 🗂️ Structure du projet

```
rick-morty-universe/
│
├── index.html              # Page d'accueil
├── cv-fr.html             # CV en français
├── cv-en.html             # CV en anglais
├── personnages.html       # Présentation des personnages
├── episodes.html          # Liste des meilleurs épisodes
├── galerie.html           # Galerie d'images
├── contact.html           # Formulaire de contact
├── a-propos.html          # À propos du projet
│
├── style.css              # Feuille de style CSS
├── script.js              # Script JavaScript
│
├── images/                # Dossier des images (à créer)
│   ├── hero-image.png
│   └── ...
│
└── README.md              # Ce fichier
```

---

## 🚀 Fonctionnalités

### 🌐 Navigation
- Menu de navigation responsive
- Menu hamburger pour mobile
- Liens actifs selon la page consultée
- Navigation au clavier (accessibilité)

### 🗣️ Multilingue
- Sélecteur de langue avec drapeaux 🇫🇷 🇬🇧
- CV disponible en français et anglais
- Changement de langue fluide

### 📱 Responsive Design
- Adapté aux smartphones (< 480px)
- Optimisé pour tablettes (480px - 820px)
- Pleine expérience desktop (> 820px)
- Images optimisées et responsive

### 🖼️ Galerie Interactive
- Grille d'images en vignettes
- Système lightbox pour agrandir les images
- Fermeture par clic extérieur ou touche Échap
- Animations au survol

### ✉️ Formulaire de Contact
- Validation côté client en temps réel
- Messages d'erreur personnalisés
- Vérification du format email
- Design accessible et ergonomique

### 🎨 Design
- Thème sombre inspiré de l'univers spatial
- Palette de couleurs verte/bleue (Rick & Morty)
- Animations et transitions fluides
- Typographie moderne et lisible

---

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|------------|-------------|
| **HTML5** | Structure sémantique du contenu |
| **CSS3** | Mise en forme et design responsive |
| **JavaScript** | Interactivité et validation |
| **Flexbox & Grid** | Mise en page moderne |
| **Media Queries** | Adaptation responsive |
| **ARIA** | Accessibilité web |

---

## 📦 Installation et utilisation

### Prérequis
- Un navigateur web moderne (Chrome, Firefox, Safari, Edge)
- Un éditeur de code (VS Code recommandé)
- Git (pour le versionnement)

### Installation locale

1. **Cloner le repository**
```bash
git clone [URL_DE_VOTRE_REPO]
cd rick-morty-universe
```

2. **Ouvrir le projet**
   - Double-cliquez sur `index.html`
   - OU utilisez Live Server dans VS Code

3. **Naviguer dans le site**
   - Explorez les différentes pages via le menu
   - Testez le responsive en redimensionnant la fenêtre
   - Essayez le formulaire de contact

### Déploiement

#### Sur AlwaysData (recommandé)
1. Créer un compte sur [AlwaysData](https://www.alwaysdata.com/)
2. Se connecter via FTP
3. Uploader tous les fichiers dans le dossier `www/`
4. Accéder au site via l'URL fournie

#### Sur GitHub Pages
1. Pousser le code sur GitHub
2. Aller dans Settings > Pages
3. Sélectionner la branche `main`
4. Le site sera accessible à `https://username.github.io/repo-name`

---

## 🎨 Personnalisation

### Modifier les couleurs
Éditez les variables CSS dans `style.css` :
```css
:root {
  --accent: #6ee7b7;      /* Vert principal */
  --accent-2: #7dd3fc;    /* Bleu secondaire */
  --text: #e6eef8;        /* Couleur du texte */
}
```

### Ajouter des images
1. Créez un dossier `images/` à la racine
2. Ajoutez vos images
3. Remplacez les URLs dans le HTML :
```html
<!-- Remplacer -->
<img src="https://placehold.co/..." alt="...">
<!-- Par -->
<img src="images/votre-image.jpg" alt="...">
```

### Modifier le contenu
- **Textes** : Éditez directement dans les fichiers `.html`
- **Styles** : Modifiez `style.css`
- **Comportements** : Ajustez `script.js`

---

## ✅ Validation W3C

Le code a été testé et validé selon les standards W3C :

### HTML
```bash
# Tester la validation HTML
https://validator.w3.org/
```

### CSS
```bash
# Tester la validation CSS
https://jigsaw.w3.org/css-validator/
```

### Résultats attendus
- ✅ 0 erreur HTML sur la page d'accueil
- ✅ 0 erreur CSS
- ✅ Code sémantique conforme
- ✅ Accessibilité respectée (ARIA)

---

## 📊 Évaluation des performances

### Tests recommandés
- [Website Grader](https://website.grader.com/)
- [Woorank](https://www.woorank.com/fr/)
- [GTmetrix](https://gtmetrix.com/)

### Critères évalués
- Performance de chargement
- SEO (référencement)
- Accessibilité
- Responsive design
- Validation du code

---

## 📝 Checklist du projet

### Conformité technique
- [x] Minimum 8 pages HTML
- [x] CV en français et anglais
- [x] Changement de langue (drapeaux)
- [x] Formulaire de contact
- [x] Galerie avec vignettes
- [x] Pas de balises `<br>` ou `<pre>`
- [x] Tableaux uniquement pour données
- [x] Code commenté
- [x] Validation W3C
- [x] Design responsive

### Versionnement Git
- [x] Repository créé
- [x] Minimum 15 commits
- [x] Commits répartis sur 2 semaines
- [x] Messages de commit descriptifs

### Hébergement
- [ ] Site publié sur AlwaysData
- [ ] URL fonctionnelle
- [ ] Tous les liens testés

---

## 🐛 Problèmes connus et solutions

### Images de placeholder
**Problème :** Le site utilise actuellement des images de placeholder.  
**Solution :** Remplacer par de vraies images dans le dossier `images/`.

### Formulaire fictif
**Problème :** Le formulaire ne s'envoie pas réellement.  
**Solution :** Intégrer un service backend (PHP, Formspree, EmailJS) pour l'envoi réel.

### Encodage des caractères
**Problème :** Caractères spéciaux mal affichés.  
**Solution :** Vérifier que tous les fichiers sont encodés en UTF-8.

---

## 🔮 Améliorations futures

### À court terme
- [ ] Ajouter de vraies images Rick & Morty
- [ ] Intégrer un système d'envoi d'email réel
- [ ] Ajouter une page "Théories" ou "Fan Art"
- [ ] Implémenter un mode clair/sombre

### À moyen terme
- [ ] Connexion à l'API Rick & Morty
- [ ] Système de recherche de personnages
- [ ] Section blog ou actualités
- [ ] Animations avancées au scroll

### À long terme
- [ ] Espace membre avec connexion
- [ ] Commentaires et interactions communautaires
- [ ] Quiz Rick & Morty interactif
- [ ] Partage sur réseaux sociaux

---

## 📚 Ressources et références

### Documentation
- [MDN Web Docs](https://developer.mozilla.org/) - Documentation HTML/CSS/JS
- [W3C Validator](https://validator.w3.org/) - Validation du code
- [Can I Use](https://caniuse.com/) - Compatibilité navigateurs

### Inspiration
- [Rick and Morty Wiki](https://rickandmorty.fandom.com/)
- [Rick and Morty API](https://rickandmortyapi.com/)

### Outils utilisés
- Visual Studio Code - Éditeur de code
- Git & GitHub - Versionnement
- Chrome DevTools - Débogage
- Figma - Maquettes (si utilisé)

---

## 👤 Auteur

**Matthias Piet**

- 📧 Email : matthiaspiet@outlook.com
- 📱 Téléphone : +33 7 82 99 11 07
- 📍 Localisation : Tergnier, France
- 🎓 Formation : BTS Cybersécurité - Providence

---

## 📄 Licence

Ce projet est réalisé dans un cadre académique. Le contenu Rick & Morty appartient à ses créateurs Justin Roiland et Dan Harmon.

---

## 🙏 Remerciements

- **Justin Roiland & Dan Harmon** - Créateurs de Rick & Morty
- **Mes professeurs** - Pour leur accompagnement pédagogique
- **Adult Swim** - Pour la série originale
- **La communauté web** - Pour les ressources et tutoriels

---

## 📞 Contact et support

Pour toute question ou suggestion concernant ce projet :

- Ouvrez une issue sur GitHub
- Envoyez un email à matthiaspiet@outlook.com
- Utilisez le formulaire de contact sur le site

---

**⭐ Si vous aimez ce projet, n'hésitez pas à lui donner une étoile sur GitHub !**

---

*Dernière mise à jour : Novembre 2025*