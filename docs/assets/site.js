(function () {
  var S = window.SITE || {};
  var b = document.body;
  var page = b.dataset.page || "";
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function fmt(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})$/.exec(iso || "");
    if (!m) return iso || "";
    return parseInt(m[3], 10) + " " + MONTHS[parseInt(m[2], 10) - 1] + " " + m[1] + ", " + m[4];
  }

  var h = '<header class="site-header"><div class="wrap bar">' +
    '<a class="brand" href="index.html"><img class="brand-image" src="images/chery-q.jpg" alt="" width="216" height="144">' + S.name + '</a>' +
    '<div class="right">' +
    (S.whatsappUrl ? '<a class="join" href="' + S.whatsappUrl + '" target="_blank" rel="noopener">Join WhatsApp group</a>' : "") +
    '</div></div>' +
    '<nav class="tabs" aria-label="Sections"><div class="wrap">' +
    (S.tabs || []).map(function (t) {
      return '<a href="' + t.href + '"' + (t.id === page ? ' aria-current="page"' : "") + '>' + t.title + '</a>';
    }).join("") + '</div></nav></header>';
  b.insertAdjacentHTML("afterbegin", h);

  b.insertAdjacentHTML("beforeend",
    '<footer class="site-footer"><div class="wrap">' +
    '<p>Last updated: 2026-11-26 23:38:58' + '</strong></p>' +
    '<p>Unofficial and not affiliated with Chery.</p>' +
    '</div></footer>');

  document.querySelectorAll("a[href]").forEach(function (link) {
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener");
  });

  var active = document.querySelector('.tabs a[aria-current]');
  if (active && active.scrollIntoView) { try { active.scrollIntoView({ inline: "center", block: "nearest" }); } catch (e) {} }
})();
