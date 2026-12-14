class Synthesizer {
  constructor() {
    this.audioContext = new AudioContext();
    this.oscillator = this.audioContext.createOscillator();

    this.oscillator.type = "sine";
    this.oscillator.connect(this.audioContext.destination);
  }
  setFrequency(frequency) {
    this.oscillator.frequency.value = frequency;
  }
  
  setWave(wave){
    this.oscillator.type = wave;
  }
  play() {
    this.audioContext.resume();
    this.oscillator.start();
  }
  stop() {
    
    this.oscillator.stop();
  }
}


const synth = new Synthesizer();


const frequency = document.getElementById("frequency");
const wave = document.getElementById("wave");
const display = document.getElementById("display");

wave.onchange = () => {
  synth.setWave(wave.value);
}

frequency.oninput = () => {
  synth.setFrequency(Number(frequency.value));
  display.textContent = frequency.value + " Hz";
};


document.getElementById('play').onclick = () => {
  synth.play();
}

document.getElementById('stop').onclick = () => {
  synth.stop();
}
