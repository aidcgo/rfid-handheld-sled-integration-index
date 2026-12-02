# Covered parking: separate reader families before testing

| Platform | Public evidence | Do not infer |
|---|---|---|
| RT-D10R panel | Reader frequencies 125 kHz and 13.56 MHz | Every access-card protocol, protected-memory access or controller compatibility |
| RX-52 handheld | Java SDK; optional UHF configuration | Built-in dual LF/HF parking reader or compatibility with an SX-32 SDK |
| SX-32 sled | Android/iOS SDK and BLE-connected UHF workflow | 125 kHz reading, generic NFC support or a PC/SC driver |
| RX-56 handheld | Model-specific Java SDK request route | A shared API/firmware across the three devices |

Frequency is an initial selection filter. Record the exact card protocol, permitted identifier source, byte order, leading zeros and the controller's mapping rule. Use authorized test credentials rather than copying live user cards or publishing identifiers.

For the installed panel, present approved LF and HF cards at driver reach and through the actual cover. Compare the delivered identifier with the expected value, then test unknown and revoked test credentials, a repeated presentation, controller disconnect and power recovery. Verify the controller decision separately from the reader event. A successful read must not directly bypass access authorization.

For a UHF approach, separately agree radio region, antenna arrangement, reading zone and adjacent-lane rejection. Test the intended tag at the site geometry; do not assume a long reading range is beneficial. Keep regional configuration within the documented operating permissions.

RT-D10R lists 12 V and front-panel IP65. Verify the converter, rear enclosure, cable entry and glare under the canopy. A front rating is not complete outdoor sealing. No mount pattern or cut-out dimension is inferred from the enclosure size.

[Parking acceptance source](https://www.aidcgo.com/solutions/smart-parking-rfid-android-panel-pc/?utm_source=github&utm_medium=referral), [RT-D10R](https://www.aidcgo.com/products/rt-d10r-10-1-inch-android-industrial-panel-pc/?utm_source=github&utm_medium=referral), [SDK support](https://www.aidcgo.com/integration-support/?utm_source=github&utm_medium=referral). This is a test protocol, not a field-test report.
