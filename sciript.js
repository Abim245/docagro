const app = document.querySelector('.app');
const cropButtons = document.querySelectorAll('.crop-btn');
const symptomButtons = document.querySelectorAll('.symptom-btn');
const scanButton = document.getElementById('scan-btn');
const screens = document.querySelectorAll('.screen');

cropButtons.forEach(btn => btn.addEventListener('click', () => selectCrop(btn)));
symptomButtons.forEach(btn => btn.addEventListener('click', () => toggleSymptom(btn)));
scanButton.addEventListener('click', simulateScan);

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
function selectCrop(el) {
  document.querySelectorAll('.crop-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
}
function toggleSymptom(el) {
  el.classList.toggle('checked');
  const box = el.querySelector('.chk-box');
  box.textContent = el.classList.contains('checked') ? '✓' : '';
}
function simulateScan() {
  runDiagnosis();
}
function runDiagnosis() {
  showScreen('screen-loading');
  setTimeout(() => showScreen('screen-results'), 2200);
}

