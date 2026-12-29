/* recall.js — free-recall card. The user must produce the answer aloud BEFORE revealing.
   Markup:
     <div class="recall">
       <p class="prompt">Say it in Italian: "a coffee, please"</p>
       <button class="reveal">I've said it — show me</button>
       <div class="answer"> …phrase card… </div>
     </div>
   Effortful retrieval is the point; the reveal is deliberately gated behind a click. */
document.addEventListener('click', function (e) {
  var btn = e.target.closest('.recall .reveal');
  if (!btn) return;
  var card = btn.closest('.recall');
  card.querySelector('.answer').classList.add('shown');
  btn.remove();
});
