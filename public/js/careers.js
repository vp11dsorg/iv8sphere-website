/* iv8Sphere — Careers page. jQuery only for filter / search / detail switching.
 * All role content is server-rendered in the HTML (SEO + no-JS fallback);
 * this script only shows and hides it. No HTML injection, no user data, no eval.
 * Detail text is rendered with .text() where it is built dynamically.
 */
(function ($) {
  'use strict';
  $(function () {
    var $cards = $('.role-card');
    var $details = $('.role-detail');
    var $roleSelect = $('#apply-role');
    var $search = $('#careers-search');

    function showRole(slug) {
      $details.attr('hidden', true);
      var $d = $details.filter('[data-role="' + slug + '"]');
      $d.removeAttr('hidden');
      $cards.removeClass('active');
      $cards.filter('[data-role="' + slug + '"]').addClass('active');
      if ($roleSelect.length) $roleSelect.val(slug);
      var panel = document.getElementById('career-detail');
      if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    function applyFilters() {
      var q = ($search.val() || '').toLowerCase().trim();
      var f = $('.filter-btn.active').data('filter') || 'all';
      $cards.each(function () {
        var $c = $(this);
        var catOk = f === 'all' || $c.data('category') === f;
        var text = ($c.data('search') || '').toLowerCase();
        var qOk = q === '' || text.indexOf(q) !== -1;
        $c.toggle(catOk && qOk);
      });
    }

    $('.filter-btn').on('click', function () {
      $('.filter-btn').removeClass('active').attr('aria-pressed', 'false');
      $(this).addClass('active').attr('aria-pressed', 'true');
      applyFilters();
    });

    $search.on('input', applyFilters);

    $cards.on('click', function () {
      showRole($(this).data('role'));
    });

    $cards.on('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showRole($(this).data('role'));
      }
    });

    // "Apply for this role" inside a detail block: set the form role, focus it.
    $('[data-apply-role]').on('click', function () {
      var slug = $(this).data('apply-role');
      if ($roleSelect.length) $roleSelect.val(slug);
      var form = document.getElementById('apply-form');
      if (form) form.scrollIntoView({ behavior: 'smooth', block: 'start' });
      var name = document.getElementById('apply-name');
      if (name) name.focus({ preventScroll: true });
    });

    // Keep the form role select in sync if the visitor changes it by hand.
    $roleSelect.on('change', function () {
      showRole($(this).val());
    });
  });
})(jQuery);
