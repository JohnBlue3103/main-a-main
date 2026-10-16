# Main à Main — site vitrine

Site statique (HTML / CSS / JS, sans build) d'un interprète français / langue des signes française à Toulouse.

- `index.html` : accueil, prestations, déroulement, engagements, financement, présentation, contact
- `mentions-legales.html`
- `css/style.css`, `js/main.js` (menu mobile, formulaire qui ouvre la messagerie)
- `assets/logo.svg`

Ouvrir `index.html` dans un navigateur suffit pour le voir.

## À compléter avant la mise en ligne

Tout ce qui est surligné en jaune sur le site (classe `a-completer`) :

- nom et prénom de l'interprète, diplôme, parcours, expérience (section « Qui suis-je ») ;
- numéro pour SMS / WhatsApp (section Contact) ;
- l'adresse de contact est codée dans `js/main.js` (`ADRESSE_CODEE`, jamais en clair : protection contre les robots) ; la commande pour la changer est en commentaire ;
- photo de l'interprète (remplacer le rond « Photo à venir ») ;
- vidéo de présentation en LSF (remplacer le bloc « Présentation en LSF » par une balise `<video>`) : important pour le public sourd ;
- mentions légales : statut, SIRET, adresse, hébergeur ;
- vérifier les textes sur le financement (PCH, Agefiph) avec l'interprète.
