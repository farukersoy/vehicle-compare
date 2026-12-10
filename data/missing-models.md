# Fehlende Marken und Modelle

Stand: 10.12.2026 · Grundlage: Berechnungsblatt des Auftraggebers 2026 (214 Zeilen), nach dem Import.

Diese Liste zeigt nur **Lücken**. Sie enthält **keine Verbrauchswerte**. Ein Modell kommt erst in die App,
wenn es im Berechnungsblatt steht. Die Modellnamen unten sind Hinweise (Angebot CH/EU, Stand 2026) und
müssen vor einer Aufnahme geprüft werden.

## Marken ohne ein einziges Fahrzeug

| Marke | Beispiele (zu prüfen) |
| --- | --- |
| Zeekr | 001, 7X, X |
| XPENG | G6, G9, P7 |
| Leapmotor | T03, C10, B10 |
| VOYAH | Free, Dream |
| JAC | e-JS4 |
| Geely | EX5 |
| Maxus | eDeliver 3/7/9, MIFA 9, T90 EV |
| NIO | ET5, ET5 Touring, EL6, ET7 |
| Omoda / Jaecoo | Omoda 5 EV (E5), Jaecoo 7 SHS (PHEV) |

## Marken mit Lücken

| Marke | im Blatt | fehlt (zu prüfen) |
| --- | --- | --- |
| BYD | Dolphin, Seal, Atto 3, Tang, Seal U DM-i | Dolphin Surf, Seal U (BEV), Seal 6 DM-i, Sealion 7, Atto 2 |
| MG | MG4, MG5, ZS EV, EHS PHEV | Cyberster, MG S5 EV, HS PHEV (2025), ZS Hybrid+ (HEV, nicht im Rechner) |
| smart | EQ fortwo, #1 | #3, #5 |
| Lynk & Co | 01 PHEV | 02 (BEV), 08 (PHEV) |
| GWM | ORA 03 / Funky Cat | ORA 07, WEY 05/Coffee 01 (PHEV) |

## BMW (BEV und PHEV, CH/EU)

Im Blatt: i3, i3 REx, i4 eDrive40, i5 eDrive40, i7 xDrive60, iX1 xDrive30, iX3, iX xDrive50,
225xe Active Tourer (F45, U06), 330e, 530e, 750e, X1 xDrive30e, X3 xDrive30e, X3 30e (G45), X5 xDrive50e, XM.

Fehlt (zu prüfen):

- **BEV:** i4 eDrive35 / M50 / M60, i5 Touring, i5 M60, i7 eDrive50 / M70, iX1 eDrive20, iX2 eDrive20 / xDrive30,
  iX xDrive40 / M60 / M70, iX3 (Neue Klasse, 2025/26).
- **PHEV:** 230e Active Tourer, 330e Touring, 530e Touring, 550e xDrive, X2 xDrive25e (F39), M5 (G90).

## Volkswagen (BEV und PHEV, CH/EU)

Im Blatt: ID.3 (Pro, Pro S), ID.4 GTX, ID.5 Pro Performance, ID.7 Pro, ID. Buzz Pro, e-Up!, e-Golf,
Golf eHybrid/GTE (VII, VIII, VIII FL), Passat GTE (B8), Passat eHybrid (B9), Tiguan eHybrid (2 Gen.),
Arteon eHybrid, Touareg R eHybrid, XL1.

Fehlt (zu prüfen):

- **BEV:** ID.3 GTX, ID.4 Pure / Pro, ID.5 GTX, ID.7 Tourer, ID.7 GTX, ID. Buzz LWB / GTX, ID.2all (ab 2026).
- **PHEV:** Tayron eHybrid, Touareg eHybrid (ohne R), Golf Variant eHybrid.

## Aus der App ausgeblendet (`hidden: true`)

Diese Fahrzeuge waren in der App, stehen aber nicht im Berechnungsblatt. Sie bleiben in `vehicles.ts`,
werden aber nicht angezeigt. Sobald sie im Blatt stehen, holt der Import sie zurück.

Audi Q4 e-tron 40 · Citroën C5 Aircross Plug-in-Hybrid · Cupra Born (77 kWh) · Cupra Formentor VZ e-Hybrid ·
Cupra Tavascan VZ AWD · Dacia Spring Electric 65 · Dacia Spring Electric 45 · Fiat 600e ·
Ford Mustang Mach-E AWD · Ford Explorer Electric · Mini Countryman SE ALL4

## Bewusst ausgelassen

- Mercedes-Benz C 300 de und E 300 de (Diesel-PHEV): Die App rechnet Treibstoff zum Benzinpreis.
