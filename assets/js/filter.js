(function () {
  var bars = document.querySelectorAll("[data-filter-bar]");
  Array.prototype.forEach.call(bars, function (bar) {
    var id = bar.getAttribute("data-filter-bar");
    var list = document.getElementById(id);
    if (!list) return;
    var buttons = bar.querySelectorAll("button[data-filter]");
    var items = list.querySelectorAll("[data-item]");
    var groups = list.querySelectorAll("[data-group]");
    var count = document.querySelector('[data-count="' + id + '"]');
    var none = document.querySelector("[data-none]");
    var values = Array.prototype.map.call(buttons, function (b) { return b.getAttribute("data-filter"); });

    function apply(value) {
      var shown = 0;
      Array.prototype.forEach.call(items, function (item) {
        var match = value === "all" ||
          (value === "favorite" && item.getAttribute("data-favorite") === "true") ||
          item.getAttribute("data-category") === value;
        item.hidden = !match;
        if (match) shown += 1;
      });
      Array.prototype.forEach.call(groups, function (group) {
        group.hidden = !group.querySelector("[data-item]:not([hidden])");
      });
      Array.prototype.forEach.call(buttons, function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === value));
      });
      if (count) {
        count.textContent = shown + " " + (shown === 1 ? count.getAttribute("data-one") : count.getAttribute("data-many"));
      }
      if (none) none.hidden = shown > 0;
      var hash = value === "all" ? "" : "#" + value;
      if (window.location.hash !== hash) {
        history.replaceState(null, "", window.location.pathname + hash);
      }
    }

    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener("click", function () { apply(b.getAttribute("data-filter")); });
    });
    function fromHash() {
      var value = window.location.hash.replace("#", "");
      apply(values.indexOf(value) !== -1 ? value : "all");
    }
    window.addEventListener("hashchange", fromHash);
    bar.hidden = false;
    if (window.location.hash) fromHash();
  });
})();
