// R3: fixed Commons presentation binding, never a Home room allocation or runtime.
export const CONSTRUCT_PREVIEW_MAX_BYTES = 4096;
export const CONSTRUCT_PREVIEW_BINDING = Object.freeze({
  id: "commons.construct.receipt-preview",
  placement: "nested-council-chambers",
  homeRoomId: null,
  mode: "preview-only",
  authority: "none",
  execution: "blocked",
  persistence: "blocked"
});
const EXPECTED = Object.freeze({
  "format": "phi.construct.review-receipt/1",
  "capability": "audio.funk-sync.describe",
  "producer": "focusbridge21",
  "catalogSha256": "71d8bea91e82b21473b6216dbaff3cf286fdec6547adb32bf31271692c7c6c89",
  "evidence": "synthetic-unverified",
  "result": "schema-reviewed",
  "authority": "none",
  "execution": "blocked",
  "persistence": "not-authorized"
});

// R2 receipts are flat fixed string fields. Count JSON string tokens after parsing
// to refuse duplicate keys (including escaped aliases) even if JSON.parse kept the last.
export function previewConstructReceipt(text) {
  if (typeof text !== "string" || text.length > CONSTRUCT_PREVIEW_MAX_BYTES ||
      new TextEncoder().encode(text).length > CONSTRUCT_PREVIEW_MAX_BYTES) {
    throw new Error("Unsupported synthetic receipt.");
  }
  let value;
  try { value = JSON.parse(text); }
  catch { throw new Error("Unsupported synthetic receipt."); }
  const keys = Object.keys(EXPECTED);
  const tokens = text.match(/"(?:[^"\\]|\\.)*"/g) ?? [];
  if (!value || typeof value !== "object" || Array.isArray(value) ||
      Object.keys(value).length !== keys.length || tokens.length !== keys.length * 2 ||
      !keys.every(key => Object.hasOwn(value, key) && value[key] === EXPECTED[key])) {
    throw new Error("Unsupported synthetic receipt.");
  }
  return Object.freeze({
    binding: CONSTRUCT_PREVIEW_BINDING,
    classification: "synthetic-unverified",
    receipt: Object.freeze({...EXPECTED})
  });
}
