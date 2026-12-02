# Generic integration architecture

```mermaid
flowchart LR
  A[Model-matched vendor package] --> B[Customer adapter]
  B --> C[Read events and connection state]
  C --> D[Session-scoped identifier set]
  D --> E[Business validation and reconciliation]
  E --> F[Customer application backend]
```

`connect`, `startInventory`, `stopInventory` and `onTag` below are conceptual roles,
not claimed SDK method names. Map those roles only after reviewing the delivered guide.

| Role | Acceptance question |
|---|---|
| Connect | Can the app identify the intended reader and report disconnection? |
| Start/stop | Are physical triggers, app controls and timeouts reconciled? |
| Tag event | What identifier, antenna, signal and timestamp fields are documented? |
| Deduplication | Does the business count unique tags within a defined session/window? |
| Recovery | Is a new session ID created or the previous session explicitly resumed? |
| Commit | Does retry use a persistent idempotency key rather than duplicate a transaction? |

For SX-32, test BLE permissions, host sleep and reconnect with the exact Android/iOS
version. USB-C presence alone does not establish a particular data protocol. For
RX-52/RX-56, verify the Android image, reader module, region and SDK package together.
Do not change RF region, transmit power, tag memory or passwords from a guessed API.
The included software example uses only invented tag strings and sends nothing.
