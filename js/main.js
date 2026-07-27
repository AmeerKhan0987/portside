// Portside — shared interactivity. No dependencies, kept intentionally small
// so it never blocks rendering or hurts Core Web Vitals.

document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav toggle
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  // FAQ accordion (pricing page) — progressive enhancement over
  // plain <button aria-expanded> + <div hidden> markup.
  var faqButtons = document.querySelectorAll('.faq__question');
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var answer = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', String(!expanded));
      if (answer) answer.hidden = expanded;
    });
  });

  // Contact form — this is a static demo build with no backend, so we
  // validate client-side and show a confirmation state rather than
  // actually submitting anywhere. See README for the real-submission note.
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var status = document.getElementById('form-status');
      status.textContent = 'Thanks — a Portside team member will reply within one business day.';
      status.classList.add('is-visible', 'form__status--ok');
      form.reset();
      status.setAttribute('tabindex', '-1');
      status.focus();
    });
  }
});
