// Sell/Trade page: tab switching + simulated form submission (no backend wired up yet).
document.addEventListener('DOMContentLoaded', function () {
  var tabButtons = document.querySelectorAll('.tab-switch button');
  var panels = document.querySelectorAll('.form-panel');

  function activateTab(btn) {
    tabButtons.forEach(function (b) { b.classList.remove('active'); });
    panels.forEach(function (p) { p.classList.remove('active'); });
    btn.classList.add('active');
    document.getElementById(btn.dataset.target).classList.add('active');
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener('click', function () { activateTab(btn); });
  });

  if (window.location.hash === '#appointment') {
    var apptTab = document.querySelector('.tab-switch button[data-target="appointmentPanel"]');
    if (apptTab) activateTab(apptTab);
  }

  function wireForm(formId, bannerId, buildMessage) {
    var form = document.getElementById(formId);
    var banner = document.getElementById(bannerId);
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var data = Object.fromEntries(new FormData(form).entries());
      banner.querySelector('p').textContent = buildMessage(data);
      banner.classList.add('show');
      banner.scrollIntoView({ behavior: 'smooth', block: 'center' });
      form.reset();
    });
  }

  wireForm('tradeValueForm', 'tradeSuccessBanner', function (data) {
    return 'Thanks ' + data.fullName + ', we received the details on your ' + data.year + ' ' + data.make + ' ' + data.model +
      '. Our team will review your submission and follow up within 1 business day at ' + data.email + '.';
  });

  wireForm('appointmentForm', 'appointmentSuccessBanner', function (data) {
    return 'Thanks ' + data.apptName + ', your in-store offer appointment request for ' + data.apptDate + ' at ' + data.apptTime +
      ' has been received. We will confirm by phone at ' + data.apptPhone + '.';
  });
});
