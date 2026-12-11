(function () {
  var controls = document.querySelector("[data-shelf-controls]");
  var shelves = document.querySelector("[data-shelves]");
  if (!controls || !shelves) return;
  var viewButtons = controls.querySelectorAll("button[data-view]");
  var favButton = controls.querySelector("button[data-favorites]");
  var panels = shelves.querySelectorAll("[data-panel]");
  var count = document.querySelector("[data-count]");
  var views = Array.prototype.map.call(viewButtons, function (b) { return b.getAttribute("data-view"); });
  var state = { view: "author", favorites: false };

  function render() {
    Array.prototype.forEach.call(panels, function (panel) {
      var active = panel.getAttribute("data-panel") === state.view;
      panel.hidden = !active;
      if (!active) return;
      Array.prototype.forEach.call(panel.querySelectorAll(".spine"), function (spine) {
        spine.hidden = state.favorites && spine.getAttribute("data-fav") !== "true";
      });
      Array.prototype.forEach.call(panel.querySelectorAll("[data-shelf]"), function (shelf) {
        shelf.hidden = !shelf.querySelector(".spine:not([hidden])");
      });
    });
    Array.prototype.forEach.call(viewButtons, function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-view") === state.view));
    });
    if (favButton) favButton.setAttribute("aria-pressed", String(state.favorites));
    if (count) {
      var n = Number(count.getAttribute(state.favorites ? "data-favs" : "data-all"));
      count.textContent = n + " " + (n === 1 ? "book" : "books");
    }
    var hash = (state.view === "author" ? "" : state.view) + (state.favorites ? (state.view === "author" ? "" : "-") + "favorites" : "");
    var target = hash ? "#" + hash : "";
    if (window.location.hash !== target) {
      history.replaceState(null, "", window.location.pathname + target);
    }
  }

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
  controls.hidden = false;
  fromHash();
})();
