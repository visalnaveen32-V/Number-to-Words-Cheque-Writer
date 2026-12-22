const ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten",
  "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
const TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];

function twoDigits(n) {
  return n < 20 ? ONES[n] : (TENS[Math.floor(n / 10)] + " " + ONES[n % 10]).trim();
}

function numberToWords(n) {
  if (n === 0) return "Zero";
  const parts = [];
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor(n / 100000) % 100;
  const thousand = Math.floor(n / 1000) % 100;
  const hundred = Math.floor(n / 100) % 10;
  const rest = n % 100;
  if (crore) parts.push(numberToWords(crore) + " Crore");
  if (lakh) parts.push(twoDigits(lakh) + " Lakh");
  if (thousand) parts.push(twoDigits(thousand) + " Thousand");
  if (hundred) parts.push(ONES[hundred] + " Hundred");
  if (rest) parts.push(twoDigits(rest));
  return parts.join(" ");
}

function parseAmount(text) {
  const clean = text.replace(/,/g, "").trim();
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(clean)) return null;
  const [r, p = ""] = clean.split(".");
  const amount = { rupees: Number(r), paise: Number(p.padEnd(2, "0")) };
  return amount.rupees || amount.paise ? amount : null;
}

function amountInWords({ rupees, paise }) {
  const words = [];
  if (rupees) words.push(numberToWords(rupees));
  if (paise) words.push((rupees ? "and " : "") + twoDigits(paise) + " Paise");
  return words.join(" ") + " Only";
}

if (typeof document !== "undefined") {
  const $ = id => document.getElementById(id);

  $("write").addEventListener("click", () => {
    const payee = $("payee").value.trim();
    const amount = parseAmount($("amount").value);
    const date = $("date").value;
    const error = !payee ? "Enter the payee name." : !date ? "Select the date."
      : !amount ? "Enter a valid amount (above 0, up to 99,99,99,999.99)." : "";
    $("error").textContent = error;
    if (error) { clearCheque(); return; }
    $("cPayee").textContent = payee;
    $("cDate").textContent = date.split("-").reverse().join("/");
    $("cWords").textContent = amountInWords(amount);
    $("cFigure").textContent = (amount.rupees + amount.paise / 100)
      .toLocaleString("en-IN", { minimumFractionDigits: 2 }) + "/-";
    $("cross").hidden = !$("acpayee").checked;
  });

  function clearCheque() {
    ["cPayee", "cDate", "cWords", "cFigure"].forEach(id => $(id).textContent = "");
    $("cross").hidden = true;
  }

  $("print").addEventListener("click", () => window.print());
  $("clear").addEventListener("click", () => {
    ["payee", "date", "amount"].forEach(id => $(id).value = "");
    $("acpayee").checked = false;
    $("error").textContent = "";
    clearCheque();
  });
}

if (typeof module !== "undefined") module.exports = { numberToWords, parseAmount, amountInWords };
