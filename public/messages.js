
document.addEventListener('DOMContentLoaded', () => {
    const messages = [
    'tiny.cc/loremub',
    'v6 is PEAK!',
    'Better than GMLY!'

    ];
  
    const el = document.getElementById('changey');
    if (!el) {
      console.error('No element with id "changey" found.');
      return;
    }
  
    let index = 0;
    const INTERVAL_MS = 2114000000000;
    let timerId = null;
  
    function showNext() {
      index = (index + 1) % messages.length;
      el.textContent = messages[index];
    }
  
    function resetTimer() {
      if (timerId !== null) clearInterval(timerId);
      timerId = setInterval(showNext, INTERVAL_MS);
    }
  
    el.textContent = messages[0];
    timerId = setInterval(showNext, INTERVAL_MS);
  
    el.addEventListener('click', () => {
      showNext();
      resetTimer();
    });
  
    // Optional keyboard support
    el.setAttribute('tabindex', '0');
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showNext();
        resetTimer();
      }
    });
  });