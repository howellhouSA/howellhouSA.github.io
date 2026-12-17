// Demo cart: kept in the browser only. There is no checkout and nothing is sent anywhere.
(function () {
  var KEY = 'demo-cart';

  function read() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; }
  }

  function save(lines) {
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) { /* storage blocked */ }
  }

  function render() {
    var lines = read();
    var count = lines.reduce(function (n, l) { return n + l.quantity; }, 0);
    document.querySelectorAll('[data-cart-count]').forEach(function (el) { el.textContent = count; });
    var list = document.querySelector('[data-cart-lines]');
    if (!list) return;
    var empty = document.querySelector('[data-cart-empty]');
    if (empty) empty.hidden = lines.length > 0;
    list.textContent = '';
    lines.forEach(function (l) {
      var li = document.createElement('li');
      li.textContent = l.quantity + ' x ' + l.title;
      list.appendChild(li);
    });
  }

  function toast(text) {
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 2200);
  }

  document.querySelectorAll('[data-product-form]').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var id = form.elements.id.value;
      var quantity = Math.max(1, parseInt(form.elements.quantity.value, 10) || 1);
      var title = document.querySelector('.product-title').textContent;
      var lines = read();
      var line = lines.find(function (l) { return l.id === id; });
      if (line) line.quantity += quantity; else lines.push({ id: id, title: title, quantity: quantity });
      save(lines);
      render();
      toast('Added to the demo cart');
    });
  });

  // Close an open menu when clicking elsewhere.
  document.addEventListener('click', function (event) {
    document.querySelectorAll('details.menu[open]').forEach(function (menu) {
      if (!menu.contains(event.target)) menu.removeAttribute('open');
    });
  });

  render();
})();
