const tossCountInput = document.getElementById("tossCount");
const headProbabilityInput = document.getElementById("headProbability");
const biasLabel = document.getElementById("biasLabel");
const runButton = document.getElementById("runButton");
const resetButton = document.getElementById("resetButton");
const headsCountEl = document.getElementById("headsCount");
const tailsCountEl = document.getElementById("tailsCount");
const empiricalProbabilityEl = document.getElementById("empiricalProbability");
const expectedProbabilityEl = document.getElementById("expectedProbability");
const differenceValueEl = document.getElementById("differenceValue");
const lawMessageEl = document.getElementById("lawMessage");
const historyEl = document.getElementById("history");

function formatProbability(value) {
  return Number(value).toFixed(4);
}

function updateBiasLabel() {
  biasLabel.textContent = formatProbability(headProbabilityInput.value);
  expectedProbabilityEl.textContent = formatProbability(
    headProbabilityInput.value,
  );
}

function runSimulation() {
  const tossCount = Math.max(
    10,
    Math.min(1000000, Number(tossCountInput.value)),
  );
  const headProbability = Number(headProbabilityInput.value);

  let heads = 0;
  for (let i = 0; i < tossCount; i += 1) {
    if (Math.random() < headProbability) {
      heads += 1;
    }
  }

  const tails = tossCount - heads;
  const empiricalProbability = heads / tossCount;
  const difference = Math.abs(empiricalProbability - headProbability);

  headsCountEl.textContent = heads;
  tailsCountEl.textContent = tails;
  empiricalProbabilityEl.textContent = formatProbability(empiricalProbability);
  differenceValueEl.textContent = formatProbability(difference);

  lawMessageEl.textContent =
    tossCount >= 1000
      ? "As the number of tosses increases, the empirical probability should get closer to the expected value."
      : "For smaller samples, expect bigger deviation; larger samples reduce the average difference.";

  addHistoryEntry(
    tossCount,
    headProbability,
    heads,
    tails,
    empiricalProbability,
    difference,
  );
}

function addHistoryEntry(
  tossCount,
  headProbability,
  heads,
  tails,
  empiricalProbability,
  difference,
) {
  const item = document.createElement("div");
  item.className = "history-item";
  item.innerHTML = `
    <div><strong>Tosses:</strong> ${tossCount}</div>
    <div><strong>Bias:</strong> ${formatProbability(headProbability)}</div>
    <div><strong>Heads:</strong> ${heads}</div>
    <div><strong>Empirical P(Heads):</strong> ${formatProbability(empiricalProbability)}</div>
    <div><strong>Diff:</strong> ${formatProbability(difference)}</div>
  `;
  historyEl.prepend(item);

  while (historyEl.children.length > 8) {
    historyEl.removeChild(historyEl.lastChild);
  }
}

function resetSimulation() {
  tossCountInput.value = 1000;
  headProbabilityInput.value = 0.5;
  updateBiasLabel();
  headsCountEl.textContent = "0";
  tailsCountEl.textContent = "0";
  empiricalProbabilityEl.textContent = "0.0000";
  differenceValueEl.textContent = "0.0000";
  lawMessageEl.textContent =
    "Adjust the toss count and bias, then press Run Simulation.";
  historyEl.innerHTML = "";
}

headProbabilityInput.addEventListener("input", updateBiasLabel);
runButton.addEventListener("click", runSimulation);
resetButton.addEventListener("click", resetSimulation);

updateBiasLabel();
