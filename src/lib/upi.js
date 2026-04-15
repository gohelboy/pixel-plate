function cleanText(value) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim();
}

function normalizeAmount(amount) {
  const numericAmount = Number(amount);

  if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
    return null;
  }

  return numericAmount.toFixed(2);
}

export function buildUpiPayUrl({
  upiId,
  payeeName,
  amount,
  currency,
  note,
}) {
  const payeeAddress = cleanText(upiId);
  const payee = cleanText(payeeName);

  if (!payeeAddress || !payee) {
    return null;
  }

  const params = new URLSearchParams({
    pa: payeeAddress,
    pn: payee,
  });

  const normalizedAmount = normalizeAmount(amount);
  if (normalizedAmount) {
    params.set("am", normalizedAmount);
    params.set("cu", cleanText(currency) || "INR");
  }

  const normalizedNote = cleanText(note);
  if (normalizedNote) {
    params.set("tn", normalizedNote);
  }

  return `upi://pay?${params.toString()}`;
}
