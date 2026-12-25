const KM_PER_AU = 149597870.7;
const KM_PER_LY = 9460730472580.8;

function getKmValue() {
  const input = document.getElementById("kmInput").value;
  const km = parseFloat(input);

  if (isNaN(km) || km < 0) {
    document.getElementById("result").textContent = "Please enter a valid positive number.";
    return null;
  }
  return km;
}

function convertToAU() {
  const km = getKmValue();
  if (km === null) return;

  const au = km / KM_PER_AU;
  document.getElementById("result").textContent = `${au.toExponential(4)} AU`;
}

function convertToLY() {
  const km = getKmValue();
  if (km === null) return;

  const ly = km / KM_PER_LY;
  document.getElementById("result").textContent = `${ly.toExponential(4)} Light Years`;
}
