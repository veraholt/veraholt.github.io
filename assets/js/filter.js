(function () {
  var WORDS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen", "Twenty"];
  function words(n) { return n <= 20 ? WORDS[n] : String(n); }

  var bars = document.querySelectorAll("[data-filter-bar]");
  Array.prototype.forEach.call(bars, function (bar) {
    var id = bar.getAttribute("data-filter-bar");
    var list = document.getElementById(id);
    if (!list) return;
    var buttons = bar.querySelectorAll("button[data-filter]");
    var items = list.querySelectorAll("[data-item]");
    var count = document.querySelector('[data-count="' + id + '"]');
    var values = Array.prototype.map.call(buttons, function (b) { return b.getAttribute("data-filter"); });

    function apply(value) {
      var shown = 0;
      Array.prototype.forEach.call(items, function (item) {
        var match = value === "all" || (" " + item.getAttribute("data-tags") + " ").indexOf(" " + value + " ") !== -1;
        item.hidden = !match;
        if (match) shown += 1;
      });
      Array.prototype.forEach.call(buttons, function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-filter") === value));
      });
      if (count) {
        count.textContent = words(shown) + " " + (shown === 1 ? count.getAttribute("data-one") : count.getAttribute("data-many"));
      }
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
