# Class XI Chemistry — visual implementation audit

Visual policy: use a visual only when it clarifies a structure, spatial arrangement, reaction path, apparatus, graph or process. A topic that is already clear through text, equations and worked examples is intentionally left without a diagram. A 3D scene is registered only when spatial understanding or movement adds value, and every 3D scene has a matching 2D companion.

## Current registration counts

| Chapter | Topics | 2D diagrams | Interactive 3D | Real photos | No visual needed |
|---|---:|---:|---:|---:|---:|
| 1. Some Basic Concepts | 84 | 5 | 2 | 1 | 79 |
| 2. Structure of Atom | 102 | 36 | 12 | 0 | 66 |
| 3. Classification and Periodicity | 78 | 17 | 11 | 0 | 61 |
| 4. Chemical Bonding | 108 | 64 | 36 | 0 | 44 |
| 5. Chemical Thermodynamics | 120 | 24 | 16 | 0 | 96 |
| 6. Equilibrium | 80 | 40 | 31 | 0 | 40 |
| 7. Redox Reactions | 48 | 29 | 29 | 4 | 19 |
| 8. Organic Chemistry | 121 | 90 | 45 | 11 | 31 |
| 9. Hydrocarbons | 109 | 56 | 49 | 0 | 53 |
| **Total** | **850** | **361** | **231** | **16** | **489** |

Counts are registration counts; a topic may have a 2D diagram, a paired 3D scene, and/or a real photo, so columns are not additive.

## Periodic Table

The Classification and Periodicity chapter includes an interactive 2D periodic table with all 118 confirmed elements. Selecting an element shows atomic number, symbol, name, atomic mass, group, period, block, family, phase, electron configuration, shell distribution, atomic radius, Pauling electronegativity, first ionisation energy, electron detachment energy, melting/boiling points, density, molar heat capacity, appearance and discovery information. Missing data is displayed as unavailable rather than fabricated. Superheavy-element properties are flagged as predictions.

Element data is adapted from **Bowserinator/Periodic-Table-JSON** (CC BY-SA 3.0): https://github.com/Bowserinator/Periodic-Table-JSON. The dataset is filtered to atomic numbers 1–118; the source licence and attribution are shown with the table.

## Real laboratory photographs

Photographs are used only where students benefit from seeing the real equipment: titration apparatus, distillation apparatus, TLC plate and laboratory pipettes. Each image retains a source/licence link and author/licence credit in its caption. The Commons files are not presented as VenuJEE-owned photographs.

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
