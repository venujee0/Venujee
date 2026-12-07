# Class XI Physics — syllabus and implementation roadmap

**Audit date:** 1 December 2026  
**Repository:** `venujee0/Venujee`, branch `main`  
**Scope:** Class XI Physics only. Class XII and Mock Test/PYQ are protected from this work.

## 1. Board and entrance-exam baseline

| Curriculum | Baseline used | What the website must cover |
|---|---|---|
| CBSE Class XI | 2026–27 Physics (Code 042) | 10 units, 14 chapters, 70 theory marks + 30 practical marks. Grouped theory weights: Units I–III 23; IV–VI 17; VII–IX 20; X 10. |
| ISC Class XI | Latest available CISCE Class XI syllabus for the 2027–28/2028 examination cycle | Full Class XI topic depth plus prescribed experiments and demonstrations. Class XI is ISC, not the ICSE Class X board examination. |
| JEE Main | 2027 official syllabus | All Class XI-aligned Physics topics plus all 18 Experimental Skills items. |
| JEE Advanced | 2026 official syllabus (latest official version available on this audit date) | Advanced mechanics, fluids, thermal physics, oscillations, waves and experimental skills. Do not label the 2027 Advanced syllabus as official until IIT releases it. |
| NCERT | Class XI Physics Parts I and II, 2026–27 applicable content | Chapter order, definitions, derivations and school-level learning sequence. |

**Syllabus handling rule:** a topic may be shared across boards but have different exam tags or depth. Do not tag an ISC-only extension as JEE Advanced core, and do not label a JEE Advanced extension as CBSE/ISC core without a syllabus source.

## 1A. Source documents used for the crosswalk

- **CBSE Class XI Physics 2026–27 (official):** https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Physics_SecP2_2026-27.pdf
- **JEE Main 2027 syllabus (official NTA PDF):** https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/20261024683680768.pdf
- **JEE Advanced 2026 syllabus (official IIT PDF):** https://jeeadv.ac.in/documents/jee-advanced-2026-syllabus.pdf
- **ISC Physics 2027 syllabus (official CISCE PDF):** https://cisce.org/wp-content/uploads/2025/04/18.-ISC-Physics-1.pdf
- **ISC Class XI Physics Year 2028 syllabus text (CISCE January 2026 issue, mirrored for reading):** https://docs.aglasem.com/view/a08fc2f8-aa95-4a81-8fde-c91a5222a0d5

The official ISC Year 2027 booklet is the CISCE-hosted source; the Year 2028 Class XI text is used to check the current 2026–27 teaching cycle. Do not confuse **ICSE** (Class X examination) with **ISC** (Class XI–XII programme).

## 2. Class XI Physics chapter inventory

| # | Chapter | Topic modules | 2D keys | 3D keys |
|---:|---|---:|---:|---:|
| 1 | Units and Measurements | 40 | 41 | 41 |
| 2 | Motion in a Straight Line | 21 | 21 | 21 |
| 3 | Motion in a Plane | 22 | 22 | 22 |
| 4 | Laws of Motion | 35 | 35 | 35 |
| 5 | Work, Energy and Power | 26 | 26 | 26 |
| 6 | System of Particles and Rotational Motion | 30 | 30 | 30 |
| 7 | Gravitation | 25 | 25 | 25 |
| 8 | Mechanical Properties of Solids | 17 | 17 | 17 |
| 9 | Mechanical Properties of Fluids | 36 | 36 | 36 |
| 10 | Thermal Properties of Matter | 27 | 27 | 27 |
| 11 | Thermodynamics | 27 | 27 | 27 |
| 12 | Kinetic Theory | 17 | 17 | 17 |
| 13 | Oscillations | 29 | 29 | 29 |
| 14 | Waves | 33 | 33 | 33 |
|  | **14 theory chapters** | **385** | **386** | **386** |
|  | Experimental Skills and Practical Activities (separate section) | **30** | **30** | **30** |
|  | **Total** | **415** | **416** | **416** |

Chapter 1 has 40 topic modules that currently expose 41 teaching sections; every section receives a distinct 2D and 3D visual key. Two chapter exercise sections and one additional loaded Motion section account for the 418 Physics sections exposed by the Class XI loader.

