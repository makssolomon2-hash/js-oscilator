//OSC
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


// JS Classes

class Robot {
  constructor(name , message){
    this.name = name;
    this.energy = 100;
    this.message = message;
  }
  sayHello(){
    console.log(`Hi! Im ${this.name} and ${this.message}`)
  }
}

const robot1 = new Robot("R2D2", "Im a robot!");
const robot2 = new Robot("R3D3", "Im a robot 2!");
const robot3 = new Robot("R4D4", "Im a robot 3!");

robot1.sayHello();
robot2.sayHello();
robot3.sayHello();

