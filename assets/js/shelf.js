(function () {
  var controls = document.querySelector("[data-shelf-controls]");
  var shelves = document.querySelector("[data-shelves]");
  var table = document.querySelector("[data-table]");
  if (!shelves) return;

  var viewButtons = controls ? controls.querySelectorAll("button[data-view]") : [];
  var favButton = controls ? controls.querySelector("button[data-favorites]") : null;
  var panels = shelves.querySelectorAll("[data-panel]");
  var count = document.querySelector("[data-count]");
  var views = Array.prototype.map.call(viewButtons, function (b) { return b.getAttribute("data-view"); });
  var state = { view: "author", favorites: false, picked: table ? table.getAttribute("data-current") : null };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function render() {
    Array.prototype.forEach.call(panels, function (panel) {
      panel.hidden = panel.getAttribute("data-panel") !== state.view;
    });
    shelves.classList.toggle("favorites-only", state.favorites);
    Array.prototype.forEach.call(shelves.querySelectorAll(".spine"), function (spine) {
      spine.classList.toggle("is-picked", spine.getAttribute("data-book") === state.picked);
      if (state.favorites && spine.getAttribute("data-fav") !== "true") {
        spine.setAttribute("tabindex", "-1");
      } else {
        spine.removeAttribute("tabindex");
      }
    });
    Array.prototype.forEach.call(viewButtons, function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-view") === state.view));
    });
    if (favButton) favButton.setAttribute("aria-pressed", String(state.favorites));
    if (count) count.textContent = count.getAttribute(state.favorites ? "data-favs" : "data-all");
    var hash = (state.view === "author" ? "" : state.view) + (state.favorites ? (state.view === "author" ? "" : "-") + "favorites" : "");
    var target = hash ? "#" + hash : "";
    if (window.location.hash !== target) {
      history.replaceState(null, "", window.location.pathname + target);
    }
  }

  function pick(slug) {
    var tpl = document.querySelector('template[data-table-for="' + slug + '"]');
    if (!tpl || !table) return false;
    state.picked = slug;
    table.innerHTML = "";
    table.appendChild(tpl.content.cloneNode(true));
    table.setAttribute("data-current", slug);
    render();
    var top = table.getBoundingClientRect().top;
    if (top > window.innerHeight * 0.85) {
      table.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }
    return true;
  }

  // A first click on a spine puts the book on the reading table; a second click opens it.
  shelves.addEventListener("click", function (e) {
    var spine = e.target.closest ? e.target.closest(".spine") : null;
    if (!spine || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var slug = spine.getAttribute("data-book");
    if (slug === state.picked) return;
    if (pick(slug)) e.preventDefault();
  });

  function fromHash() {
    var h = window.location.hash.replace("#", "");
    state.favorites = /(^|-)favorites$/.test(h) && !!favButton;
    var v = h.replace(/-?favorites$/, "");
    state.view = views.indexOf(v) !== -1 ? v : "author";
    render();
  }

  Array.prototype.forEach.call(viewButtons, function (b) {
    b.addEventListener("click", function () { state.view = b.getAttribute("data-view"); render(); });
  });
  if (favButton) {
    favButton.addEventListener("click", function () { state.favorites = !state.favorites; render(); });
  }
  window.addEventListener("hashchange", fromHash);
  if (controls) controls.hidden = false;
  fromHash();
})();