## 3. Practical and experimental coverage

The practical section contains 30 teaching modules. This is a content catalogue, not a claim that schools must perform 30 separate experiments. CBSE's record requires at least 8 experiments (4 from each section), 6 activities (3 from each section) and a project; ISC separates theory, practical, project work and practical file marks. The website maps the prescribed experiments and activities so teachers can select the required record work.

- The first 19 modules cover the 18 JEE Main 2027 Experimental Skills items; metre bridge and resistivity are split into separate teaching modules.
- Eleven additional modules cover CBSE, ISC and JEE Advanced gaps:
  1. Spherometer — radius of curvature
  2. Three concurrent forces — equilibrium and parallelogram law
  3. Inclined-plane force and limiting-friction graphs
  4. Spring constant and mass–period relation
  5. Boyle's law
  6. Newton's law of cooling and cooling curve
  7. Tuning-fork frequency and both sonometer laws
  8. Focal length by the u–v method
  9. Post Office Box
  10. Beam balance
  11. CBSE activity bank: paper scale, error bars, rolling friction, projectile range, double-incline energy conservation, pendulum energy dissipation, thermal demonstrations and Bernoulli demonstration.

Existing practical modules also cover Young's modulus (including Searle's two-wire arrangement), Vernier calipers and beaker volume, screw gauge and irregular lamina volume, metre-scale moments, specific heat of solids/liquids, surface tension, viscosity, resonance tube, Ohm's law, metre bridge, resistivity, galvanometer half-deflection, prism deviation, glass-slab refractive index, p–n diode, Zener diode and component identification.

## 4. Syllabus gaps added in this audit

### Theory
- Thermodynamics: separate gas bulk modulus topic, deriving isothermal (B_T=P) and adiabatic (B_S=\gamma P), with the sound-speed connection.
- Laws of Motion: added the ISC pulling/pushing-roller derivation, including the force-height-dependent friction direction and no-slip condition.
- Laws of Motion: expanded momentum-rate form (\Sigma F=dp/dt), impulse, component method, and a carefully qualified high-speed note.
- Gravitation: geostationary orbit conditions, sidereal period, orbital radius, altitude and speed.
- Thermal Properties: spectral radiancy curves, peak shift, area under the curve, emissivity and Kirchhoff-law connection.
- Thermal Properties: detailed Searle thermal-conductivity experiment and calculation.
- Waves: sound speed in gases, liquids and solids; Newton's isothermal formula and Laplace's adiabatic correction; temperature and humidity dependence.
- Laws of Motion: corrected rolling resistance, lubrication, bearings and streamlining explanation and repaired malformed HTML.

### Practical
- Added the eleven modules listed in Section 3.
- Added seconds-pendulum length, mass independence of period, both sonometer laws, both Boyle graph forms, and molten-wax cooling activity.
- Extended Vernier and screw-gauge modules to cover beaker volume and irregular lamina volume/error propagation.

## 4A. Second-pass syllabus gaps checked and closed

A second content-level pass against the detailed ISC Year 2028 Class XI scope and the current CBSE/JEE documents found these omissions or incomplete bilingual treatments. The existing chapter count did not by itself prove that these sub-points were taught.

