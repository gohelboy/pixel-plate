import QRCode from "qrcode";

const QR_OPTIONS_BASE = {
  width: 600,
  margin: 3,
  color: {
    dark: "#EA580C",
    light: "#FFFFFF",
  },
  errorCorrectionLevel: "H",
};

/**
 * @param {string} targetUrl - Full URL to encode
 * @returns {Promise<{ dataUrl: string, svg: string }>}
 */
export async function generateQrPayload(targetUrl) {
  const [dataUrl, svg] = await Promise.all([
    QRCode.toDataURL(targetUrl, {
      ...QR_OPTIONS_BASE,
      rendererOpts: { quality: 1.0 },
    }),
    QRCode.toString(targetUrl, {
      type: "svg",
      ...QR_OPTIONS_BASE,
    }),
  ]);

  return { dataUrl, svg };
}
