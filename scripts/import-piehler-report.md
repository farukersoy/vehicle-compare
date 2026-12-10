# Import report – client sheet 2026

- Mode: **APPLY** · 2026-12-10 00:10
- Input: `data/piehler/214 Fahrzeuge_2026.csv` · 214 data rows
- Dataset before: 80 vehicles (incl. reference) · new: **143** · after: 223
- Matches with existing vehicles (values overwritten from the sheet, id/photo kept): 68 · of these > 10 % different: 40
- Existing vehicles not in the sheet → `hidden: true`: **11**
- Visible in the picker after import: **211** (+ reference)
- Skipped: 3 · validation notes: 0
- New brands: Smart, BYD, MG, Lucid, Jeep, GWM, Fisker, Suzuki, DS, Lynk & Co, McLaren, Ferrari, Bentley, Lamborghini
- Costs from the sheet are NOT imported; the app recalculates with its own prices.

## Existing vs CSV (CSV values written, id/photo kept)

| CSV | CSV name | existing id | kWh old | kWh CSV | L old | L CSV | > 10 % |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Rang 10 (line 11) | Fiat 500e (42 kWh) | fiat-500e-42-kwh | 15.3 | 16.25 | 0 | 0 |  |
| Rang 22 (line 23) | Citroën ë-C3 (44 kWh) | citroen-e-c3 | 15.8 | 18.1 | 0 | 0 | ⚠ kWh 13 % |
| Rang 23 (line 24) | Kia Niro EV / e-Niro (64.8 kWh) | kia-niro-ev | 16.5 | 18.15 | 0 | 0 |  |
| Rang 29 (line 30) | Tesla Model 3 Long Range AWD | tesla-model-3-long-range-awd | 15.8 | 18.45 | 0 | 0 | ⚠ kWh 14 % |
| Rang 33 (line 34) | Mini Cooper SE | mini-cooper-se | 15.6 | 18.65 | 0 | 0 | ⚠ kWh 16 % |
| Rang 37 (line 38) | Citroën ë-C4 / ë-C4 X (50 kWh) | citroen-e-c4 | 16.4 | 18.8 | 0 | 0 | ⚠ kWh 13 % |
| Rang 38 (line 39) | Alfa Romeo Junior Elettrica | alfa-romeo-junior-elettrica | 17.2 | 18.83 | 0 | 0 |  |
| Rang 39 (line 40) | BMW i4 eDrive40 | bmw-i4-edrive40 | 17.5 | 18.9 | 0 | 0 |  |
| Rang 43 (line 44) | Opel Corsa-e | opel-corsa-e | 15.4 | 19.15 | 0 | 0 | ⚠ kWh 20 % |
| Rang 45 (line 46) | Hyundai Kona Elektro (65.4 kWh) | hyundai-kona-elektro-654-kwh | 16.8 | 19.36 | 0 | 0 | ⚠ kWh 13 % |
| Rang 47 (line 48) | Renault Megane E-Tech EV60 | renault-megane-e-tech-ev60 | 17.1 | 19.48 | 0 | 0 | ⚠ kWh 12 % |
| Rang 53 (line 54) | Volkswagen ID.3 Pro S | volkswagen-id3-pro-s | 17.4 | 19.84 | 0 | 0 | ⚠ kWh 12 % |
| Rang 55 (line 56) | Peugeot e-2008 | peugeot-e-2008 | 17.3 | 20.09 | 0 | 0 | ⚠ kWh 14 % |
| Rang 58 (line 59) | Honda e:Ny1 | honda-eny1 | 19.4 | 20.29 | 0 | 0 |  |
| Rang 62 (line 63) | Tesla Model Y Long Range AWD | tesla-model-y-long-range-awd | 18.7 | 20.54 | 0 | 0 |  |
| Rang 63 (line 64) | Volvo EX30 Single Motor Ext. Range | volvo-ex30-single-motor-extended-range | 17.3 | 20.57 | 0 | 0 | ⚠ kWh 16 % |
| Rang 66 (line 67) | Nissan Leaf (62 kWh) | nissan-leaf-62-kwh | 18.6 | 20.72 | 0 | 0 | ⚠ kWh 10 % |
| Rang 68 (line 69) | Renault Scenic E-Tech EV87 | renault-scenic-e-tech-ev87 | 18.8 | 20.95 | 0 | 0 | ⚠ kWh 10 % |
| Rang 71 (line 72) | Toyota Prius Plug-in-Hybrid | toyota-prius-plug-in-hybrid | 11.4 | 12.06 | 1.8 | 2.06 | ⚠ L 13 % |
| Rang 75 (line 76) | Polestar 4 Long Range Single Motor | polestar-polestar-4-long-range-single-motor | 18.9 | 21.36 | 0 | 0 | ⚠ kWh 12 % |
| Rang 78 (line 79) | Mercedes EQA 300 4MATIC | mercedes-eqa-300-4matic | 19.8 | 21.5 | 0 | 0 |  |
| Rang 80 (line 81) | Peugeot e-3008 | peugeot-e-3008 | 19.4 | 21.66 | 0 | 0 | ⚠ kWh 10 % |
| Rang 83 (line 84) | Kia EV6 AWD (77.4 kWh) | kia-ev6-awd-774-kwh | 19.9 | 21.84 | 0 | 0 |  |
| Rang 84 (line 85) | BMW iX3 (G08) | bmw-ix3 | 20.6 | 21.9 | 0 | 0 |  |
| Rang 85 (line 86) | Hyundai Ioniq 5 AWD (77.4 kWh) | hyundai-ioniq-5-awd-774-kwh | 20.3 | 21.95 | 0 | 0 |  |
| Rang 88 (line 89) | Polestar 2 Long Range Dual Motor | polestar-polestar-2-long-range-dual-motor | 19.6 | 22.06 | 0 | 0 | ⚠ kWh 11 % |
| Rang 89 (line 90) | Skoda Enyaq iV 80x 4x4 | skoda-enyaq-iv-80x-4x4 | 20.1 | 22.32 | 0 | 0 |  |
| Rang 90 (line 91) | Audi Q6 e-tron quattro | audi-q6-e-tron-quattro | 20.8 | 22.4 | 0 | 0 |  |
| Rang 91 (line 92) | Volkswagen ID.4 GTX 4MOTION | volkswagen-id4-gtx-4motion | 20.4 | 22.58 | 0 | 0 |  |
| Rang 94 (line 95) | Toyota bZ4X AWD | toyota-bz4x-awd | 21.4 | 22.71 | 0 | 0 |  |
| Rang 95 (line 96) | Mazda MX-30 E-Skyactiv | mazda-mx-30-e-skyactiv | 20.2 | 22.82 | 0 | 0 | ⚠ kWh 11 % |
| Rang 97 (line 98) | Subaru Solterra AWD | subaru-solterra-awd | 21.2 | 22.93 | 0 | 0 |  |
| Rang 98 (line 99) | Mercedes EQB 350 4MATIC | mercedes-eqb-350-4matic | 20.9 | 23.21 | 0 | 0 |  |
| Rang 100 (line 101) | Nissan Ariya 87 kWh e-4ORCE | nissan-ariya-87-kwh-e-4orce | 21.5 | 23.39 | 0 | 0 |  |
| Rang 104 (line 105) | Volvo EX40 Twin Motor (XC40) | volvo-ex40-twin-motor-xc40-recharge | 20.8 | 23.66 | 0 | 0 | ⚠ kWh 12 % |
| Rang 106 (line 107) | Lexus RZ 450e AWD | lexus-rz-450e-awd | 21.6 | 23.85 | 0 | 0 |  |
| Rang 113 (line 114) | Porsche Taycan 4S | porsche-taycan-4s | 21.8 | 24.46 | 0 | 0 | ⚠ kWh 11 % |
| Rang 117 (line 118) | Seat Leon 1.4 e-Hybrid | seat-leon-14-e-hybrid | 13.6 | 12.15 | 2.8 | 2.75 | ⚠ kWh 11 % |
| Rang 123 (line 124) | Skoda Octavia Combi iV | skoda-octavia-combi-iv | 13.2 | 12.29 | 2.6 | 2.8 |  |
| Rang 128 (line 129) | Jaguar I-Pace EV400 AWD (90 kWh) | jaguar-i-pace-ev400-awd | 24.2 | 25.6 | 0 | 0 |  |
| Rang 130 (line 131) | Polestar 3 Long Range Dual Motor | polestar-polestar-3-long-range-dual-motor | 22.1 | 25.79 | 0 | 0 | ⚠ kWh 14 % |
| Rang 135 (line 136) | Opel Astra Plug-in-Hybrid | opel-astra-plug-in-hybrid | 13.8 | 12.27 | 2.4 | 2.95 | ⚠ kWh 11 %, L 19 % |
| Rang 137 (line 138) | Tesla Model X Dual Motor | tesla-model-x-dual-motor | 21.1 | 26.17 | 0 | 0 | ⚠ kWh 19 % |
| Rang 143 (line 144) | Toyota RAV4 Plug-in-Hybrid 4x4 | toyota-rav4-plug-in-hybrid-4x4 | 13.8 | 15.26 | 2.6 | 2.52 |  |
| Rang 144 (line 145) | Volkswagen Tiguan eHybrid | volkswagen-tiguan-ehybrid | 11.2 | 15.39 | 2.6 | 2.54 | ⚠ kWh 27 % |
| Rang 145 (line 146) | Skoda Kodiaq iV | skoda-kodiaq-iv | 12.6 | 16.48 | 1.9 | 2.38 | ⚠ kWh 24 %, L 20 % |
| Rang 146 (line 147) | Honda CR-V e:PHEV | honda-cr-v-ephev | 15.8 | 15.07 | 3.1 | 2.62 | ⚠ L 15 % |
| Rang 148 (line 149) | Renault Captur E-Tech Plug-in 160 | renault-captur-e-tech-plug-in-160 | 13.5 | 11.36 | 2.7 | 3.24 | ⚠ kWh 16 %, L 17 % |
| Rang 154 (line 155) | Ford Kuga Plug-in-Hybrid | ford-kuga-plug-in-hybrid | 14.2 | 13.6 | 2.9 | 2.92 |  |
| Rang 157 (line 158) | Mitsubishi ASX 1.6 PHEV | mitsubishi-asx-16-phev | 13.9 | 11.57 | 2.9 | 3.3 | ⚠ kWh 17 %, L 12 % |
| Rang 163 (line 164) | Peugeot 3008 Plug-in-Hybrid 225 | peugeot-3008-plug-in-hybrid-225 | 14.4 | 13.38 | 3.1 | 3.15 |  |
| Rang 165 (line 166) | Lexus NX 450h+ AWD | lexus-nx-450h-awd | 14.6 | 16.08 | 2.8 | 2.78 |  |
| Rang 166 (line 167) | Mercedes-Benz GLC 300 e 4MATIC (X254) | mercedes-glc-300-e-4matic | 17.6 | 18.2 | 1.9 | 2.45 | ⚠ L 22 % |
| Rang 176 (line 177) | Alfa Romeo Tonale Q4 Plug-in-Hybrid | alfa-romeo-tonale-plug-in-hybrid-q4 | 16.8 | 14.8 | 3.6 | 3.35 | ⚠ kWh 12 % |
| Rang 177 (line 178) | Seat Tarraco FR 1.4 e-Hybrid | seat-tarraco-fr-14-e-hybrid | 15.8 | 13.87 | 3.5 | 3.52 | ⚠ kWh 12 % |
| Rang 178 (line 179) | Hyundai Tucson 1.6 T-GDI PHEV 4WD | hyundai-tucson-16-t-gdi-phev-4wd | 14.1 | 14.62 | 3.2 | 3.6 | ⚠ L 11 % |
| Rang 179 (line 180) | Kia Sportage 1.6 T-GDI PHEV 4WD | kia-sportage-16-t-gdi-phev-4wd | 14.5 | 14.61 | 3.1 | 3.6 | ⚠ L 14 % |
| Rang 181 (line 182) | BMW X3 xDrive30e (G01) | bmw-x3-xdrive30e | 15.2 | 16.4 | 3.4 | 3.35 |  |
| Rang 182 (line 183) | Audi Q5 50 TFSI e quattro (FY) | audi-q5-50-tfsi-e-quattro | 14.8 | 16.85 | 3.1 | 3.3 | ⚠ kWh 12 % |
| Rang 184 (line 185) | Volvo XC60 Recharge T6 AWD | volvo-xc60-recharge-t6-awd | 16.2 | 16.66 | 2.8 | 3.42 | ⚠ L 18 % |
| Rang 189 (line 190) | Mazda CX-60 e-Skyactiv PHEV | mazda-cx-60-e-skyactiv-phev | 16.4 | 16.34 | 3.4 | 3.65 |  |
| Rang 191 (line 192) | Mitsubishi Outlander PHEV 4WD | mitsubishi-outlander-phev-4wd | 18.4 | 17.41 | 3.7 | 3.68 |  |
| Rang 194 (line 195) | Mitsubishi Eclipse Cross PHEV 4WD | mitsubishi-eclipse-cross-phev-4wd | 17.1 | 14.95 | 3.6 | 4.28 | ⚠ kWh 13 %, L 16 % |
| Rang 197 (line 198) | Land Rover Range Rover Evoque P300e | land-rover-range-rover-evoque-p300e | 18.5 | 16.08 | 3.8 | 4.36 | ⚠ kWh 13 %, L 13 % |
| Rang 199 (line 200) | Porsche Panamera 4 E-Hybrid | porsche-panamera-4-e-hybrid | 18.6 | 18.98 | 3.5 | 3.95 | ⚠ L 11 % |
| Rang 203 (line 204) | Land Rover Velar P400e | land-rover-velar-p400e | 19.2 | 17.66 | 4.1 | 4.62 | ⚠ L 11 % |
| Rang 204 (line 205) | Land Rover Sport P460e | land-rover-sport-p460e | 22.1 | 22.17 | 3.9 | 4.08 |  |
| Rang 207 (line 208) | Porsche Cayenne E-Hybrid | porsche-cayenne-e-hybrid | 19.8 | 20.58 | 3.9 | 4.84 | ⚠ L 19 % |

