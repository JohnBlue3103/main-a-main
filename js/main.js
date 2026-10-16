// Adresse qui reçoit les demandes : jamais écrite en clair dans le code (les
// robots qui ramassent les adresses e-mail ne la trouvent pas). Elle n'est
// reconstituée qu'au moment où un visiteur l'utilise.
// Pour la changer : node -e 'console.log(JSON.stringify([..."nouvelle@adresse.fr"].map(c=>c.charCodeAt(0)+7).reverse()))'
const ADRESSE_CODEE = [116,118,106,53,115,112,104,116,110,71,62,56,115,104,108,115,53,118,116,112,123];
const adresseContact = () => ADRESSE_CODEE.slice().reverse().map((n) => String.fromCharCode(n - 7)).join('');

// Bouton "Afficher l'adresse" de la section contact
document.querySelectorAll('[data-adresse]').forEach((bouton) => {
  bouton.addEventListener('click', () => {
    const lien = document.createElement('a');
    lien.href = 'mailto:' + adresseContact();
    lien.textContent = adresseContact();
    bouton.replaceWith(lien);
    lien.focus();
  });
});

const chargeLe = Date.now();

// Menu mobile
const burger = document.querySelector('.burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    const ouvert = nav.classList.toggle('ouvert');
    burger.setAttribute('aria-expanded', ouvert);
  });
  nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    nav.classList.remove('ouvert');
    burger.setAttribute('aria-expanded', 'false');
  }));
}

const annee = document.getElementById('annee');
if (annee) annee.textContent = new Date().getFullYear();

// Formulaire : ouvre la messagerie avec la demande rédigée (pas de serveur)
const form = document.getElementById('form-contact');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (id) => (document.getElementById(id)?.value || '').trim();
    // anti-robots : champ invisible rempli, ou envoi moins de 3 s après l'ouverture de la page
    if (v('site_web') || Date.now() - chargeLe < 3000) return;
    const email = document.getElementById('email');
    const message = document.getElementById('message');
    if (!email.value.trim() || !email.checkValidity()) { email.focus(); email.reportValidity(); return; }
    if (!message.value.trim()) { message.focus(); message.reportValidity(); return; }

    const date = v('date') ? new Date(v('date') + 'T00:00:00').toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '';
    const sujet = `Demande d'interprétation — ${v('type')}`;
    const corps = [
      `Type de demande : ${v('type')}`,
      v('nom') ? `Nom : ${v('nom')}` : null,
      `E-mail : ${v('email')}`,
      date ? `Date souhaitée : ${date}` : null,
      v('lieu') ? `Lieu : ${v('lieu')}` : null,
      '',
      v('message'),
    ].filter((l) => l !== null).join('\n');

    location.href = `mailto:${adresseContact()}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    document.getElementById('message-envoi')?.classList.add('visible');
  });
}
