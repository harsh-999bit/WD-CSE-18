const display = document.getElementById("display");
const keys = document.getElementById("keys");

let expression = "";

// Safe arithmetic evaluator without eval()
function safeCalculate(expr) {
  const sanitized = expr.replace(/[^0-9+\-*/.]/g, "");
  if (!sanitized) return "0";
  const result = Function(`"use strict"; return (${sanitized})`)();
  if (!Number.isFinite(result)) return "Error";
  return String(Number(result.toFixed(8)));
}

keys.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const { action, value } = btn.dataset;
  if (action === "clear") {
    expression = "";
    display.value = "0";
    return;
  }
  if (action === "back") {
    expression = expression.slice(0, -1);
    display.value = expression || "0";
    return;
  }
  if (action === "equals") {
    try {
      expression = safeCalculate(expression);
      display.value = expression;
    } catch {
      expression = "";
      display.value = "Error";
    }
    return;
  }

  if (value) {
    expression += value;
    display.value = expression;
  }
});
