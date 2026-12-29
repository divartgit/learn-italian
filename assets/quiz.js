/* quiz.js — retrieval-practice multiple choice with immediate feedback.
   Markup:
     <div class="quiz">
       <p class="q">Question text</p>
       <div class="opts">
         <button class="opt" data-correct data-why="…">Answer A</button>
         <button class="opt" data-why="…">Answer B</button>
       </div>
       <p class="fb"></p>
     </div>
   Options are shuffled on load so position carries no information. */
(function () {
  function shuffle(nodes, parent) {
    var a = Array.prototype.slice.call(nodes);
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    a.forEach(function (n) { parent.appendChild(n); });
  }

  var answered = 0, correct = 0, total = 0;

  function updateScore() {
    var bar = document.querySelector('[data-score]');
    if (!bar) return;
    bar.textContent = answered === 0
      ? 'Питань: ' + total + '. Відповідай з памʼяті, не підглядаючи вгору.'
      : 'Відповіді: ' + answered + '/' + total + ' · правильно з першого разу: ' + correct
        + (answered === total ? ' · готово.' : '');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var quizzes = document.querySelectorAll('.quiz');
    total = quizzes.length;
    quizzes.forEach(function (q) {
      var opts = q.querySelector('.opts');
      if (opts) shuffle(opts.querySelectorAll('.opt'), opts);
    });
    updateScore();
  });

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.quiz button.opt');
    if (!btn || btn.disabled) return;
    var quiz = btn.closest('.quiz');
    if (quiz.dataset.done) return;
    quiz.dataset.done = '1';

    var isRight = btn.hasAttribute('data-correct');
    var right = quiz.querySelector('.opt[data-correct]');
    quiz.querySelectorAll('.opt').forEach(function (o) { o.disabled = true; });
    right.classList.add('right');
    if (!isRight) btn.classList.add('wrong');

    var fb = quiz.querySelector('.fb');
    if (fb) {
      fb.className = 'fb shown ' + (isRight ? 'ok' : 'no');
      fb.innerHTML = '<b>' + (isRight ? 'Так' : 'Ні') + '</b> — '
        + (btn.dataset.why || right.dataset.why || '');
    }
    answered++; if (isRight) correct++;
    updateScore();
  });
})();
