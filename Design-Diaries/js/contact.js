/* ==========================================================================
   DESIGN DIARIES — CONTACT.JS
   Client-side validation for the enquiry form before it posts to FormSubmit
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  var form = document.getElementById('contactForm');
  if (!form) return;

  var submitBtn = document.getElementById('submitBtn');

  var validators = {
    name: function (v) { return v.trim().length >= 2; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
    phone: function (v) { return v.trim() === '' || /^[0-9+\-\s()]{7,15}$/.test(v.trim()); },
    service: function (v) { return v.trim() !== ''; },
    message: function (v) { return v.trim().length >= 10; }
  };

  var messages = {
    name: 'Please enter your name (at least 2 characters).',
    email: 'Please enter a valid email address.',
    phone: 'Please enter a valid phone number.',
    service: 'Please select the service you need.',
    message: 'Please tell us a little more (at least 10 characters).'
  };

  function validateField(field) {
    var name = field.name;
    if (!validators[name]) return true;

    var group = field.closest('.form-group');
    var valid = validators[name](field.value);

    if (group) {
      group.classList.toggle('invalid', !valid);
      var errorEl = group.querySelector('.form-error');
      if (errorEl) errorEl.textContent = messages[name];
    }
    return valid;
  }

  /* Live validation on blur */
  ['name', 'email', 'phone', 'service', 'message'].forEach(function (fieldName) {
    var field = form.querySelector('[name="' + fieldName + '"]');
    if (field) {
      field.addEventListener('blur', function () { validateField(field); });
      field.addEventListener('input', function () {
        var group = field.closest('.form-group');
        if (group && group.classList.contains('invalid')) validateField(field);
      });
    }
  });

  /* Validate all + show success state before allowing FormSubmit POST */
  form.addEventListener('submit', function (e) {
    var fields = ['name', 'email', 'phone', 'service', 'message'];
    var allValid = true;

    fields.forEach(function (fieldName) {
      var field = form.querySelector('[name="' + fieldName + '"]');
      if (field && !validateField(field)) allValid = false;
    });

    if (!allValid) {
      e.preventDefault();
      var firstInvalid = form.querySelector('.form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea');
      if (firstInvalid) {
        firstInvalid.focus();
        firstInvalid.closest('.form-group').scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    /* Valid — show a brief loading state on the button.
       The form's native action/method (FormSubmit.co) then handles the
       real POST + redirect to thankyou.html, so we do not call
       preventDefault() here. */
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner"></span> Sending...';
    }
  });

});
