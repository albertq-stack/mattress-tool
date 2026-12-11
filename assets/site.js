// Mini quizzes on audience pages.
// Each radio value is a score: positive leans hybrid, negative leans memory foam.
document.querySelectorAll('form.mini-quiz').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var groups = {};
    form.querySelectorAll('input[type=radio]').forEach(function (r) { groups[r.name] = true; });
    var names = Object.keys(groups), total = 0, missing = false;
    names.forEach(function (n) {
      var c = form.querySelector('input[name="' + n + '"]:checked');
      if (!c) { missing = true; } else { total += parseFloat(c.value); }
    });
    var err = form.querySelector('.form-error');
    var out = form.querySelector('.result');
    if (missing) { err.classList.add('show'); out.classList.remove('show'); return; }
    err.classList.remove('show');
    var key = total >= 2 ? 'hybrid' : (total <= -2 ? 'foam' : 'either');
    var tpl = form.querySelector('template[data-result="' + key + '"]');
    out.innerHTML = tpl.innerHTML;
    out.classList.add('show');
    out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});