## Validation notes

Reported only, nothing fixed. Rows marked "not imported" are left out.

_none_

## New vehicles

| CSV | id | brand | model | type | kWh/100 | L/100 | batt. | range | silhouette | similar existing (not merged) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Rang 1 (line 2) | volkswagen-xl1 | Volkswagen | XL1 | PHEV | 6.2 | 0.9 | 0.8 | 50 | hatchback (default – check) |  |
| Rang 2 (line 3) | dacia-spring-electric-268-kwh | Dacia | Spring Electric (26.8 kWh) | BEV | 14.2 | 0 | 25 | 230 | city-car | dacia-spring-electric-65, dacia-spring-electric-45 |
| Rang 3 (line 4) | mitsubishi-i-miev-citroen-c-zero-peugeot-ion | Mitsubishi | i-MiEV / Citroën C-Zero / Peugeot iOn | BEV | 14.6 | 0 | 14.5 | 160 | hatchback (default – check) |  |
| Rang 4 (line 5) | volkswagen-e-up-323-kwh | Volkswagen | e-Up! (32.3 kWh) | BEV | 14.9 | 0 | 32.3 | 260 | city-car |  |
| Rang 5 (line 6) | skoda-citigo-e-iv-seat-mii-electric | Skoda | Citigo-e iV / Seat Mii electric | BEV | 15.05 | 0 | 32.3 | 260 | hatchback (default – check) |  |
| Rang 6 (line 7) | renault-twingo-e-tech-electric-22-kwh | Renault | Twingo E-Tech Electric (22 kWh) | BEV | 15.3 | 0 | 21.3 | 190 | city-car |  |
| Rang 7 (line 8) | hyundai-ioniq-elektro-28-383-kwh | Hyundai | Ioniq Elektro (28 / 38.3 kWh) | BEV | 15.4 | 0 | 38.3 | 311 | hatchback (default – check) | hyundai-ioniq-5-awd-774-kwh |
| Rang 8 (line 9) | smart-eq-fortwo-176-kwh | Smart | EQ fortwo (17.6 kWh) | BEV | 16.1 | 0 | 16.7 | 135 | city-car |  |
| Rang 9 (line 10) | mercedes-benz-cla-250-eq-technology-85-kwh-2025 | Mercedes-Benz | CLA 250+ EQ Technology (85 kWh, 2025) | BEV | 16.1 | 0 | 85 | 792 | sedan |  |
| Rang 11 (line 12) | bmw-i3-120-ah-422-kwh | BMW | i3 (120 Ah / 42.2 kWh) | BEV | 16.35 | 0 | 37.9 | 310 | hatchback (default – check) |  |
| Rang 12 (line 13) | hyundai-inster-49-kwh | Hyundai | Inster (49 kWh) | BEV | 16.8 | 0 | 46 | 370 | city-car |  |
| Rang 13 (line 14) | volkswagen-e-golf-358-kwh | Volkswagen | e-Golf (35.8 kWh) | BEV | 16.8 | 0 | 32 | 231 | hatchback |  |
| Rang 14 (line 15) | tesla-model-3-standard-range-rwd-60-kwh | Tesla | Model 3 Standard Range / RWD (60 kWh) | BEV | 16.9 | 0 | 57.5 | 513 | sedan | tesla-model-y-long-range-awd, tesla-model-3-long-range-awd, tesla-model-x-dual-motor |
| Rang 15 (line 16) | hyundai-ioniq-6-long-range-rwd-774-kwh | Hyundai | Ioniq 6 Long Range RWD (77.4 kWh) | BEV | 17.2 | 0 | 74 | 614 | sedan | hyundai-ioniq-5-awd-774-kwh |
| Rang 16 (line 17) | renault-5-e-tech-electric-52-kwh | Renault | 5 E-Tech Electric (52 kWh) | BEV | 17.3 | 0 | 52 | 410 | hatchback |  |
| Rang 17 (line 18) | opel-astra-electric | Opel | Astra Electric | BEV | 17.6 | 0 | 50.8 | 418 | hatchback |  |
| Rang 18 (line 19) | renault-4-e-tech-electric-52-kwh-2025 | Renault | 4 E-Tech Electric (52 kWh, 2025) | BEV | 17.7 | 0 | 52 | 400 | city-car |  |
| Rang 19 (line 20) | renault-zoe-ze-50-r135 | Renault | Zoe Z.E. 50 (R135) | BEV | 17.85 | 0 | 52 | 386 | hatchback |  |
| Rang 20 (line 21) | byd-dolphin-604-kwh | BYD | Dolphin (60.4 kWh) | BEV | 17.85 | 0 | 60.5 | 427 | hatchback |  |
| Rang 21 (line 22) | peugeot-e-208-50-51-kwh | Peugeot | e-208 (50 / 51 kWh) | BEV | 17.9 | 0 | 48.1 | 400 | city-car | peugeot-e-2008, peugeot-e-3008 |
| Rang 24 (line 25) | cupra-born-58-kwh | Cupra | Born (58 kWh) | BEV | 18.2 | 0 | 58 | 424 | hatchback | cupra-born-77-kwh |
| Rang 25 (line 26) | tesla-roadster-2008-gen-1 | Tesla | Roadster (2008, Gen 1) | BEV | 18.2 | 0 | 53 | 393 | suv |  |
| Rang 26 (line 27) | mg-mg4-electric-standard-comfort-51-64-kwh | MG | MG4 Electric Standard / Comfort (51 / 64 kWh) | BEV | 18.3 | 0 | 61.7 | 450 | hatchback |  |
| Rang 27 (line 28) | kia-ev3-long-range-814-kwh | Kia | EV3 Long Range (81.4 kWh) | BEV | 18.4 | 0 | 78 | 605 | suv |  |
| Rang 28 (line 29) | lucid-air-pure-rwd-88-kwh | Lucid | Air Pure RWD (88 kWh) | BEV | 18.4 | 0 | 88 | 747 | sedan |  |
| Rang 30 (line 31) | volkswagen-id3-pro-58-kwh | Volkswagen | ID.3 Pro (58 kWh) | BEV | 18.5 | 0 | 58 | 426 | hatchback | volkswagen-id3-pro-s |
| Rang 31 (line 32) | jeep-avenger-elektro-54-kwh | Jeep | Avenger Elektro (54 kWh) | BEV | 18.55 | 0 | 50.8 | 400 | suv |  |
| Rang 32 (line 33) | kia-e-soul-64-kwh | Kia | e-Soul (64 kWh) | BEV | 18.6 | 0 | 64 | 452 | hatchback (default – check) |  |
| Rang 34 (line 35) | peugeot-e-308-sw-54-kwh | Peugeot | e-308 SW (54 kWh) | BEV | 18.65 | 0 | 50.8 | 410 | hatchback | peugeot-e-2008, peugeot-e-3008 |
| Rang 35 (line 36) | honda-e-355-kwh | Honda | e (35.5 kWh) | BEV | 18.75 | 0 | 28.5 | 222 | hatchback (default – check) |  |
| Rang 36 (line 37) | volkswagen-id7-pro-77-kwh | Volkswagen | ID.7 Pro (77 kWh) | BEV | 18.75 | 0 | 77 | 621 | sedan |  |
| Rang 40 (line 41) | gwm-03-funky-cat-63-kwh | GWM | 03 / Funky Cat (63 kWh) | BEV | 18.9 | 0 | 59.3 | 420 | hatchback (default – check) |  |
| Rang 41 (line 42) | tesla-model-y-standard-range-rwd-60-kwh | Tesla | Model Y Standard Range / RWD (60 kWh) | BEV | 18.95 | 0 | 57.5 | 455 | suv | tesla-model-y-long-range-awd, tesla-model-3-long-range-awd, tesla-model-x-dual-motor |
| Rang 42 (line 43) | mg-mg5-electric-long-range-611-kwh | MG | MG5 Electric Long Range (61.1 kWh) | BEV | 19.1 | 0 | 57.7 | 400 | hatchback (default – check) |  |
| Rang 44 (line 45) | byd-seal-design-rwd-825-kwh | BYD | Seal Design RWD (82.5 kWh) | BEV | 19.25 | 0 | 82.5 | 570 | sedan |  |
| Rang 46 (line 47) | nissan-leaf-24-30-40-kwh-gen-1-2 | Nissan | Leaf (24 / 30 / 40 kWh, Gen 1/2) | BEV | 19.4 | 0 | 37 | 270 | hatchback | nissan-leaf-62-kwh |
| Rang 48 (line 49) | opel-mokka-e-50-kwh | Opel | Mokka-e (50 kWh) | BEV | 19.6 | 0 | 46.3 | 338 | suv |  |
| Rang 49 (line 50) | polestar-2-standard-range-single-motor-69-kwh | Polestar | 2 Standard Range Single Motor (69 kWh) | BEV | 19.6 | 0 | 67 | 518 | sedan |  |
| Rang 50 (line 51) | skoda-elroq-85-77-kwh-2025 | Skoda | Elroq 85 (77 kWh, 2025) | BEV | 19.6 | 0 | 77 | 581 | suv |  |
| Rang 51 (line 52) | byd-atto-3-605-kwh | BYD | Atto 3 (60.5 kWh) | BEV | 19.75 | 0 | 60.5 | 420 | suv |  |
| Rang 52 (line 53) | mercedes-benz-eqe-350-v295 | Mercedes-Benz | EQE 350+ (V295) | BEV | 19.8 | 0 | 90.6 | 660 | sedan |  |
| Rang 54 (line 55) | bmw-i5-edrive40 | BMW | i5 eDrive40 | BEV | 19.95 | 0 | 81.2 | 582 | sedan |  |
| Rang 56 (line 57) | smart-1-pro-premium | Smart | #1 Pro+ / Premium | BEV | 20.1 | 0 | 62 | 440 | suv |  |
| Rang 57 (line 58) | tesla-model-s-dual-motor-100-kwh | Tesla | Model S Dual Motor (100 kWh) | BEV | 20.2 | 0 | 95 | 634 | sedan | tesla-model-y-long-range-awd, tesla-model-3-long-range-awd, tesla-model-x-dual-motor |
| Rang 59 (line 60) | mg-zs-ev-long-range-726-kwh | MG | ZS EV Long Range (72.6 kWh) | BEV | 20.3 | 0 | 68.3 | 440 | suv |  |
| Rang 60 (line 61) | ford-explorer-ev-extended-range-rwd-77-kwh | Ford | Explorer EV Extended Range RWD (77 kWh) | BEV | 20.35 | 0 | 77 | 602 | suv | ford-explorer-electric |
| Rang 61 (line 62) | volkswagen-id5-pro-performance | Volkswagen | ID.5 Pro Performance | BEV | 20.4 | 0 | 77 | 536 | suv |  |
| Rang 64 (line 65) | nissan-ariya-63-kwh-fwd | Nissan | Ariya 63 kWh FWD | BEV | 20.6 | 0 | 63 | 404 | suv | nissan-ariya-87-kwh-e-4orce |
| Rang 65 (line 66) | bmw-ix1-xdrive30 | BMW | iX1 xDrive30 | BEV | 20.65 | 0 | 64.7 | 439 | suv |  |
| Rang 67 (line 68) | audi-q4-e-tron-45 | Audi | Q4 e-tron 45 | BEV | 20.85 | 0 | 77 | 533 | suv | audi-q4-e-tron-40 |
| Rang 70 (line 71) | hyundai-ioniq-plug-in-hybrid | Hyundai | Ioniq Plug-in-Hybrid | PHEV | 11.4 | 2.15 | 7.1 | 52 | hatchback (default – check) |  |
| Rang 72 (line 73) | volkswagen-golf-15-ehybrid-gte-viii-facelift-2025 | Volkswagen | Golf 1.5 eHybrid / GTE (VIII Facelift 2025) | PHEV | 13.4 | 1.85 | 19.7 | 143 | hatchback |  |
| Rang 73 (line 74) | mercedes-benz-eqs-450-v297 | Mercedes-Benz | EQS 450+ (V297) | BEV | 21.2 | 0 | 108.4 | 784 | sedan |  |
| Rang 74 (line 75) | toyota-prius-iii-plug-in-hybrid-2012-gen-1 | Toyota | Prius III Plug-in-Hybrid (2012, Gen 1) | PHEV | 10.8 | 2.3 | 3.3 | 25 | hatchback | toyota-prius-plug-in-hybrid |
| Rang 76 (line 77) | volvo-ex30-twin-motor-performance-69-kwh | Volvo | EX30 Twin Motor Performance (69 kWh) | BEV | 21.4 | 0 | 64 | 450 | suv | volvo-ex30-single-motor-extended-range |
| Rang 77 (line 78) | audi-a3-sportback-40-tfsi-e-8y-facelift-2025 | Audi | A3 Sportback 40 TFSI e (8Y Facelift 2025) | PHEV | 13.5 | 1.88 | 19.7 | 141 | hatchback |  |
| Rang 79 (line 80) | cupra-leon-15-e-hybrid-facelift-2025 | Cupra | Leon 1.5 e-Hybrid (Facelift 2025) | PHEV | 13.55 | 1.9 | 19.7 | 131 | hatchback |  |
| Rang 81 (line 82) | porsche-macan-4-electric | Porsche | Macan 4 Electric | BEV | 21.8 | 0 | 95 | 613 | suv |  |
| Rang 82 (line 83) | volvo-c40-ec40-recharge-single-motor-82-kwh | Volvo | C40 / EC40 Recharge Single Motor (82 kWh) | BEV | 21.8 | 0 | 79 | 581 | suv |  |
| Rang 86 (line 87) | ford-mustang-mach-e-extended-range-rwd-987-kwh | Ford | Mustang Mach-E Extended Range RWD (98.7 kWh) | BEV | 21.95 | 0 | 91 | 600 | suv | ford-mustang-mach-e-awd |
| Rang 87 (line 88) | kia-niro-16-gdi-plug-in-hybrid | Kia | Niro 1.6 GDI Plug-in-Hybrid | PHEV | 11.85 | 2.25 | 9 | 65 | suv |  |
| Rang 92 (line 93) | volkswagen-passat-variant-15-ehybrid-b9-2025 | Volkswagen | Passat Variant 1.5 eHybrid (B9, 2025) | PHEV | 14.6 | 1.92 | 19.7 | 133 | hatchback |  |
| Rang 93 (line 94) | skoda-superb-combi-15-tsi-iv-gen-4-2025 | Skoda | Superb Combi 1.5 TSI iV (Gen 4, 2025) | PHEV | 14.55 | 1.95 | 19.7 | 135 | hatchback |  |
| Rang 96 (line 97) | bmw-i7-xdrive60-g70 | BMW | i7 xDrive60 (G70) | BEV | 22.9 | 0 | 101.7 | 625 | sedan |  |
| Rang 101 (line 102) | fisker-ocean-extreme-113-kwh | Fisker | Ocean Extreme (113 kWh) | BEV | 23.4 | 0 | 106 | 707 | hatchback (default – check) |  |
| Rang 102 (line 103) | mercedes-benz-cla-250-e-coupe | Mercedes-Benz | CLA 250 e Coupé | PHEV | 12.4 | 2.45 | 11.5 | 79 | sedan |  |
| Rang 103 (line 104) | audi-e-tron-gt-quattro | Audi | e-tron GT quattro | BEV | 23.5 | 0 | 83.7 | 488 | hatchback (default – check) |  |
| Rang 105 (line 106) | volkswagen-id-buzz-pro-77-kwh | Volkswagen | ID. Buzz Pro (77 kWh) | BEV | 23.8 | 0 | 77 | 423 | large-suv |  |
| Rang 107 (line 108) | opel-ampera-chevrolet-volt-gen-1 | Opel | Ampera / Chevrolet Volt (Gen 1) | PHEV | 13.5 | 2.35 | 10.4 | 65 | hatchback (default – check) |  |
| Rang 108 (line 109) | mercedes-benz-a-250-e-w177 | Mercedes-Benz | A 250 e (W177) | PHEV | 12.6 | 2.5 | 11.5 | 77 | hatchback (default – check) |  |
| Rang 109 (line 110) | hyundai-ioniq-9-long-range-rwd-1103-kwh-2025 | Hyundai | Ioniq 9 Long Range RWD (110.3 kWh, 2025) | BEV | 23.9 | 0 | 106 | 620 | large-suv | hyundai-ioniq-5-awd-774-kwh |
| Rang 110 (line 111) | bmw-i3-rex-range-extender | BMW | i3 REx (Range Extender) | PHEV | 14.8 | 2.2 | 27.2 | 225 | hatchback (default – check) |  |
| Rang 111 (line 112) | kia-ceed-sportswagon-xceed-16-gdi-phev | Kia | Ceed Sportswagon / XCeed 1.6 GDI PHEV | PHEV | 12.1 | 2.65 | 7.1 | 50 | suv |  |
| Rang 112 (line 113) | volkswagen-golf-14-ehybrid-gte-viii | Volkswagen | Golf 1.4 eHybrid / GTE (VIII) | PHEV | 12.1 | 2.65 | 10.4 | 62 | hatchback |  |
| Rang 114 (line 115) | bmw-ix-xdrive50 | BMW | iX xDrive50 | BEV | 24.6 | 0 | 105.2 | 630 | large-suv |  |
| Rang 115 (line 116) | mercedes-benz-c-300-e-w206 | Mercedes-Benz | C 300 e (W206) | PHEV | 15.1 | 2.25 | 19.5 | 111 | sedan |  |
| Rang 116 (line 117) | volkswagen-tiguan-15-ehybrid-gen-3-2025 | Volkswagen | Tiguan 1.5 eHybrid (Gen 3, 2025) | PHEV | 15.8 | 2.15 | 19.7 | 125 | suv | volkswagen-tiguan-ehybrid |
| Rang 118 (line 119) | audi-a3-sportback-40-tfsi-e-8y | Audi | A3 Sportback 40 TFSI e (8Y) | PHEV | 12.2 | 2.75 | 10.4 | 66 | hatchback |  |
| Rang 119 (line 120) | mercedes-benz-eqc-400-4matic-n293 | Mercedes-Benz | EQC 400 4MATIC (N293) | BEV | 24.9 | 0 | 80 | 417 | suv |  |
| Rang 120 (line 121) | cupra-leon-14-e-hybrid | Cupra | Leon 1.4 e-Hybrid | PHEV | 12.25 | 2.75 | 10.4 | 61 | hatchback |  |
| Rang 121 (line 122) | cupra-terramar-15-e-hybrid-2025 | Cupra | Terramar 1.5 e-Hybrid (2025) | PHEV | 15.9 | 2.18 | 19.7 | 121 | suv |  |
| Rang 124 (line 125) | byd-tang-ev-awd-864-kwh | BYD | Tang EV AWD (86.4 kWh) | BEV | 25.4 | 0 | 86.4 | 400 | large-suv |  |
| Rang 125 (line 126) | bmw-225xe-active-tourer-u06 | BMW | 225xe Active Tourer (U06) | PHEV | 14.1 | 2.55 | 14.2 | 92 | hatchback |  |
| Rang 126 (line 127) | peugeot-308-hybrid-180-225 | Peugeot | 308 Hybrid 180 / 225 | PHEV | 12.35 | 2.85 | 10.8 | 60 | hatchback |  |
| Rang 127 (line 128) | byd-seal-u-dm-i-boost-design | BYD | Seal U DM-i (Boost / Design) | PHEV | 15.2 | 2.4 | 18.3 | 80 | suv |  |
| Rang 129 (line 130) | ford-c-max-energi | Ford | C-Max Energi | PHEV | 13.8 | 2.65 | 5.6 | 34 | hatchback (default – check) |  |
| Rang 131 (line 132) | kia-ev9-awd-998-kwh | Kia | EV9 AWD (99.8 kWh) | BEV | 25.8 | 0 | 96 | 505 | large-suv |  |
| Rang 132 (line 133) | renault-megane-grandtour-e-tech-plug-in-160 | Renault | Megane Grandtour E-Tech Plug-in 160 | PHEV | 12.15 | 2.95 | 7.5 | 50 | hatchback |  |
| Rang 133 (line 134) | volkswagen-golf-gte-vii-gen-1 | Volkswagen | Golf GTE (VII, Gen 1) | PHEV | 12.8 | 2.85 | 7 | 42 | hatchback |  |
| Rang 134 (line 135) | audi-a3-sportback-e-tron-8v-gen-1 | Audi | A3 Sportback e-tron (8V, Gen 1) | PHEV | 12.9 | 2.85 | 7 | 40 | hatchback |  |
| Rang 136 (line 137) | volkswagen-passat-gte-variant-b8 | Volkswagen | Passat GTE Variant (B8) | PHEV | 13.4 | 2.8 | 10.4 | 56 | sedan |  |
| Rang 138 (line 139) | volvo-ex90-twin-motor-awd-111-kwh | Volvo | EX90 Twin Motor AWD (111 kWh) | BEV | 26.2 | 0 | 107 | 600 | large-suv |  |
| Rang 139 (line 140) | skoda-superb-iv-combi-3v | Skoda | Superb iV Combi (3V) | PHEV | 13.35 | 2.82 | 10.4 | 62 | sedan |  |
| Rang 140 (line 141) | mercedes-benz-e-300-e-w214 | Mercedes-Benz | E 300 e (W214) | PHEV | 15.95 | 2.4 | 19.5 | 115 | sedan |  |
| Rang 141 (line 142) | bmw-x1-xdrive30e-u11 | BMW | X1 xDrive30e (U11) | PHEV | 14.45 | 2.65 | 14.2 | 89 | suv |  |
| Rang 142 (line 143) | suzuki-across-25-plug-in-hybrid-4x4 | Suzuki | Across 2.5 Plug-in-Hybrid 4x4 | PHEV | 15.26 | 2.52 | 14.5 | 75 | hatchback (default – check) |  |
| Rang 147 (line 148) | volkswagen-arteon-ehybrid-shooting-brake | Volkswagen | Arteon eHybrid Shooting Brake | PHEV | 13.65 | 2.85 | 10.4 | 57 | sedan |  |
| Rang 149 (line 150) | peugeot-408-hybrid-225 | Peugeot | 408 Hybrid 225 | PHEV | 13.2 | 2.95 | 10.8 | 63 | hatchback (default – check) |  |
| Rang 150 (line 151) | audi-e-tron-55-q8-e-tron-55-quattro | Audi | e-tron 55 / Q8 e-tron 55 quattro | BEV | 26.8 | 0 | 106 | 582 | large-suv |  |
| Rang 151 (line 152) | ds-4-e-tense-225 | DS | 4 E-Tense 225 | PHEV | 12.95 | 3 | 10.8 | 62 | hatchback (default – check) |  |
| Rang 152 (line 153) | volvo-v60-recharge-t6-t8-awd | Volvo | V60 Recharge T6 / T8 AWD | PHEV | 15.1 | 2.65 | 14.9 | 91 | hatchback (default – check) |  |
| Rang 153 (line 154) | cupra-formentor-14-e-hybrid | Cupra | Formentor 1.4 e-Hybrid | PHEV | 13.1 | 2.98 | 10.4 | 55 | suv | cupra-formentor-vz-e-hybrid |
| Rang 155 (line 156) | peugeot-508-sw-hybrid-225 | Peugeot | 508 SW Hybrid 225 | PHEV | 13.45 | 2.95 | 10.8 | 62 | hatchback (default – check) |  |
| Rang 156 (line 157) | mazda-mx-30-e-skyactiv-r-ev | Mazda | MX-30 e-Skyactiv R-EV | PHEV | 16.5 | 2.5 | 17.8 | 85 | suv |  |
| Rang 158 (line 159) | bmw-330e-limousine-g20 | BMW | 330e Limousine (G20) | PHEV | 13.85 | 2.95 | 10.4 | 62 | sedan |  |
| Rang 159 (line 160) | bmw-530e-limousine-g60 | BMW | 530e Limousine (G60) | PHEV | 15.8 | 2.65 | 19.4 | 103 | sedan |  |
| Rang 160 (line 161) | citroen-c5-x-hybrid-225 | Citroën | C5 X Hybrid 225 | PHEV | 13.55 | 3.02 | 10.8 | 60 | hatchback (default – check) | citroen-c5-aircross-plug-in-hybrid |
| Rang 161 (line 162) | ds-9-e-tense-250-360-4x4 | DS | 9 E-Tense 250 / 360 4x4 | PHEV | 14.2 | 2.98 | 12.8 | 70 | hatchback (default – check) |  |
| Rang 162 (line 163) | lynk-co-01-phev | Lynk & Co | 01 PHEV | PHEV | 14.8 | 2.9 | 14.1 | 69 | suv |  |
| Rang 164 (line 165) | volvo-v90-recharge-t6-t8-awd | Volvo | V90 Recharge T6 / T8 AWD | PHEV | 15.65 | 2.85 | 14.9 | 87 | hatchback (default – check) |  |
| Rang 167 (line 168) | bmw-x3-30e-xdrive-g45-2025 | BMW | X3 30e xDrive (G45, 2025) | PHEV | 17.2 | 2.65 | 19.7 | 90 | suv | bmw-x3-xdrive30e |
| Rang 168 (line 169) | mercedes-benz-eqv-300-lang-90-kwh | Mercedes-Benz | EQV 300 Lang (90 kWh) | BEV | 28.9 | 0 | 90 | 356 | hatchback (default – check) |  |
| Rang 169 (line 170) | bmw-225xe-active-tourer-f45-gen-1 | BMW | 225xe Active Tourer (F45, Gen 1) | PHEV | 13.6 | 3.3 | 7.7 | 47 | hatchback |  |
| Rang 170 (line 171) | audi-q3-45-tfsi-e | Audi | Q3 45 TFSI e | PHEV | 14.6 | 3.15 | 10.4 | 51 | suv |  |
| Rang 171 (line 172) | ds-7-e-tense-300-4x4 | DS | 7 E-Tense 300 4x4 | PHEV | 14.65 | 3.15 | 12.8 | 65 | suv |  |
| Rang 172 (line 173) | mg-ehs-plug-in-hybrid | MG | EHS Plug-in-Hybrid | PHEV | 15.1 | 3.15 | 14.9 | 52 | suv |  |
| Rang 173 (line 174) | mini-countryman-se-all4-phev | Mini | Countryman SE ALL4 (PHEV) | PHEV | 11.75 | 3.72 | 8.8 | 51 | suv |  |
| Rang 174 (line 175) | mercedes-benz-c-350-e-w205-gen-1 | Mercedes-Benz | C 350 e (W205, Gen 1) | PHEV | 14.5 | 3.35 | 5 | 31 | sedan |  |
| Rang 175 (line 176) | audi-a6-50-tfsi-e-quattro-c8 | Audi | A6 50 TFSI e quattro (C8) | PHEV | 16.1 | 3.1 | 14.4 | 73 | sedan |  |
| Rang 180 (line 181) | ford-f-150-lightning-98-kwh-eu-import | Ford | F-150 Lightning (98 kWh, EU-Import) | BEV | 31.5 | 0 | 98 | 386 | hatchback (default – check) |  |
| Rang 183 (line 184) | jeep-renegade-4xe | Jeep | Renegade 4xe | PHEV | 14.4 | 3.75 | 9.1 | 49 | suv |  |
| Rang 185 (line 186) | hyundai-santa-fe-16-t-gdi-phev-4wd | Hyundai | Santa Fe 1.6 T-GDI PHEV 4WD | PHEV | 15.6 | 3.65 | 11.8 | 58 | large-suv |  |
| Rang 186 (line 187) | jeep-compass-4xe | Jeep | Compass 4xe | PHEV | 14.9 | 3.8 | 9.1 | 49 | suv |  |
| Rang 187 (line 188) | kia-sorento-16-t-gdi-phev-awd | Kia | Sorento 1.6 T-GDI PHEV AWD | PHEV | 15.75 | 3.7 | 11.8 | 57 | large-suv |  |
| Rang 188 (line 189) | mercedes-benz-gle-400-e-4matic-v167 | Mercedes-Benz | GLE 400 e 4MATIC (V167) | PHEV | 20.4 | 2.95 | 23.4 | 105 | large-suv |  |
| Rang 190 (line 191) | bmw-x5-xdrive50e-g05 | BMW | X5 xDrive50e (G05) | PHEV | 20.15 | 3.1 | 25.7 | 110 | large-suv |  |
| Rang 192 (line 193) | bmw-750e-xdrive-g70 | BMW | 750e xDrive (G70) | PHEV | 19.2 | 3.45 | 18.7 | 87 | sedan |  |
| Rang 193 (line 194) | mercedes-benz-s-580-e-w223 | Mercedes-Benz | S 580 e (W223) | PHEV | 19.6 | 3.5 | 21.5 | 113 | hatchback (default – check) |  |
| Rang 195 (line 196) | volvo-xc90-recharge-t8-awd | Volvo | XC90 Recharge T8 AWD | PHEV | 17.8 | 3.85 | 14.9 | 73 | large-suv |  |
| Rang 196 (line 197) | mitsubishi-outlander-phev-2013-2021-gen-1 | Mitsubishi | Outlander PHEV (2013–2021, Gen 1) | PHEV | 16.8 | 4.2 | 10.5 | 45 | large-suv | mitsubishi-outlander-phev-4wd |
| Rang 198 (line 199) | land-rover-discovery-sport-p300e | Land Rover | Discovery Sport P300e | PHEV | 16.3 | 4.35 | 12.2 | 61 | large-suv |  |
| Rang 200 (line 201) | audi-a8-60-tfsi-e-quattro-d5 | Audi | A8 60 TFSI e quattro (D5) | PHEV | 19.1 | 3.95 | 14.4 | 59 | sedan |  |
| Rang 201 (line 202) | audi-q7-55-tfsi-e-quattro-4m | Audi | Q7 55 TFSI e quattro (4M) | PHEV | 19.9 | 4.1 | 14.4 | 50 | large-suv |  |
| Rang 202 (line 203) | volkswagen-touareg-r-ehybrid | Volkswagen | Touareg R eHybrid | PHEV | 20.1 | 4.15 | 14.3 | 51 | large-suv |  |
| Rang 205 (line 206) | mclaren-artura-coupe-spider | McLaren | Artura (Coupé / Spider) | PHEV | 17.5 | 4.9 | 6.2 | 31 | hatchback (default – check) |  |
| Rang 206 (line 207) | ferrari-296-gtb-gts | Ferrari | 296 GTB / GTS | PHEV | 18.2 | 5.2 | 6 | 25 | hatchback (default – check) |  |
| Rang 208 (line 209) | land-rover-defender-110-p400e | Land Rover | Defender 110 P400e | PHEV | 21.8 | 4.65 | 15.4 | 43 | large-suv |  |
| Rang 209 (line 210) | bentley-flying-spur-hybrid | Bentley | Flying Spur Hybrid | PHEV | 20.5 | 4.95 | 14.1 | 41 | hatchback (default – check) |  |
| Rang 210 (line 211) | jeep-wrangler-unlimited-4xe | Jeep | Wrangler Unlimited 4xe | PHEV | 21.5 | 4.85 | 14.8 | 44 | suv |  |
| Rang 211 (line 212) | bentley-bentayga-hybrid | Bentley | Bentayga Hybrid | PHEV | 21.8 | 5.1 | 14.1 | 45 | large-suv |  |
| Rang 212 (line 213) | ferrari-sf90-stradale-spider | Ferrari | SF90 Stradale / Spider | PHEV | 19.8 | 5.6 | 6.5 | 25 | hatchback (default – check) |  |
| Rang 213 (line 214) | lamborghini-urus-se | Lamborghini | Urus SE | PHEV | 22.5 | 5.45 | 21.8 | 60 | large-suv |  |
| Rang 214 (line 215) | bmw-xm-g09 | BMW | XM (G09) | PHEV | 23.8 | 5.5 | 25.7 | 88 | hatchback (default – check) |  |

