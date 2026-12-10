// The skull at the top of every page complains when poked.
(function () {
  var skull = document.querySelector('.skull');
  var bubble = document.querySelector('.bubble');
  if (!skull || !bubble) return;
  var lines = [
    'Oi. Hands off the bandana.',
    'I was a captain once, you know.',
    'That is my eye socket.',
    'Do I come to your house and poke you?',
    'Stop that. I bruise easy. I am mostly bone.',
    'The bar is that way. Probably. Leave me be.',
    'Poke me again and I point you at a library.',
    'Arrr. That one tickled. Do not tell the crew.',
    'I have been dead three hundred years and this is my Tuesday.',
    'Fine. You win. Go download the app.'
  ];
  var i = 0;
  skull.addEventListener('click', function () {
    bubble.textContent = lines[i % lines.length];
    i += 1;
    skull.classList.remove('poked');
    void skull.offsetWidth; // restart the animation
    skull.classList.add('poked');
  });
})();
