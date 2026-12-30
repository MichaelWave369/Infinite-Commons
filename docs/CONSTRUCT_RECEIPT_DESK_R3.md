# ΦConstruct R3 — Commons receipt preview binding

## Scope and source

Controlling scope: PhiMadaPrime's R1/R2 handoff docs and the owner's instruction to continue the room-service integration with green-CI merges. R2 merged sources: [PhiMadaPrime](https://github.com/MichaelWave369/PhiMadaPrime/tree/098668a4ffa9d7f0fb6fb955f1ebc48b6283cf24), [TMC](https://github.com/MichaelWave369/TMC/tree/6992bcd89bec0f3844dfe04af2d4dc49fed50490), [PhiKeyhole369](https://github.com/MichaelWave369/PhiKeyhole369/tree/dd1f4da7b47f0a98fda908a3b42778c190c6ce6d). The two merged R2 fixture files match byte for byte (Git blob a06942b1bf89c1d568f8825d413bbfd86707c63d).

R3 adds a separate local preview desk within Nested Council Chambers, following the existing ThinkTank Return Desk. It is a **Commons presentation binding**, not a canonical new world node or an assigned Infinite Home room: `homeRoomId: null` until the owner verifies the local Home manifest. The original four world nodes, portals, STATION ceremony, trust ledger and ThinkTank return flow are unchanged.

## Operator experience

Choose a public synthetic R2 JSON receipt, then explicitly select **Preview selected Construct receipt**. Only the supported nine fixed string fields are accepted, with a 4 KiB byte cap and duplicate-field rejection (including same-value and escaped aliases). The desk displays a fixed reviewed projection as untrusted synthetic metadata. Selecting another file or clearing the preview invalidates any pending read; refresh discards state. There is no upload, storage, network call, automatic execution, audio, secret, real identity, cryptographic signature verification or authority elevation. A match does not demonstrate a real event or author.

## Requirement register / verification

| Requirement | Implementation / check |
|---|---|
| R3-01 Inert binding, unassigned Home ID | frozen `constructReceiptPreview.mjs`, fixed world-node/binding test |
| R3-02 Accept only supported redacted R2 metadata | same upstream fixture, mutation and duplicate-key negatives |
| R3-03 Explicit local review and clear | `ConstructReceiptDesk.jsx`, Chromium smoke for selection, explicit preview, rejected authority, clear, reload |
| R3-04 Preserve upstream boundaries | four-repo cross-language synthetic handoff with blocked storage and execution |

Observed local implementation checks: five Node unit tests passed and a newly produced Keyhole → Office → TMC → Commons synthetic receipt passed. Browser smoke syntax checked; actual browser, full build and entire repo CI remain separate. Run `node --test apps/commons-react/tests/construct-receipt-preview.test.mjs`; after dependencies and Chromium are installed, use `npm run test:browser --prefix apps/commons-react -- construct-receipt-preview.spec.js`. No dependencies changed. Roll back by reverting this additive candidate commit (one JSX mount and new files). Future explicit owner decision: bind to the verified local Home room/service manifest, not a guessed room number. No production authorization claim.