- **Chapter 2 — Motion in a Straight Line:** completed the Hindi point-particle/rest-and-motion explanation; added the elementary differentiation and integration formulae used in kinematics, including power, trigonometric, exponential and logarithmic examples.
- **Chapter 3 — Motion in a Plane:** completed coplanar vectors, scalar multiplication, zero-vector identity and vector-addition properties in Hindi; made the parallelogram resultant/difference formulae and special cases explicit in both languages.
- **Chapter 4 — Laws of Motion:** added the three-coplanar-force rigid-body equilibrium/ladder treatment and repaired empty common-mistake headings. The separate pseudo-force and uniformly accelerated-frame topic remains included.
- **Chapter 5 — Work, Energy and Power:** added the ISC rest-mass energy equivalence E₀=mc² as a no-derivation scope note, clearly separated from classical mechanical kinetic energy.
- **Chapter 11 — Thermodynamics:** added the 1 cal = 4.186 J conversion and the requirement to use a consistent unit system.
- **Chapter 7 — Gravitation:** added the ISC radial integration for gravitational potential difference, with the sign checked against V(r)=−GM/r.
- **Chapter 9 — Mechanical Properties of Fluids:** completed terminal-speed coverage for a rising hollow sphere, parachutist and the asymptotic velocity–time graph.
- **Chapter 12 — Kinetic Theory:** added the pressure derivation P=⅓ρc², clarified that pV=nRT is an experimental gas law, and added the RMS-speed comparison of air and hydrogen.
- Updated the exam tags on the newly completed ISC scope points so the added material is discoverable under the correct board/exam filters.
- **Chapter 3 technical repair:** the vector deep-dive script previously appended the literal word “undefined” when its optional enrichment arrays were shorter than the loaded topic list. It now appends only defined non-empty enrichment text.

These are additions/repairs to existing topic modules; they do not increase the 415-module catalogue count. Chapter XI topic files remain split into separate files and are loaded through the Class XI manifest.

## 5. Syllabus-specific labels and exclusions

- Poiseuille's equation is included in the ISC Class XI scope with numericals; it is explicitly excluded from JEE Advanced 2026. Keep the exam tags separate.
- Projectile motion on an inclined plane is an enrichment topic, not an ISC core requirement.
- Lee's Disc method is not listed as an ISC Class XI requirement.
- Geostationary, polar and parking orbits must remain distinguishable.
- Use the official JEE Advanced 2026 syllabus until a later official syllabus is published.
- Class XI under CISCE is **ISC**, not ICSE (ICSE is the Class X examination). For the 2026–27 Class XI teaching year, compare the Class XI portion of the ISC Year 2028 syllabus, issued January 2026.

## 6. Visual requirements

- Each teaching section must have a distinct 2D key and 3D key.
- A unique key alone is insufficient: the actual diagram geometry must match the topic.
- Chapter 1 has a topic-aware visual fallback for sections that previously lacked a unique diagram/model.
- Chapters 4–14 use a topic-aware visual factory for concept families such as forces, collisions, rotation, gravitation, solids, fluids, thermal processes, gases, oscillations and waves.
- Chapters 2–3 retain their dedicated kinematics/vector/projectile visual systems.
- Practical diagrams and models are separate from theory-chapter diagrams.
- Current 3D objects are educational schematics, not all CAD-grade realistic models. Physical Android touch/rotation/zoom review remains a separate QA gate.

## 7. Language requirements

- English content must remain English; Hindi content must be written in Hindi.
- Formula symbols, SI units, accepted acronyms (SI, SHM, CBSE, ISC, JEE) and proper names may remain where scientifically necessary.
- Do not leave ordinary English phrases such as “Very important”, “Core concept”, “Question-solving steps”, “Common mistakes” or “along” in Hindi paragraphs.
- Diagrams and model HUD labels must use the selected language.
- The browser smoke test scans for common English phrase leaks in Hindi bodies and diagrams, Devanagari text in English bodies, undefined placeholders and empty headings. A load-time Hindi normalizer translates a small set of repeated legacy labels (for example “Very important” and “Common mistakes”); source modules with mixed-language sentences are corrected directly rather than relying on that normalizer.

## 8. Final QA gates

1. Parse every active JavaScript module.
2. Verify every loader path exists and every Physics topic file is loaded.
3. Check all 14 theory chapters and all 30 practical modules for bilingual title/body content.
4. Verify unique 2D and 3D keys, render every 2D SVG in both languages, and execute every 3D frame in both languages.
5. Check browser console errors, login/guest routes, protected Mock Test behaviour, chapter navigation and language switching.
6. Review topic-specific diagram geometry, formula correctness, HTML structure, and topic placement.
7. Deploy to GitHub Pages only after the validation workflow passes.
8. Complete a physical Android review for touch rotation, pinch zoom, layout and model positioning.

**Important limitation:** automated browser tests do not replace physical Android testing or a human subject-matter review of every rendered diagram. A passing test is evidence for the checks it runs, not a claim that every visual is perfect.
