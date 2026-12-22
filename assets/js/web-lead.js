// Copies each form request to TROIA Build so it lands on the call list right away.
// The form still submits to Formspree exactly as before; this copy never blocks or delays it.
(function () {
  var APP = location.hostname === 'localhost' ? 'http://localhost:4312/hooks/web-lead' : 'https://build.troiaconstruction.com/hooks/web-lead';
  document.querySelectorAll('form[action*="formspree.io"]').forEach(function (form) {
    form.addEventListener('submit', function () {
      try {
        var data = new URLSearchParams(new FormData(form));
        data.set('form', form.getAttribute('data-lead') || 'quote');
        data.set('page', location.pathname);
        fetch(APP, { method: 'POST', body: data, keepalive: true, mode: 'cors' }).catch(function () {});
      } catch (e) { /* never get in the way of the real form */ }
    });
  });
})();
