const keys = document.querySelectorAll('.key');

keys.forEach((key) => {
  key.addEventListener('click', () => playNote(key));
});

function playNote(key) {
    const noteAudio = document.getElementById(key.dataset.note);
    noteAudio.currentTime = 0;
    /* plays the note */
    noteAudio.play();
    // add a class
    key.classList.add('active');
    // listen for when sound has ended
    noteAudio.addEventListener('ended', () => {
        key.classList.remove('active');
    });
        // keyboard
     const WHITE_KEYS = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];
     const BLACK_KEYS = ['s', 'd', 'g', 'h', 'j'];
        // click on keys
     const whiteKeys = document.querySelectorAll('.key.white');
     const blackKeys = document.querySelectorAll('.key.black');

     document.addEventListener('keydown', (e) => {
        // Get the key 
     const key = e.key;
     const whiteKeyIndex = WHITE_KEYS.indexOf(key);
     const blackKeyIndex = BLACK_KEYS.indexOf(key);

     if (whiteKeyIndex > -1) {
        playNote(whiteKeys[whiteKeyIndex]);
     }

     if (blackKeyIndex > -1) {
     playNote(blackKeys[blackKeyIndex]);
  }
 });
if (e.repeat) {
    return;
}
}