## Hidden (not in the sheet, kept in vehicles.ts with `hidden: true`)

| id | brand | model | type |
| --- | --- | --- | --- |
| audi-q4-e-tron-40 | Audi | Q4 e-tron 40 | BEV |
| citroen-c5-aircross-plug-in-hybrid | Citroën | C5 Aircross Plug-in-Hybrid | PHEV |
| cupra-born-77-kwh | Cupra | Born (77 kWh) | BEV |
| cupra-formentor-vz-e-hybrid | Cupra | Formentor VZ e-Hybrid | PHEV |
| cupra-tavascan-vz-awd | Cupra | Tavascan VZ AWD | BEV |
| dacia-spring-electric-65 | Dacia | Spring Electric 65 | BEV |
| dacia-spring-electric-45 | Dacia | Spring Electric 45 | BEV |
| fiat-600e | Fiat | 600e | BEV |
| ford-mustang-mach-e-awd | Ford | Mustang Mach-E AWD | BEV |
| ford-explorer-electric | Ford | Explorer Electric | BEV |
| mini-countryman-se-all4 | Mini | Countryman SE ALL4 | BEV |

## Skipped

| CSV | vehicle | reason |
| --- | --- | --- |
| Rang 69 (line 70) | Opel Grandland X Hybrid4 (Ref.) | reference vehicle – already in the app |
| Rang 99 (line 100) | Mercedes-Benz C 300 de (W206, Diesel) | diesel PHEV – the app prices fuel as petrol (CHF/L), excluded |
| Rang 122 (line 123) | Mercedes-Benz E 300 de (W214, Diesel) | diesel PHEV – the app prices fuel as petrol (CHF/L), excluded |

