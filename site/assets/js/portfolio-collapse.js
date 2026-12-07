// Collapsible portfolio groups. Every group starts compact; the toggle in its heading expands it.
(function () {
  var headings = document.querySelectorAll('.portfolio-section-heading[data-collapse-target]');
  Array.prototype.forEach.call(headings, function (heading) {
    var grid = document.getElementById('portfolio-grid-' + heading.getAttribute('data-collapse-target'));
    var toggle = heading.querySelector('.portfolio-collapse-toggle');
    if (!grid || !toggle) return;
    toggle.setAttribute('aria-controls', grid.id);
    toggle.addEventListener('click', function () {
      var expand = grid.classList.contains('is-collapsed');
      grid.classList.toggle('is-collapsed', !expand);
      toggle.setAttribute('aria-expanded', String(expand));
      toggle.setAttribute('aria-label', expand ? 'Collapse section' : 'Expand section');
    });
  });
})();
