---
layout: none
---
(() => {
  const link = document.getElementById('contact-link');
  const dialog = document.getElementById('contact-dialog');
  if (!dialog.showModal) return;

  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', (event) => {
    event.preventDefault();
    // Keep the theme's smooth-scroll handler from following the fallback link.
    event.stopImmediatePropagation();
    dialog.showModal();
  });

  dialog.querySelector('form').addEventListener('submit', (event) => {
    if (event.submitter && event.submitter.value === 'email') {
      const user = {{ site.author.email_user | jsonify }};
      const domain = {{ site.author.email_domain | jsonify }};
      window.location.href = 'mailto:' + user + '@' + domain;
    }
  });
})();