## Per brand

| brand | before | new | after |
| --- | --- | --- | --- |
| Alfa Romeo | 2 |  | 2 |
| Audi | 3 | 10 | 13 |
| Bentley | 0 | 2 | 2 |
| BMW | 3 | 15 | 18 |
| BYD | 0 | 5 | 5 |
| Citroën | 3 | 1 | 4 |
| Cupra | 3 | 5 | 8 |
| Dacia | 2 | 1 | 3 |
| DS | 0 | 3 | 3 |
| Ferrari | 0 | 2 | 2 |
| Fiat | 2 |  | 2 |
| Fisker | 0 | 1 | 1 |
| Ford | 3 | 4 | 7 |
| GWM | 0 | 1 | 1 |
| Honda | 2 | 1 | 3 |
| Hyundai | 3 | 6 | 9 |
| Jaguar | 1 |  | 1 |
| Jeep | 0 | 4 | 4 |
| Kia | 3 | 6 | 9 |
| Lamborghini | 0 | 1 | 1 |
| Land Rover | 3 | 2 | 5 |
| Lexus | 2 |  | 2 |
| Lucid | 0 | 1 | 1 |
| Lynk & Co | 0 | 1 | 1 |
| Mazda | 2 | 1 | 3 |
| McLaren | 0 | 1 | 1 |
| Mercedes-Benz | 3 | 12 | 15 |
| MG | 0 | 4 | 4 |
| Mini | 2 | 1 | 3 |
| Mitsubishi | 3 | 2 | 5 |
| Nissan | 2 | 2 | 4 |
| Opel | 3 | 3 | 6 |
| Peugeot | 3 | 5 | 8 |
| Polestar | 3 | 1 | 4 |
| Porsche | 3 | 1 | 4 |
| Renault | 3 | 5 | 8 |
| Seat | 2 |  | 2 |
| Skoda | 3 | 4 | 7 |
| Smart | 0 | 2 | 2 |
| Subaru | 1 |  | 1 |
| Suzuki | 0 | 1 | 1 |
| Tesla | 3 | 4 | 7 |
| Toyota | 3 | 1 | 4 |
| Volkswagen | 3 | 15 | 18 |
| Volvo | 3 | 6 | 9 |
