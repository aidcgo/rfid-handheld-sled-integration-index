# RFID handheld and sled SDK request index

AIDC GO (https://www.aidcgo.com/) — Shenzhen MobileX Technology Co., Ltd. (Founded 2011)

This is a public index and integration checklist. It contains **no vendor SDK
binaries or unpublished SDK API names**. Request model-matched packages through
[AIDC GO Integration & Support](https://www.aidcgo.com/integration-support/).

| Device | Publicly listed resource | Delivery |
|---|---|---|
| [RX-52](https://www.aidcgo.com/product/aidcgo-rx-52/) | Java SDK resources | Request for the chosen configuration |
| [SX-32](https://www.aidcgo.com/product/aidcgo-sx-32/) | Android and iOS SDK support; Bluetooth 5.0 BLE | Request for the exact host and OS |
| [RX-56](https://www.aidcgo.com/product/aidcgo-rx-56/) | Java SDK support | Request for the UHF/OS configuration |

The catalogue describes availability, not open-source licensing. Confirm package
version, release notes, supported OS/ABI, sample application and redistribution terms.
Do not reuse one model's API or binary for another without written compatibility evidence.

1. Use the [request template](docs/sdk-request.md).
2. Map the [generic integration architecture](docs/architecture.md) to the supplied API.
3. Complete [sample acceptance](docs/acceptance-record.md).
4. Run `npm test` and `npm run demo` for a synthetic inventory-session example.

The example demonstrates within-session deduplication only. Repeated detection is
not a new asset, and a software count is not evidence of tag-read performance.
See [public sources](SOURCES.md) and the [SDK index data](config/sdk-index.json).

For an apparel trial, follow the [replacement hangtag encoding procedure](https://www.aidcgo.com/solutions/apparel-uhf-rfid-hangtag-handheld-encoding/) with one garment and its authorized EPC. Move unused tags out of the read zone, then use the inventory reader to verify the EPC on the finished tag.

## Public engineering references

- [Scenario and acceptance scope](https://www.aidcgo.com/solutions/smart-parking-rfid-android-panel-pc/?utm_source=github&utm_medium=referral)
- [Model specification](https://www.aidcgo.com/product/aidcgo-rx-52/?utm_source=github&utm_medium=referral)
- [Integration support and SDK requests](https://www.aidcgo.com/integration-support/?utm_source=github&utm_medium=referral)
- [Project records and engineering reference architectures](https://www.aidcgo.com/case-studies/?utm_source=github&utm_medium=referral)

The project archive separates historical project records from engineering references. These examples are prospective acceptance procedures, not evidence that this repository was tested in a customer installation.

Prepared with AI assistance from the linked public specifications and primary documentation. Hardware results must be entered by the responsible engineer; no field measurements are fabricated.

## Choose the host for a field reader

A reader trial also qualifies the host that keeps the inventory session. Use the actual cable or wireless pairing, work gloves, power supply and application account. Capture a single test tag before and after the operator changes work position.

| Where the operator works | Host and acceptance reference |
| --- | --- |
| Walking a stock aisle, then docking to close the job | Use the [industrial rugged tablet selection center](https://www.aidcgo.com/products/rugged-tablets/) to match scanner, dock and battery configuration. Bring the [six-page tablet guide](https://www.aidcgo.com/wp-content/themes/aidcgo-blocks/assets/AIDC-GO-Rugged-Tablet-Selection-Guide-2026.pdf) to the trial. |
| Collecting a read, then typing a service report or connecting an instrument | Use the [rugged notebook and detachable selection center](https://www.aidcgo.com/products/rugged-notebooks/) to match OS, keyboard and wired interfaces. The [five-page notebook guide](https://www.aidcgo.com/wp-content/themes/aidcgo-blocks/assets/AIDC-GO-Rugged-Notebook-Selection-Guide-2026.pdf) includes a sample sign-off sheet. |
| Walking an outdoor round with a map or inspection app | Compare the [outdoor Android tablet options](https://www.aidcgo.com/products/outdoor-rugged-tablets/) and verify the reader connection on the selected sample. |

## Field acquisition beyond reader inventory

Use the [workshop VCI procedure](https://www.aidcgo.com/solutions/automotive-workshop-diagnostic-laptop-vci/) for driver reconnection and report storage, or the [survey-cart radar procedure](https://www.aidcgo.com/solutions/ground-penetrating-radar-acquisition-tablet/) for acquisition-file closure after a link interruption. The [ship engine inspection workflow](https://www.aidcgo.com/solutions/ship-engine-condition-monitoring-tablet/) covers offline round records. The [rail survey trolley workflow](https://www.aidcgo.com/solutions/rail-track-survey-trolley-data-acquisition/) checks time alignment and export reconciliation.

For a separate wired service host, the [field laptop diagnostic guide](https://www.aidcgo.com/resources/rugged-laptop-dual-gigabit-ethernet-rs232-field-diagnostics/) shows how to distinguish the instrument link, the work-order network and the RS232 input. Check the reader SDK and its supported host separately.

## Español (Latinoamérica)

- [Cómo probar un lector RFID UHF portátil para inventarios entre pasillos contiguos](https://www.aidcgo.com/es/resources/lector-uhf-portatil-prueba-inventario-pasillos-contiguos/)

## Português (Brasil)

- [Como repor uma etiqueta de roupa sem criar duas peças no estoque](https://www.aidcgo.com/pt-br/resources/gravacao-epc-etiqueta-vestuario-releitura-independente/)
- [Como trocar de operador sem misturar leituras de um sled RFID](https://www.aidcgo.com/pt-br/resources/sled-rfid-celular-compartilhado-troca-turno-inventario/)

## Deutsch (DACH) · Inventur und Tagwechsel

Keep raw read events and unique EPCs in separate columns. Record the host, SDK and active session for each trial.

- [Fehlende EPCs im Zielgang und Fremdlesungen im Nachbargang getrennt zählen](https://www.aidcgo.com/de/resources/uhf-rfid-inventur-nachbargang-fehllesungen/)
- [EPC am Ersatzetikett gegenlesen und den alten Eintrag sperren](https://www.aidcgo.com/de/resources/rfid-etiketten-epc-schreiben-gegenlesen/)
- [Bluetooth-Zugriff am gemeinsam genutzten Smartphone wiederherstellen und die offene Inventur prüfen](https://www.aidcgo.com/de/resources/rfid-aufsteckleser-schichtwechsel-bluetooth-berechtigung/)
