/* progress.js — позначка «пройдено» й нагадування повторити через 1, 3, 7, 21 день.
   Зберігається лише в браузері цього пристрою, тому в кожного свій прогрес.
   Урок:  <div class="done-box" data-lesson="0001"></div>
   Зміст: <span class="status" data-status="0001"></span> */
(function () {
  var GAPS = [1, 3, 7, 21], DAY = 864e5, KEY = 'italiano-progress';
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  function save(d) { try { localStorage.setItem(KEY, JSON.stringify(d)); return true; } catch (e) { return false; } }
  function midnight(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function daysLeft(r) {
    var gap = GAPS[Math.min(r.n, GAPS.length) - 1];
    return gap - Math.round((midnight(Date.now()) - midnight(r.at)) / DAY);
  }
  function text(r) {
    if (!r) return 'ще не пройдено';
    var left = daysLeft(r);
    return left <= 0 ? 'час повторити' : 'пройдено · повторити через ' + left + ' дн';
  }
  function paint() {
    var d = load();
    document.querySelectorAll('[data-status]').forEach(function (s) {
      var r = d[s.dataset.status];
      s.textContent = text(r);
      s.classList.toggle('due', !!r && daysLeft(r) <= 0);
    });
    document.querySelectorAll('[data-lesson]').forEach(function (b) {
      var r = d[b.dataset.lesson];
      b.querySelector('p').textContent = r ? 'Статус: ' + text(r) + '.'
        : 'Нагадування зʼявиться у змісті: через 1, 3, 7 і 21 день.';
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-lesson]').forEach(function (b) {
      b.innerHTML = '<button type="button">Урок пройдено</button><p></p>';
      b.querySelector('button').addEventListener('click', function () {
        var d = load(), id = b.dataset.lesson, r = d[id];
        // повторне натискання того самого дня не рахується за нове повторення
        if (r && midnight(r.at) === midnight(Date.now())) { paint(); return; }
        d[id] = { n: (r ? r.n : 0) + 1, at: Date.now() };
        if (save(d)) paint();
        else b.querySelector('p').textContent = 'Браузер не дозволяє зберігати прогрес (приватний режим?).';
      });
    });
    paint();
  });
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    var me = document.querySelector('script[src$="assets/progress.js"]');
    navigator.serviceWorker.register(new URL('../sw.js', me.src));
  }
})();
