# Better pictures: ideas and samples (30 Dec 2026)

**Update, 30 Dec:** Nabeel picked idea 2. It and idea 1 are built in v13.1. The text below describes the samples, which were laid over a test copy of v12.9.

| Idea | What is wrong now | What changes |
| --- | --- | --- |
| 1. Sharp laptop map | The map text is soft on a laptop screen at 100% scaling | `will-change:transform` on `#map` together with the tilt makes Chrome stretch a finished picture. Dropping it fixes it. Phones, and a laptop at 125%, are not affected |
| 2. Richer map | Rivers are straight bars, seas are flat, each mountain area has two grey zigzags | Shallow water, winding rivers, shaded mountains, trees, dunes, thinner borders and roads |
| 3. Real cities | A city is a hexagon | A small walled town, or a castle for a capital, in the crown's colour |
| 4. New soldiers | Figures are one colour from head to foot | Faces, steel, leather, crown colour on cloth and shields. Four samples exist. The rest need drawing |

## Things decided before
- **Sharper coastlines** were dropped on 21 Nov because they meant re-carving all 367 cells and breaking saves. This sample only bends the line that is DRAWN. The cells, rules and saves are not touched.
- **Hand-redrawn 3D-style unit models** were dropped on 20 Nov. Idea 4 is flat drawings, not 3D, but it is still a redraw.

## Speed
Middle frame time on a phone-sized screen in a cloud test machine without a graphics card. Compare the columns with each other, not with a real phone.

| Map width | v12.9 | Sample |
| --- | --- | --- |
| 110 (close) | 38 to 41 ms | 47 to 53 ms |
| 280 | 30 to 32 ms | 38 to 42 ms |
| 900 (far) | 17 ms | about 32 ms |

The far view must get cheaper before this ships, for example by leaving out trees and hills when zoomed out and drawing only what is on screen. Most of the first draft's extra cost was the see-through glow round the coasts; two solid bands are far cheaper.

## Known faults in the sample
Thin pale lines show between some cells, some trees sit under names, and the higher-tier soldiers share one figure per arm. The snow colour in the north comes from the ground type already in the rules.

`sample-look.js` is the test overlay that drew the pictures. The game does not load it.
