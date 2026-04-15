export function makeDashboardQrQueryKey(shopId) {
  return ["dashboard", "qr", shopId];
}

export async function fetchDashboardQrCode(shopId) {
  const response = await fetch(`/api/qr/${shopId}`);
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to generate QR code");
  }

  return data.qrCode;
}
