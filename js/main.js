// Adresse qui reçoit les demandes du formulaire (à remplacer par la vraie)
const EMAIL_CONTACT = 'contact@main-a-main.fr';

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

    location.href = `mailto:${EMAIL_CONTACT}?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    document.getElementById('message-envoi')?.classList.add('visible');
  });
}
