/**
 * Light client-side checks for the Web3Forms pages.
 * Valid submissions still POST normally so the thanks page animation can run.
 */
(function () {
  var EXAMPLE_EMAIL = /@(?:example)\.(?:com|org|net)$/i;
  var TELEGRAM_LINK = /(?:https?:\/\/)?(?:t\.me\/|telegram\.(?:me|org|dog)\/)/i;

  function textFields(form) {
    var parts = [];
    var nodes = form.querySelectorAll('textarea, input[type="text"], input[type="url"], input[type="tel"], input:not([type])');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.name || el.name === 'botcheck' || el.name === 'access_key') continue;
      parts.push(el.value || '');
    }
    return parts.join('\n');
  }

  function emailAddress(form) {
    var el = form.querySelector('input[type="email"], input[name="email"]');
    return el ? String(el.value || '').trim() : '';
  }

  function captchaValue(form) {
    var el = form.querySelector('textarea[name="h-captcha-response"]');
    return el ? String(el.value || '').trim() : '';
  }

  function statusEl(form) {
    var el = form.querySelector('.form-status');
    if (!el) {
      el = document.createElement('p');
      el.className = 'form-status';
      el.setAttribute('role', 'alert');
      el.setAttribute('aria-live', 'polite');
      var captcha = form.querySelector('.h-captcha');
      var submitWrap = form.querySelector('button[type="submit"]');
      if (captcha && captcha.parentNode) {
        captcha.parentNode.insertBefore(el, captcha.nextSibling);
      } else if (submitWrap && submitWrap.parentNode) {
        submitWrap.parentNode.insertBefore(el, submitWrap);
      } else {
        form.appendChild(el);
      }
    }
    return el;
  }

  function showError(form, message) {
    var el = statusEl(form);
    el.classList.add('err');
    el.classList.remove('ok');
    el.textContent = message;
    if (typeof el.focus === 'function') {
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      try { el.focus({ preventScroll: true }); } catch (err) {}
    }
    if (typeof el.scrollIntoView === 'function') {
      try { el.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (err) {}
    }
  }

  function clearError(form) {
    var el = form.querySelector('.form-status');
    if (!el) return;
    el.textContent = '';
    el.classList.remove('err', 'ok');
  }

  function onSubmit(event) {
    var form = event.currentTarget;
    clearError(form);

    if (EXAMPLE_EMAIL.test(emailAddress(form))) {
      event.preventDefault();
      showError(form, 'Please use a real email address. Addresses at example.com, example.org and example.net aren’t accepted.');
      return;
    }

    if (TELEGRAM_LINK.test(textFields(form))) {
      event.preventDefault();
      showError(form, 'Please leave Telegram links out of this form. Tell us how to reach you in the message instead.');
      return;
    }

    if (!captchaValue(form)) {
      event.preventDefault();
      showError(form, 'Please complete the captcha before sending.');
    }
  }

  function bind(form) {
    form.addEventListener('submit', onSubmit);
  }

  var forms = document.querySelectorAll('form[action*="web3forms.com"]');
  for (var i = 0; i < forms.length; i++) bind(forms[i]);
})();
