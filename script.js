const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

let cur = "0", first = null, op = null, reset = false;
const show = () => (display.value = cur);

function inputNum(n) {
  cur = reset || cur === "Error" ? n : cur === "0" ? n : cur + n;
  reset = false;
  show();
}

function inputDot() {
  if (reset || cur === "Error") { cur = "0"; reset = false; }
  if (!cur.includes(".")) cur += ".";
  show();
}

function setOp(nextOp) {
  if (cur === "Error") return;
  first = Number(cur);
  op = nextOp;
  reset = true;
}

function calc() {
  if (!op || reset) return;
  const second = Number(cur);
  const ops = { "+": first + second, "-": first - second, "*": first * second };
  let res = op === "/" ? (second === 0 ? "Error" : first / second) : ops[op];
  cur = res === "Error" ? "Error" : String(Number(res.toFixed(10)));
  first = op = null;
  reset = true;
  show();
}

function clearAll() {
  cur = "0"; first = op = null; reset = false;
  show();
}

function delChar() {
  cur = reset || cur === "Error" || cur.length === 1 ? "0" : cur.slice(0, -1);
  reset = false;
  show();
}

buttons.addEventListener("click", ({ target: b }) => {
  if (b.dataset.number !== undefined) return inputNum(b.dataset.number);
  if (b.dataset.operator) return setOp(b.dataset.operator);
  const actions = { decimal: inputDot, calculate: calc, clear: clearAll, delete: delChar };
  actions[b.dataset.action]?.();
});