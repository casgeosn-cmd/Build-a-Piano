/*connecting the audio file to the icon/button to mouse-click so the audio plays*/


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

if (e.repeat) {
    return;
}
}
