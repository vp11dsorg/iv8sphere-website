/* iv8Sphere — secure form handler (Careers + Contact).
 * - POST only, to the endpoint in data-endpoint. No GET with personal data.
 * - Honeypot field (name="website"): bots fill it, humans never see it.
 *   A filled honeypot gets a silent generic "thank you" — never an error
 *   that tells the bot it was caught.
 * - Cloudflare Turnstile: the token must be present before anything is sent.
 * - SAMPLE MODE: if the endpoint still contains "SAMPLE", nothing is sent
 *   anywhere. The form shows the submission as plain text (textContent only)
 *   plus a clear "sample mode" notice, so nobody is told a message was sent
 *   when it was not.
 * - User input is NEVER inserted as HTML — only textContent.
 * - No file uploads, no eval, no external calls except the form endpoint
 *   and Turnstile (both named in the Content-Security-Policy).
 */
(function () {
  'use strict';

  function setText(el, text) {
    if (el) el.textContent = text;
  }

  function showBox(form, kind, text) {
    var box = form.querySelector('[data-status]');
    if (!box) return;
    box.hidden = false;
    box.setAttribute('data-kind', kind);
    setText(box, text);
  }

  function buildSummary(form) {
    var data = new FormData(form);
    var lines = [];
    var order = ['name', 'email', 'company', 'role', 'link', 'budget', 'practice', 'message'];
    order.forEach(function (key) {
      var v = data.get(key);
      if (v !== null && String(v).trim() !== '') lines.push(key + ': ' + String(v));
    });
    return lines.join('\n');
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Copy-brief button (Contact, sample mode): copies the plain-text brief.
    var copyBtn = document.getElementById('copy-brief');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var pre = document.querySelector('[data-sample-text]');
        if (!pre) return;
        navigator.clipboard.writeText(pre.textContent).then(function () {
          var c = document.getElementById('copied');
          if (c) c.hidden = false;
        });
      });
    }

    var forms = document.querySelectorAll('form.secure-form');
    forms.forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var status = form.querySelector('[data-status]');
        var sampleBox = form.querySelector('[data-sample-box]');
        var samplePre = form.querySelector('[data-sample-text]');
        if (status) status.hidden = true;
        if (sampleBox) sampleBox.hidden = true;

        // Honeypot — silently accept, send nothing.
        var hp = form.querySelector('input[name="website"]');
        if (hp && hp.value) {
          showBox(form, 'ok', 'Thank you — we have received your submission.');
          form.reset();
          return;
        }

        if (!form.checkValidity()) {
          form.reportValidity();
          return;
        }

        // Turnstile token must exist. If the Turnstile script never loaded,
        // refuse rather than sending an unprotected submission.
        var tokenInput = form.querySelector('input[name="cf-turnstile-response"]');
        if (!tokenInput || !tokenInput.value) {
          showBox(form, 'error', 'Please complete the security check below, then try again. If it does not load, reload the page.');
          return;
        }

        var endpoint = form.getAttribute('data-endpoint') || '';
        var submitBtn = form.querySelector('button[type="submit"]');
        if (submitBtn) submitBtn.disabled = true;

        // SAMPLE MODE — endpoint not yet replaced with a real Formspree ID.
        if (endpoint.indexOf('SAMPLE') !== -1) {
          if (samplePre) setText(samplePre, buildSummary(form));
          if (sampleBox) sampleBox.hidden = false;
          showBox(form, 'sample', 'Sample mode — this was NOT sent. The form is wired up, but the sample endpoint has not been replaced with a real one yet.');
          if (submitBtn) submitBtn.disabled = false;
          return;
        }

        fetch(endpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' },
          credentials: 'omit',
        })
          .then(function (res) {
            if (!res.ok) throw new Error('send failed');
            showBox(form, 'ok', 'Thank you — we have received your submission.');
            form.reset();
            if (window.turnstile) { try { window.turnstile.reset(); } catch (err) { /* ignore */ } }
          })
          .catch(function () {
            showBox(form, 'error', 'Sorry — that did not send. Please try again, or contact us again later.');
          })
          .finally(function () {
            if (submitBtn) submitBtn.disabled = false;
          });
      });
    });
  });
})();
