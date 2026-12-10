// The skull complains when poked. Works for the skull in the phone (home page) and the icon on the other pages.
(function () {
  var button = document.querySelector('.poke, .skull');
  var bubble = document.querySelector('.bubble, .says');
  if (!button || !bubble) return;
  var shaker = button.closest('.phone') || button;
  var lines = [
    'Oi! Hands off me bandana!',
    'I was a captain once, ye know.',
    'That be me eye socket, ye bilge rat!',
    'Do I sail to yer house and poke ye?',
    'Belay that! I bruise easy. I be mostly bone.',
    'The tavern be that way. Probably. Leave me be.',
    'Poke me again and I point ye at a library.',
    'Arrr. That one tickled. Tell the crew and ye walk the plank.',
    'Three hundred years dead and this be me Tuesday.',
    'Fine. Ye win. Go fetch the app, ye scallywag.'
  ];
  var i = 0;
  button.addEventListener('click', function () {
    bubble.textContent = lines[i % lines.length];
    i += 1;
    shaker.classList.remove('poked');
    void shaker.offsetWidth; // restart the animation
    shaker.classList.add('poked');
  });
})();
