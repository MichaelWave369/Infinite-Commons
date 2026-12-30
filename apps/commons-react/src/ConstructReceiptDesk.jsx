import React, { useRef, useState } from "react";
import { CONSTRUCT_PREVIEW_MAX_BYTES, previewConstructReceipt } from "./constructReceiptPreview.mjs";

export function ConstructReceiptDesk() {
  const input = useRef(null);
  const epoch = useRef(0);
  const [selected, setSelected] = useState(false);
  const [busy, setBusy] = useState(false);
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");

  function selectionChanged() {
    epoch.current += 1;
    setSelected(Boolean(input.current?.files?.[0]));
    setBusy(false);
    setPreview(null);
    setError("");
  }

  function clear() {
    if (input.current) input.current.value = "";
    selectionChanged();
  }

  async function review() {
    const file = input.current?.files?.[0];
    if (!file || busy) return;
    const revision = ++epoch.current;
    input.current.value = "";
    setSelected(false);
    setBusy(true);
    setPreview(null);
    setError("");
    try {
      if (file.size < 1 || file.size > CONSTRUCT_PREVIEW_MAX_BYTES) throw new Error();
      const bytes = await file.arrayBuffer();
      if (bytes.byteLength > CONSTRUCT_PREVIEW_MAX_BYTES) throw new Error();
      const text = new TextDecoder("utf-8", {fatal:true, ignoreBOM:true}).decode(bytes);
      const parsed = previewConstructReceipt(text);
      if (epoch.current === revision) setPreview(parsed);
    } catch {
      if (epoch.current === revision) setError("Receipt rejected. Only the supported synthetic R2 metadata is accepted.");
    } finally {
      if (epoch.current === revision) setBusy(false);
    }
  }

  return (
    <section className="thinktank-return" id="construct-receipt-desk" aria-labelledby="construct-receipt-heading">
      <div className="thinktank-return-heading">
        <div>
          <h2 id="construct-receipt-heading">ΦConstruct receipt preview</h2>
          <p>Inspect an exported synthetic Office R2 receipt locally. No uploads, audio playback, permissions or memory writes.</p>
        </div>
        <span className="thinktank-return-stamp">SYNTHETIC · READ ONLY</span>
      </div>
      <div className="thinktank-return-file">
        <label htmlFor="construct-receipt-file">Choose a synthetic Construct receipt JSON (4 KiB maximum)</label>
        <input ref={input} id="construct-receipt-file" type="file" accept=".json,application/json"
          onChange={selectionChanged} />
        <p>Use only the public synthetic receipt, not personal data.</p>
      </div>
      <button type="button" className="thinktank-return-clear" disabled={!selected || busy} onClick={() => { void review(); }}>
        Preview selected Construct receipt
      </button>{" "}
      <button type="button" className="thinktank-return-clear" onClick={clear}>Clear Construct preview</button>
      {busy && <p role="status">Reviewing local file…</p>}
      {error && <p role="alert" className="thinktank-return-error">{error}</p>}
      {preview && (
        <div className="thinktank-return-result" role="region" aria-label="Construct synthetic review result">
          <h3>Schema matches · NOT AUTHENTICATED</h3>
          <dl className="thinktank-return-metadata">
            <div><dt>Capability</dt><dd>{preview.receipt.capability}</dd></div>
            <div><dt>Declared producer</dt><dd>{preview.receipt.producer}</dd></div>
            <div><dt>Evidence</dt><dd>{preview.classification}</dd></div>
            <div><dt>Execution</dt><dd>BLOCKED</dd></div>
            <div><dt>Authority</dt><dd>NONE</dd></div>
            <div><dt>Memory storage</dt><dd>BLOCKED</dd></div>
          </dl>
          <p>No Home room has been assigned. This preview cannot prove the sender, an event, or its truth.</p>
        </div>
      )}
    </section>
  );
}
