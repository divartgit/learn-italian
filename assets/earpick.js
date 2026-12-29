/* earpick.js — слуховий розділювач: почути італійське й вибрати, що саме прозвучало.
   Для мінімальних пар (quattro/quaranta) і для реплік продавця («що він щойно сказав?»).
   Розмітка:
     <div class="earpick" data-prompt="Що прозвучало?"
          data-pool='[["quattro",["quattro","quaranta"],0], ...]'></div>
   Кожен запис: [що вимовити, [варіанти], індекс правильного].
   Порядок записів перемішується; варіанти лишаються на місці, бо позиція тут інформації не несе —
   учень чує звук, а не читає підказку. */
(function () {
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function build(el) {
    var pool;
    try { pool = JSON.parse(el.dataset.pool); } catch (e) { return; }
    var order = shuffle(pool.map(function (_, i) { return i; }));
    var pos = 0, right = 0, done = 0;

    el.innerHTML =
      '<p class="q">' + (el.dataset.prompt || 'Натисни ▶ і вибери, що прозвучало.') + '</p>' +
      '<div class="drill-row">' +
        '<button class="speak" type="button">▶ послухати</button>' +
        '<button class="speak slow" type="button">▶ повільно</button>' +
      '</div>' +
      '<div class="opts"></div>' +
      '<p class="fb"></p><p class="drill-score"></p>';

    var playBtn = el.querySelector('.speak:not(.slow)');
    var slowBtn = el.querySelector('.speak.slow');
    var opts = el.querySelector('.opts');
    var fb = el.querySelector('.fb');
    var score = el.querySelector('.drill-score');
    var locked = false;

    function current() { return pool[order[pos]]; }

    function render(auto) {
      var item = current();
      playBtn.dataset.say = item[0];
      slowBtn.dataset.say = item[0];
      slowBtn.dataset.slow = '1';
      opts.innerHTML = '';
      item[1].forEach(function (label, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'opt';
        b.textContent = label;
        b.dataset.i = i;
        opts.appendChild(b);
      });
      fb.className = 'fb';
      fb.textContent = '';
      locked = false;
      // Перше відтворення — тільки з натискання: браузери блокують звук без жесту користувача.
      if (auto === true) playBtn.click();
    }

    function tally() {
      score.textContent = done
        ? 'Пройдено ' + done + '/' + pool.length + ' · з першого разу правильно: ' + right
        : '';
    }

    opts.addEventListener('click', function (e) {
      var b = e.target.closest('button.opt');
      if (!b || locked) return;
      locked = true;
      var item = current();
      var ok = Number(b.dataset.i) === item[2];
      done++; if (ok) right++;
      opts.querySelectorAll('.opt').forEach(function (o) {
        o.disabled = true;
        if (Number(o.dataset.i) === item[2]) o.classList.add('right');
      });
      if (!ok) b.classList.add('wrong');
      fb.className = 'fb shown ' + (ok ? 'ok' : 'no');
      fb.innerHTML = '<b>' + (ok ? 'Так' : 'Ні') + '</b> — прозвучало <i>' + item[1][item[2]] + '</i>. '
        + (item[3] || 'Послухай ще раз повільно, перш ніж іти далі.');
      tally();
      pos++;
      if (pos < pool.length) {
        var next = document.createElement('button');
        next.type = 'button';
        next.className = 'drill-check';
        next.textContent = 'далі →';
        next.addEventListener('click', function () { render(true); });
        fb.appendChild(document.createElement('br'));
        fb.appendChild(next);
      } else {
        fb.appendChild(document.createElement('br'));
        var end = document.createElement('span');
        end.textContent = 'Коло пройдено. Онови сторінку, щоб пройти ще раз у новому порядку.';
        fb.appendChild(end);
      }
    });

    render(false);
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.earpick').forEach(build);
  });
})();
