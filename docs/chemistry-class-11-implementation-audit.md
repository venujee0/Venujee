# Class XI Chemistry — implementation audit and scope

> **Historical snapshot — superseded on 2026-12-03.** The inventory below records the earlier pre-master-850 implementation and must not be used as the current topic or visual count. The active Chemistry source of truth is `src/classes/class-11/chemistry/SYLLABUS-MAP.md`; current selective visual counts are in `docs/chemistry-visual-audit.md`.


Audit date: 2026-12-02  
Repository: `venujee0/Venujee`  
Branch inspected: `main`

## Verified current loader inventory

The counts below are **loaded JavaScript module files**, not counts of individual concepts, diagrams, or 3D scenes.

| Chapter | Topic modules | Example modules | Formula modules | 2D diagram modules | 3D model modules |
|---|---:|---:|---:|---:|---:|
| 1. Some Basic Concepts of Chemistry | 28 | 33 | 16 | 7 | 13 |
| 2. Structure of Atom | 16 | 1 | 1 | 1 | 1 |
| 3–9 | Not registered in the inspected loader | — | — | — | — |

Chapter 2's single 2D and 3D files register multiple visual keys/scenes. Therefore file counts must not be reported as diagram/scene counts. Chapter 1's model files also include topic-specific model registrations.

The loader currently registers Chemistry Chapter 1 and Chapter 2 content. This audit does not infer that unregistered chapter folders do not exist; it only records what is present in the inspected loader manifest.

## Official CBSE 2026–27 Class XI scope

The nine theory units are:
1. Some Basic Concepts of Chemistry
2. Structure of Atom
3. Classification of Elements and Periodicity in Properties
4. Chemical Bonding and Molecular Structure
5. Chemical Thermodynamics
6. Equilibrium
7. Redox Reactions
8. Organic Chemistry: Some Basic Principles and Techniques
9. Hydrocarbons

The 2026–27 CBSE document also identifies **s- and p-Block Elements** and **The Gaseous State** as formative-learning topics. Include them as clearly labelled supporting/extension content, not as extra official theory units.

## JEE Advanced 2026 cross-check

The official JEE Advanced 2026 Chemistry syllabus explicitly includes:
- States of Matter: Gases and Liquids (gas laws, ideal and real gases, van der Waals equation, kinetic theory, partial pressures, diffusion, intermolecular interactions, vapour pressure, surface tension and viscosity).
- Advanced atomic structure, chemical bonding, thermodynamics, chemical/ionic equilibrium, periodicity and organic chemistry/hydrocarbons.
- Additional standalone units outside the nine CBSE Class XI chapters, including Electrochemistry, Chemical Kinetics, Solid State, Solutions, Surface Chemistry, Hydrogen, s-Block, p-Block, d/f-Block, Coordination Compounds, Isolation of Metals, Qualitative Analysis and Environmental Chemistry.

Keep standalone syllabus units in a separate linked extension library instead of silently inserting them into the wrong chapter.

## Counting policy before implementation

The previously discussed **642 topic entries, 105 2D diagrams and 60 3D models are planning estimates, not yet verified website counts**. Do not present them as completed or audited totals.

Before locking totals:
1. Create a unique topic ID for each teachable concept/subconcept and remove duplicate labels.
2. Tag each topic: NCERT, CBSE, ISC, JEE Main, JEE Advanced, Olympiad/extension.
3. Count actual registered 2D diagram keys and 3D scene keys, not merely files.
4. For each 3D scene, record the corresponding 2D reference key.
5. Keep Hindi and English explanations in parallel and verify both render.
6. Run the repository structural validator and browser/device checks after each chapter batch.

## Required lesson format

Each topic should include: prerequisites; easy Hindi and English explanation; definitions; physical/chemical intuition; labelled diagrams where useful; formula derivation and symbol/unit meanings; solved examples from basic to advanced; stepwise problem-solving method; common mistakes; board/JEE Main/JEE Advanced/Olympiad question patterns; practice questions with worked solutions; concise revision points.

## Safety boundary

Do not edit Class XII or Mock Test content while implementing this Class XI Chemistry work.
