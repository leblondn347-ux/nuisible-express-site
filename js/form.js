// Formulaire « visite diagnostic gratuite ».
// Tant que FORM_ENDPOINT est vide, l'envoi ouvre la messagerie du visiteur
// avec la demande déjà rédigée, adressée à CONTACT_EMAIL.
// Quand un service d'envoi sera choisi, mettre son adresse dans FORM_ENDPOINT :
// la demande partira alors directement, sans ouvrir la messagerie.
const FORM_ENDPOINT = '';
const CONTACT_EMAIL = '[TON EMAIL]';

const form = document.getElementById('form-diagnostic');
const msg = document.getElementById('form-msg');

function show(text, ok) {
  msg.textContent = text;
  msg.className = 'form-msg ' + (ok ? 'ok' : 'err');
  msg.hidden = false;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (form.website.value) return; // piège à robots
  if (!form.reportValidity()) return;

  const data = {
    type: form.type.value,
    etablissement: form.etablissement.value.trim(),
    ville: form.ville.value.trim(),
    telephone: form.telephone.value.trim(),
    probleme: form.probleme.value.trim(),
  };

  if (!FORM_ENDPOINT) {
    const body =
      `Type d'établissement : ${data.type}\n` +
      `Établissement : ${data.etablissement}\n` +
      `Ville : ${data.ville}\n` +
      `Téléphone : ${data.telephone}\n\n` +
      `Problème constaté : ${data.probleme || '-'}`;
    const subject = `Visite diagnostic : ${data.etablissement} (${data.ville})`;
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    show('Votre messagerie va s\'ouvrir avec la demande prête : il ne reste qu\'à l\'envoyer.', true);
    return;
  }

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    show('Merci, votre demande est bien partie. Je vous rappelle sous 24 h.', true);
  } catch {
    show('L\'envoi n\'a pas fonctionné. Appelez-nous directement, ou réessayez dans un instant.', false);
  } finally {
    btn.disabled = false;
  }
});
