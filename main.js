(function () {
  var btn = document.getElementById("menubtn");
  var menu = document.getElementById("mobmenu");
  if (!btn || !menu) return;
  btn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    btn.innerHTML = open ? "&#10005;" : "&#9776;";
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
      menu.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      btn.innerHTML = "&#9776;";
    }
  });
})();
