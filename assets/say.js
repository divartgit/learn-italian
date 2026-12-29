/* say.js — озвучка італійського тексту голосом пристрою.
   Розмітка: <button class="speak" data-say="Può ripetere?">▶</button>; data-slow="1" — повільно. */
(function () {
  function warn() {
    if (document.querySelector('.no-voice')) return;
    var h = document.querySelector('h1');
    if (!h) return;
    var p = document.createElement('p');
    p.className = 'no-voice';
    p.textContent = 'Тут немає італійського голосу. Відкрий сторінку в Safari або Chrome, а не всередині месенджера. '
      + 'Якщо не допомогло, додай італійську мову в налаштуваннях озвучення тексту на пристрої.';
    h.insertAdjacentElement('afterend', p);
  }
  var synth = window.speechSynthesis;
  if (!synth) { warn(); return; }

  var GOOD = /alice|federica|emma|luca|google|elsa|isabella/i;
  function pick() {
    var it = synth.getVoices().filter(function (v) { return /^it([-_]|$)/i.test(v.lang); });
    return it.filter(function (v) { return GOOD.test(v.name); })[0] || it[0] || null;
  }
  setTimeout(function () { if (synth.getVoices().length && !pick()) warn(); }, 2500);

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('button.speak');
    if (!btn || !btn.dataset.say) return;
    synth.cancel();
    var u = new SpeechSynthesisUtterance(btn.dataset.say);
    u.lang = 'it-IT';
    var v = pick();
    if (v) u.voice = v;
    u.rate = btn.dataset.slow ? 0.6 : 0.9;
    btn.dataset.playing = '1';
    u.onend = u.onerror = function () { delete btn.dataset.playing; };
    synth.speak(u);
  });
})();
