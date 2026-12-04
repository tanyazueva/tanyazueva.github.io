/* Слайдер «до / после»: перетаскивание мышью, пальцем и стрелками с клавиатуры.
   Разметка: [data-ba] с CSS-переменной --pos и скрытым <input type="range"> внутри. */
(function () {
  function init(root) {
    var input = root.querySelector('input[type="range"]');
    if (!input) return;
    var buttons = Array.from(root.querySelectorAll('[data-ba-position]'));
    var pointerId = null;

    function set(value) {
      var v = Math.max(0, Math.min(100, value));
      root.style.setProperty('--pos', v + '%');
      input.value = String(Math.round(v));
      var selected = null;
      buttons.forEach(function (button) {
        var pressed = v === Number(button.dataset.baPosition);
        button.setAttribute('aria-pressed', String(pressed));
        if (pressed) selected = button;
      });
      root.toggleAttribute('data-ba-full', v === 0 || v === 100);
      input.setAttribute('aria-valuetext', selected ? selected.textContent.trim() : input.value + '%');
    }

    function fromPointer(e) {
      var r = root.getBoundingClientRect();
      return ((e.clientX - r.left) / r.width) * 100;
    }

    input.addEventListener('input', function () { set(Number(input.value)); });
    buttons.forEach(function (button) {
      button.addEventListener('click', function () { set(Number(button.dataset.baPosition)); });
    });

    root.addEventListener('pointerdown', function (e) {
      if (e.button !== 0 || pointerId !== null || e.target.closest('button')) return;
      pointerId = e.pointerId;
      root.setPointerCapture(e.pointerId);
      set(fromPointer(e));
      e.preventDefault();
      input.focus({ preventScroll: true });
    });
    root.addEventListener('pointermove', function (e) {
      if (e.pointerId === pointerId) set(fromPointer(e));
    });
    function stop(e) {
      if (e.pointerId === pointerId) pointerId = null;
    }
    root.addEventListener('pointerup', stop);
    root.addEventListener('pointercancel', stop);
    root.addEventListener('lostpointercapture', stop);

    set(Number(input.value));
  }

  document.querySelectorAll('[data-ba]').forEach(init);
})();
