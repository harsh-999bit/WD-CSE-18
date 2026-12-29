const output = document.getElementById("output");
const lenInput = document.getElementById("length");
const lenVal = document.getElementById("lenVal");
const msg = document.getElementById("msg");

function generatePassword() {
  let chars = "abcdefghijklmnopqrstuvwxyz";
  if (document.getElementById("upper").checked) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (document.getElementById("numbers").checked) chars += "0123456789";
  if (document.getElementById("symbols").checked) chars += "!@#$%^&*()-_=+[]{}";

  const length = Number(lenInput.value);
  const bytes = new Uint32Array(length);
  crypto.getRandomValues(bytes);
  output.value = Array.from(bytes, (b) => chars[b % chars.length]).join("");
  msg.textContent = "";
}

lenInput.addEventListener("input", () => {
  lenVal.textContent = lenInput.value;
});
document.getElementById("genBtn").addEventListener("click", generatePassword);
document.getElementById("copyBtn").addEventListener("click", async () => {
  if (!output.value) return;
  await navigator.clipboard.writeText(output.value);
  msg.textContent = "Copied to clipboard!";
});

generatePassword();
