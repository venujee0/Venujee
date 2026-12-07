# Class XI Chemistry — visual implementation audit

Visual policy: use a visual only when it clarifies a structure, spatial arrangement, reaction path, apparatus, graph or process. A topic that is already clear through text, equations and worked examples is intentionally left without a diagram. A 3D scene is registered only when spatial understanding or movement adds value, and every 3D scene has a matching 2D companion.

## Current registration counts

| Chapter | Topics | 2D diagrams | Interactive 3D | Photo placements | Time controls | No visual needed |
|---|---:|---:|---:|---:|---:|
| 1. Some Basic Concepts | 84 | 5 | 2 | 1 | 0 | 79 |
| 2. Structure of Atom | 102 | 36 | 12 | 0 | 3 | 66 |
| 3. Classification and Periodicity | 78 | 17 | 11 | 0 | 0 | 61 |
| 4. Chemical Bonding | 108 | 71 | 43 | 0 | 0 | 37 |
| 5. Chemical Thermodynamics | 120 | 24 | 16 | 0 | 16 | 96 |
| 6. Equilibrium | 80 | 40 | 31 | 0 | 31 | 40 |
| 7. Redox Reactions | 48 | 29 | 29 | 4 | 0 | 19 |
| 8. Organic Chemistry | 121 | 90 | 45 | 11 | 3 | 31 |
| 9. Hydrocarbons | 109 | 56 | 49 | 0 | 0 | 53 |
| **Total** | **850** | **368** | **238** | **16** | **53** | **482** |

Counts are registration counts; a topic may have a 2D diagram, a paired 3D scene, and/or a real photo, so columns are not additive. Timeline and play controls appear only on the 53 time-dependent models; static molecular structures and apparatus models have no time slider.

## Periodic Table

The Classification and Periodicity chapter includes an interactive 2D periodic table with all 118 confirmed elements. Selecting an element shows atomic number, symbol, name, atomic mass, group, period, block, family, phase, electron configuration, shell distribution, atomic radius with its measurement method, Pauling electronegativity, first ionisation energy, electron detachment energy, melting/boiling points, density in source and normalized units, molar heat capacity, appearance, discovery information and electron-configuration confirmation status. Missing data is displayed as unavailable rather than fabricated. Superheavy-element properties are flagged as predictions.

Element data is adapted from **Bowserinator/Periodic-Table-JSON** (CC BY-SA 3.0): https://github.com/Bowserinator/Periodic-Table-JSON. The dataset is filtered to atomic numbers 1–118; the source licence and attribution are shown with the table.

## Real laboratory photographs

Four distinct real photographs are placed at 16 related practical topics: titration apparatus, distillation apparatus, TLC plate and laboratory pipettes. Reuse is limited to topics where the same apparatus is relevant. Each image retains a source/licence link and author/licence credit in its caption. The Commons files are not presented as VenuJEE-owned photographs.

## Automated validation

`tests/chemistry-master-850-audit.mjs` checks:
- exact chapter and total topic counts;
- globally unique topic titles and topic IDs;
- bilingual topic headings and substantive bilingual note bodies;
- visual-policy registration consistency;
- valid 2D markup and non-empty 3D geometry;
- 2D companions for every 3D scene;
- all 118 periodic-table records and their core fields;
- source/licence links for real photographs;
- Chemistry loader paths limited to the master engine, periodic data and nine chapter modules.

Automated checks do not establish the scientific correctness of every diagram or replace a real browser/device review.
