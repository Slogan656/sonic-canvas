const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Logic for playing synthesized tones
function playTone(note) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth'; // Complex wave for richer sound
    osc.frequency.setValueAtTime(getFreq(note), audioCtx.currentTime);
    
    gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.6);
}

function getFreq(note) {
    const freqs = { 'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F3': 174.61 };
    return freqs[note] || 440;
}

// Attach events to pads
document.querySelectorAll('.pad').forEach(pad => {
    pad.addEventListener('click', () => {
        if (audioCtx.state === 'suspended') audioCtx.resume();
        playTone(pad.dataset.note);
    });
});

console.log("SonicForge Engine Initialized");
