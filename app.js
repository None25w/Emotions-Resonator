// --- Emotion Data (short sample; expand with all rows you provided)
const emotions = [
  {
    emotion: "Love",
    frequency: 528,
    chakra: "Heart (4th)",
    color: "?? Green",
    insight: "Unconditional acceptance creates wholeness",
    mantra: "I am love",
    breathing: "4-7-8 Breath (4s in, 7s hold, 8s out)",
    sound: "528 Hz Sine Wave",
    song: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    emotion: "Joy",
    frequency: 639,
    chakra: "Sacral (2nd)",
    color: "?? Orange",
    insight: "Pleasure arises from presence",
    mantra: "I embrace delight",
    breathing: "Diaphragmatic Breathing",
    sound: "639 Hz Tuning Fork",
    song: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  }
  // ?? Add the rest of your emotions here
];

// DOM elements
const emotionSelect = document.getElementById("emotionSelect");
const resonateBtn = document.getElementById("resonateBtn");
const playBtn = document.getElementById("playBtn");
const stopBtn = document.getElementById("stopBtn");
const emotionTable = document.querySelector("#emotionTable tbody");

let audioCtx;
let oscillator;
let gainNode;

// Populate dropdown + table
function loadEmotions() {
  emotions.forEach((e, idx) => {
    // dropdown
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = e.emotion;
    emotionSelect.appendChild(opt);

    // table row
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${e.emotion}</td>
      <td>${e.frequency}</td>
      <td>${e.chakra}</td>
      <td>${e.color}</td>
      <td>${e.insight}</td>
      <td>${e.mantra}</td>
      <td>${e.breathing}</td>
      <td>${e.sound}</td>
      <td><audio controls src="${e.song}"></audio></td>
    `;
    emotionTable.appendChild(row);
  });
}

// Start resonance
function playTone(frequency) {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  oscillator = audioCtx.createOscillator();
  gainNode = audioCtx.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);
  gainNode.gain.value = 0.2; // lower volume

  oscillator.start();

  // auto stop after 1 hour
  oscillator.stop(audioCtx.currentTime + 3600);
}

// Stop resonance
function stopTone() {
  if (oscillator) {
    oscillator.stop();
    oscillator.disconnect();
    oscillator = null;
  }
  if (gainNode) {
    gainNode.disconnect();
    gainNode = null;
  }
}

// Event listeners
resonateBtn.addEventListener("click", () => {
  const idx = emotionSelect.value;
  if (idx === "") {
    alert("Please select an emotion first.");
    return;
  }
  playBtn.disabled = false;
  stopBtn.disabled = false;
});

playBtn.addEventListener("click", () => {
  const idx = emotionSelect.value;
  if (idx !== "") {
    const freq = emotions[idx].frequency;
    playTone(freq);
  }
});

stopBtn.addEventListener("click", () => {
  stopTone();
});

// PayPal button setup
paypal.Buttons({
  createOrder: (data, actions) => {
    return actions.order.create({
      purchase_units: [{
        amount: { value: "10.00" }
      }]
    });
  },
  onApprove: (data, actions) => {
    return actions.order.capture().then(details => {
      alert(`Transaction completed by ${details.payer.name.given_name}`);
    });
  }
}).render("#paypal-button-container");

// init
loadEmotions();
