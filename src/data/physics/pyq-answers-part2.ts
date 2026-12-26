import type { CroppedAnswerImage, PhysicsAnswer } from "./types";

const img = (file: string, caption: string, marksCovered: string): CroppedAnswerImage => ({
  src: `/assets/physics-answers/${file}.jpg`,
  caption,
  marksCovered,
});

const topper = (
  sourceRef: string,
  images: CroppedAnswerImage[],
  finalAnswer: string | undefined,
  steps: string[],
  extra?: Partial<PhysicsAnswer>
): PhysicsAnswer => ({
  sourceType: extra?.additionalPoints?.length ? "topper-plus-kseeb" : "topper",
  sourceRef,
  ...(finalAnswer ? { finalAnswer } : {}),
  croppedImages: images,
  steps,
  ...extra,
});

const jeevith = (
  sourceRef: string,
  images: CroppedAnswerImage[],
  finalAnswer: string | undefined,
  steps: string[],
  extra?: Partial<PhysicsAnswer>
): PhysicsAnswer => ({
  sourceType: extra?.additionalPoints?.length ? "jeevith-plus-kseeb" : "jeevith",
  sourceRef,
  ...(finalAnswer ? { finalAnswer } : {}),
  croppedImages: images,
  steps,
  ...extra,
});

const kseeb = (
  finalAnswer: string,
  steps: string[],
  answerDiagramKey?: string,
  secondary?: PhysicsAnswer
): PhysicsAnswer => ({
  sourceType: "kseeb-expert",
  sourceRef: "KSEEB Scheme of Evaluation (Expert Solution)",
  finalAnswer,
  steps,
  ...(answerDiagramKey ? { answerDiagramKey } : {}),
  ...(secondary ? { secondary } : {}),
});

const T26_MCQ = (ans: string, note: string) =>
  topper("2026_33_1.pdf — V1-2026 Topper Script (Part-A MCQ)", [img("t26_partA_mcq", "2026 Topper Script — Part-A MCQs (Q1–Q15)", "1 / 1 mark")], ans, [note]);

const T26_FIB = (ans: string, note: string) =>
  topper("2026_33_1.pdf — V1-2026 Topper Script (Part-A FIB)", [img("t26_fib_16_20", "2026 Topper Script — Fill in the Blanks (Q16–Q20)", "1 / 1 mark")], ans, [note]);

// Shared reusable Topper/Jeevith answers (Ch 8–14)
const TOPPER_TIR_2M = topper(
  "Mar 2025 Topper Booklet 1, p. 6 (2/2 Marks)",
  [img("topper_ch9_tir", "Evaluated 70/70 Topper Script — Conditions for TIR", "2 / 2 marks")],
  "Denser → rarer medium AND i > i_c",
  [
    "Light must travel from an optically denser medium to an optically rarer medium.",
    "The angle of incidence in the denser medium must be greater than the critical angle (i > i_c).",
  ]
);

const TOPPER_HUYGENS_SNELL = topper(
  "Mar 2025 Topper Booklet 2, pp. 27–28 (5/5 Marks)",
  [img("topper_ch10_huygens_snell", "Evaluated 70/70 Topper Script — Huygens principle & Snell's law", "5 / 5 marks")],
  "sin i / sin r = v₁/v₂ = n₂/n₁",
  [
    "Wavefront AB approaches interface separating medium 1 (v₁) and medium 2 (v₂).",
    "In time τ, wavelet from B reaches C (BC = v₁τ) while wavelet from A reaches E in medium 2 (AE = v₂τ).",
    "From triangles ABC and AEC: sin i = v₁τ/AC, sin r = v₂τ/AC.",
    "Dividing gives sin i / sin r = v₁/v₂ = n₂/n₁ (Snell's law).",
  ],
  {
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 10 (Huygens Refraction)",
      [
        img("jv_pyq_ch10_huygens_refr_p1", "Jeevith Guide — Huygens refraction diagram (p.1)", "3 / 5 marks"),
        img("jv_pyq_ch10_huygens_refr_p2", "Jeevith Guide — Snell's law proof completion (p.2)", "2 / 5 marks"),
      ],
      "n₁ sin i = n₂ sin r",
      ["Show common hypotenuse AC and clearly write v₁ = c/n₁, v₂ = c/n₂ to deduce n₁ sin i = n₂ sin r."]
    ),
  }
);

const TOPPER_BOHR_POSTULATES = topper(
  "Mar 2025 Topper Booklet 1, p. 10 (3/3 Marks)",
  [img("topper_ch12_bohr_postulates", "Evaluated 70/70 Topper Script — Bohr's postulates", "3 / 3 marks")],
  "Stationary orbits · L = nh/(2π) · hν = E_i − E_f",
  [
    "Electrons revolve in discrete stable stationary orbits without emitting radiant energy.",
    "Angular momentum is quantised: L = mvr = nh/(2π), n = 1, 2, 3, …",
    "Transition between stationary states emits/absorbs a photon of energy hν = E_i − E_f.",
  ],
  {
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 12 (Bohr Postulates)",
      [img("jv_pyq_ch12_bohr_postulates", "Jeevith Guide — Three postulates of Bohr's atomic model", "3 / 3 marks")],
      "Stationary orbits · Quantised L · Frequency condition",
      ["Include symbol meanings (n = principal quantum number, h = Planck's constant, E_i, E_f = energy levels)."]
    ),
  }
);

const TOPPER_NUCLEAR_FORCE = topper(
  "Mar 2025 Topper Booklet 1, p. 11 (3/3 Marks)",
  [img("topper_ch13_nuclear_force", "Evaluated 70/70 Topper Script — Properties of nuclear force", "3 / 3 marks")],
  "Strongest · Short-range · Charge-independent",
  [
    "Strongest attractive force in nature (much stronger than Coulomb repulsion).",
    "Very short-range (~1–3 fm); becomes strongly repulsive below ~0.8 fm.",
    "Charge-independent (F_pp ≈ F_pn ≈ F_nn), spin-dependent, and saturated.",
  ],
  {
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 13 (Nuclear Force)",
      [img("jv_pyq_ch13_nuclear_force", "Jeevith Guide — Characteristics of nuclear force", "3 / 3 marks")],
      "3 key properties of nuclear force",
      ["Note non-central character and saturation explaining constant binding energy per nucleon for medium nuclei."]
    ),
  }
);

const TOPPER_FWR = topper(
  "Mar 2025 Topper Booklet 1, pp. 15–17 (5/5 Marks)",
  [
    img("topper_ch14_fwr_circuit", "Evaluated 70/70 Topper Script — Full-wave rectifier circuit", "2 / 5 marks"),
    img("topper_ch14_fwr_waveforms", "Evaluated 70/70 Topper Script — Full-wave rectifier waveforms & working", "3 / 5 marks"),
  ],
  "Centre-tap 2-diode full-wave rectifier",
  [
    "Rectifier converts AC into pulsating DC using unidirectional conduction of p-n junction diodes.",
    "Positive half-cycle: A (+), B (−) → D₁ forward biased (conducts), D₂ reverse biased.",
    "Negative half-cycle: B (+), A (−) → D₂ forward biased (conducts), D₁ reverse biased.",
    "Load current flows in the same direction across R_L during both half-cycles, producing full-wave pulsating DC.",
  ],
  {
    answerDiagramKey: "ch14-fwr",
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 14 (Full-Wave Rectifier)",
      [img("jv_pyq_ch14_fwr", "Jeevith Guide — Full-wave rectifier circuit & waveforms", "5 / 5 marks")],
      "2-diode centre-tap full-wave rectifier",
      ["Highlight ripple frequency f_out = 2 f_in and centre-tap transformer requirement."]
    ),
  }
);

const TOPPER_HWR = topper(
  "2026_33_1.pdf — V1-2026 Topper Script (Q41)",
  [
    img("t26_q41_hwr_p1", "2026 Topper Script — Half-wave rectifier circuit & working (p.1)", "3 / 5 marks"),
    img("t26_q41_hwr_p2", "2026 Topper Script — Half-wave rectifier waveforms (p.2)", "2 / 5 marks"),
  ],
  "Single-diode half-wave rectifier",
  [
    "A half-wave rectifier converts only one half-cycle of input AC into pulsating DC using a single diode.",
    "Positive half-cycle: diode is forward biased and conducts current through load resistor R_L.",
    "Negative half-cycle: diode is reverse biased and blocks current (output = 0).",
  ],
  {
    answerDiagramKey: "ch14-hwr",
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 14, p. 417 (Q58–Q59)",
      [img("jv_ch14_hwr_5m", "Jeevith Guide — Half-wave rectifier schematic & waveforms", "5 / 5 marks")],
      "Single-diode HWR (f_out = f_in)",
      ["Show transformer primary/secondary, diode D, load R_L, and aligned sinusoidal input vs half-wave output."]
    ),
  }
);

export const PYQ_ANSWERS_PART_2: Record<string, PhysicsAnswer> = {
  // ============================ CHAPTER 8 ============================
  "V1-2026-Q8": T26_MCQ("c) Changing electric field", "Maxwell's displacement current i_d = ε₀ dφ_E/dt is produced by a time-varying electric field."),
  "26E204-Q8": kseeb("a) Microwaves", ["Microwaves are suitable for aircraft navigation radar systems."]),
  "H2-2025-Q8": kseeb("d) JC Maxwell", ["James Clerk Maxwell predicted EM waves theoretically using his four equations."]),
  "LX-2025-Q9": kseeb("a) X-rays, ultraviolet rays, microwaves", ["Wavelength increases in the order: X-rays < UV rays < Microwaves."]),
  "X1-2025-Q9": kseeb("a) ∮ B⃗·dl⃗ = μ₀i + μ₀ε₀ dφ_E/dt", ["Generalised Ampere-Maxwell law adds displacement current μ₀ε₀ dφ_E/dt."]),
  "A1-2024-Q9": kseeb("a) μ₀i_c + μ₀ε₀ dφ_E/dt", ["Ampere-Maxwell law: ∮ B⃗·dl⃗ = μ₀(i_c + i_d) = μ₀i_c + μ₀ε₀ dφ_E/dt."]),
  "A2-2024-Q9": kseeb("(d) Gamma rays", ["Gamma rays have the shortest wavelength and hence highest frequency in the EM spectrum."]),
  "A3-2024-Q4": kseeb("c) ε₀μ₀ = 1/C²", ["Speed of light in vacuum c = 1/√(μ₀ε₀) ⇒ ε₀μ₀ = 1/c²."]),
  "A3-2024-Q9": kseeb("c) Maxwell", ["James Clerk Maxwell introduced displacement current to make Ampere's law consistent."]),

  "V1-2026-Q26": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q26)",
    [img("t26_q26_em_uses", "2026 Topper Script — Radar & LASIK EM waves", "2 / 2 marks")],
    "(i) Microwaves · (ii) Ultraviolet rays",
    ["(i) Aircraft radar systems: Microwaves.", "(ii) LASIK eye surgery: Ultraviolet (UV) rays."]
  ),
  "26E204-Q26": jeevith(
    "Jeevith II PU Physics · Ch 8, pp. 249–250",
    [img("jv_ch8_disp_current", "Jeevith Guide — Displacement current & Ampere-Maxwell law", "2 / 2 marks")],
    "∮ B⃗·dl⃗ = μ₀i_c + μ₀ε₀ dφ_E/dt",
    ["Displacement current arises due to a time-varying electric flux: i_d = ε₀ dφ_E/dt."]
  ),
  "H2-2025-Q27": jeevith(
    "Jeevith II PU Physics · Ch 8, p. 255",
    [img("jv_ch8_ir_uv", "Jeevith Guide — Uses of infrared & UV waves", "2 / 2 marks")],
    "Remote controls, physiotherapy, night vision",
    ["Any two uses of infrared radiations: TV remote controls, thermal imaging, physiotherapy/heat therapy, greenhouse warming."]
  ),
  "LX-2025-Q25": jeevith(
    "Jeevith II PU Physics · Ch 8, p. 255",
    [img("jv_ch8_ir_uv", "Jeevith Guide — Uses of infrared waves", "2 / 2 marks")],
    "Remote switches, physiotherapy, solar heaters",
    ["Any two: TV remotes, solar water heaters, night-vision goggles, dehydrating fruits."]
  ),
  "X1-2025-Q25": topper(
    "Mar 2025 Topper Booklet 1, p. 6 (2/2 Marks)",
    [img("topper_ch8_microwaves", "Evaluated 70/70 Topper Script — Uses of microwaves", "2 / 2 marks")],
    "Radar navigation, microwave ovens",
    ["Used in radar systems for aircraft navigation and in microwave ovens for cooking/heating."]
  ),
  "A1-2024-Q27": jeevith(
    "Jeevith II PU Physics · Ch 8, p. 255",
    [img("jv_ch8_ir_uv", "Jeevith Guide — Applications of UV rays", "2 / 2 marks")],
    "LASIK eye surgery, water purification",
    ["Any two: killing germs in water purifiers, LASIK eye surgery, detecting forged currency/fingerprints."]
  ),
  "A2-2024-Q27": jeevith(
    "Jeevith II PU Physics · Ch 8, p. 255",
    [img("jv_ch8_ir_uv", "Jeevith Guide — Applications of UV rays", "2 / 2 marks")],
    "Water purifiers, LASIK, sterilisation",
    ["Any two applications of UV rays (e.g., germicidal lamps, LASIK, sterilising surgical instruments)."]
  ),
  "A3-2024-Q27": topper(
    "Mar 2025 Topper Booklet 1, p. 6 (2/2 Marks)",
    [img("topper_ch8_microwaves", "Evaluated 70/70 Topper Script — Applications of microwaves", "2 / 2 marks")],
    "Radar systems, microwave ovens, speed guns",
    ["Used in radar navigation systems, speed guns, and microwave ovens."]
  ),

  // ============================ CHAPTER 9 ============================
  "V1-2026-Q9": T26_MCQ("b) light should be travelling from denser medium to rarer medium", "TIR occurs only from denser to rarer medium when angle of incidence i > i_c."),
  "V1-2026-Q10": T26_MCQ("d) All (i), (ii) and (iii)", "From sin[(A+D_m)/2] = (n₂/n₁) sin(A/2), D_m depends on prism n₂, surrounding n₁, and prism angle A."),
  "26E204-Q9": kseeb("b) 38°", ["The lowest point of the deviation vs incidence curve lies at δ_min = 38° (occurring at i = 45°)."], "26e204-q9-prism-graph"),
  "26E204-Q10": kseeb("a) Larger focal length and larger aperture", ["Refracting telescope objective has large f₀ (high magnification f₀/fₑ) and large aperture (more light gathered & higher resolution)."]),
  "H2-2025-Q9": kseeb("c) f = R/2", ["For paraxial rays on a spherical mirror, focal length equals half the radius of curvature."]),
  "LX-2025-Q10": kseeb("b) angle of incidence is greater than critical angle", ["TIR requires denser → rarer propagation and i > i_c."]),
  "X1-2025-Q10": kseeb("d) virtual, inverted and magnified", ["Compound microscope forms a final virtual, inverted, magnified image relative to the original object."]),
  "A1-2024-Q10": kseeb("c) Both I and II are true", ["Mirror objectives suffer no chromatic aberration and are supported from behind (lighter/easier for large apertures)."]),
  "A2-2024-Q10": kseeb("(a) absolute refractive index of the medium", ["n = c / v defines the absolute refractive index."]),
  "A3-2024-Q10": kseeb("a) Using objective of larger diameter", ["Resolving power ∝ D / (1.22 λ), so larger objective aperture D improves resolution."]),

  "H2-2025-Q20": kseeb("refraction", ["Apparent rise of a tank bottom is caused by refraction of light from water to air."]),

  "LX-2025-Q26": kseeb("P = 1/f (SI unit: dioptre, D)", ["Power of a lens is the reciprocal of focal length in metres (P = 1/f). SI unit: dioptre (D = m⁻¹)."]),
  "A1-2024-Q28": kseeb("P = 1/f (SI unit: dioptre, D)", ["Power is the degree of convergence or divergence: P = 1/f (in metres). SI unit: dioptre (D)."]),
  "LX-2025-Q27": jeevith(
    "Jeevith II PU Physics · Ch 9, pp. 292–293",
    [img("jv_ch9_reflect_tele", "Jeevith Guide — Advantages of reflecting telescope", "2 / 2 marks")],
    "No chromatic aberration · Lighter & easier support",
    ["(1) Free from chromatic aberration. (2) Parabolic mirror removes spherical aberration and can be supported over its entire back surface."]
  ),
  "X1-2025-Q26": jeevith(
    "Jeevith II PU Physics · Ch 9, pp. 268–269",
    [img("jv_ch9_f_r2", "Jeevith Guide — f = R/2 relation", "2 / 2 marks")],
    "f = R/2;  convex mirror f is positive (+)",
    ["Focal length f = R/2. By Cartesian sign convention, focal length of a convex mirror is positive."]
  ),
  "X1-2025-Q27": TOPPER_TIR_2M,
  "A2-2024-Q28": kseeb("n = 1 / sin i_c", ["Critical angle i_c is the angle of incidence in the denser medium for which the angle of refraction in the rarer medium is 90°. Relation: n = 1 / sin i_c."]),
  "A3-2024-Q28": kseeb("1/f = 1/f₁ + 1/f₂;   P = P₁ + P₂", ["For two thin lenses in contact: effective focal length 1/f = 1/f₁ + 1/f₂; effective power P = P₁ + P₂."]),

  "V1-2026-Q34": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q34)",
    [img("t26_q34_telescope", "2026 Topper Script — Telescope magnification numerical", "3 / 3 marks")],
    "M = 24",
    [
      "Given: f_o = 144 cm, tube length L = f_o + f_e = 150 cm ⇒ f_e = 150 − 144 = 6 cm.",
      "Magnifying power in normal adjustment: M = f_o / f_e = 144 / 6 = 24.",
    ],
    {
      secondary: kseeb("M = 24 (f_e = L − f_o = 6 cm)", [
        "Note: For inverted image convention m = −f_o/f_e = −24; magnitude M = 24.",
      ]),
    }
  ),
  "26E204-Q34": jeevith(
    "Jeevith II PU Physics · Ch 9, p. 267 (Q9)",
    [img("jv_ch9_sign_conv", "Jeevith Guide — Cartesian sign convention", "3 / 3 marks")],
    "Pole origin · + along incident light · + upward",
    ["All distances measured from pole P; along incident light (+ve), opposite (−ve); heights above principal axis (+ve), below (−ve)."]
  ),
  "A1-2024-Q36": jeevith(
    "Jeevith II PU Physics · Ch 9, p. 267 (Q9)",
    [img("jv_ch9_sign_conv", "Jeevith Guide — Cartesian sign convention", "3 / 3 marks")],
    "Pole origin · along light + · upward +",
    ["Write all three standard New Cartesian Sign Convention rules clearly with optional mirror sketch."]
  ),
  "H2-2025-Q34": TOPPER_TIR_2M,
  "A2-2024-Q36": jeevith(
    "Jeevith II PU Physics · Ch 9, pp. 286–287",
    [img("jv_ch9_prism_5m", "Jeevith Guide — Refraction through a prism", "3 / 3 marks")],
    "δ = (n − 1)A  (thin prism)",
    ["Draw ray entering face AB at i, refracting at r₁, r₂, emerging at e with total deviation δ. Thin prism formula: δ = (n − 1)A."],
    { answerDiagramKey: "ch9-prism" }
  ),
  "A3-2024-Q36": TOPPER_TIR_2M,

  "V1-2026-Q40": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q40)",
    [
      img("t26_q40_mirror_p1", "2026 Topper Script — Concave mirror equation (p.1)", "3 / 5 marks"),
      img("t26_q40_mirror_p2", "2026 Topper Script — Concave mirror equation (p.2)", "2 / 5 marks"),
    ],
    "1/v + 1/u = 1/f",
    [
      "Consider object AB beyond C forming real inverted image A'B' between C and F.",
      "From similar triangles A'B'F ~ MPF: B'A'/PM = B'F/FP ⇒ B'A'/BA = (v − f)/f.",
      "From similar triangles A'B'P ~ ABP: B'A'/BA = v/u.",
      "Equating and applying Cartesian signs (u, v, f all −ve): (−v + f)/(−f) = (−v)/(−u) ⇒ 1/v + 1/u = 1/f.",
    ],
    {
      answerDiagramKey: "ch9-concave-mirror",
      secondary: jeevith(
        "Jeevith II PU Physics · Ch 9 (Concave Mirror Formula)",
        [
          img("jv_pyq_ch9_mirror_eq_5m_p1", "Jeevith Guide — Mirror equation ray diagram (p.1)", "3 / 5 marks"),
          img("jv_pyq_ch9_mirror_eq_5m_p2", "Jeevith Guide — Mirror equation derivation (p.2)", "2 / 5 marks"),
        ],
        "1/v + 1/u = 1/f",
        ["Alternative similar-triangle pair using centre C: (u − R)/(R − v) = u/v with R = 2f also yields 1/v + 1/u = 1/f."]
      ),
    }
  ),

  "26E204-Q45": kseeb("f = 20.95 cm (≈ 21 cm);  P = +4.77 D", [
    "Given: R₁ = +20 cm = +0.20 m, R₂ = −22 cm = −0.22 m, n = 1.5.",
    "Lens maker's formula: 1/f = (n − 1)(1/R₁ − 1/R₂) = (0.5)(1/0.20 + 1/0.22) = 0.5 × 9.5455 = 4.773 m⁻¹.",
    "Focal length: f = 1/4.773 = 0.2095 m = 20.95 cm.",
    "Power: P = 1/f = +4.77 D.",
  ]),
  "H2-2025-Q44": kseeb("v = +42 cm;  m = −2 (h_i = −6 cm);  image height decreases as object moves farther", [
    "Given: h_o = 3.0 cm, u = −21 cm, f = +14 cm.",
    "1/v = 1/f + 1/u = 1/14 − 1/21 = (3 − 2)/42 = 1/42 ⇒ v = +42 cm (real, inverted).",
    "Magnification: m = v/u = 42/(−21) = −2 (image height h_i = −6.0 cm).",
    "As the object moves further away from the lens, image moves closer to focus F and its height decreases.",
  ]),
  "LX-2025-Q45": kseeb("n = 1.532;  D_m(water) = 10.3°", [
    "Given: A = 60°, D_m = 40°, n_w = 1.33.",
    "n = sin[(60° + 40°)/2] / sin(30°) = sin 50° / 0.5 = 0.7660 / 0.5 = 1.532.",
    "In water: n_rel = 1.532 / 1.33 = 1.152 = sin[(60° + D_m')/2] / 0.5.",
    "sin[(60° + D_m')/2] = 0.576 ⇒ (60° + D_m')/2 = 35.17° ⇒ D_m' = 10.34°.",
  ], "ch9-prism-dev-graph"),
  "X1-2025-Q45": kseeb("v = +30 cm;  h_i = −2 mm (inverted)", [
    "Given: P = +10 D ⇒ f = 1/10 m = +10 cm; h_o = 1 mm; u = −15 cm.",
    "1/v = 1/f + 1/u = 1/10 − 1/15 = (3 − 2)/30 = 1/30 ⇒ v = +30 cm (real image on opposite side).",
    "h_i = h_o (v/u) = 1 × (30 / −15) = −2 mm (inverted, magnified 2×).",
  ]),
  "A1-2024-Q48": kseeb("r = 0.912 m (91.2 cm)", [
    "Given: h = 80 cm = 0.80 m, n = 1.33.",
    "Light emerges within a circular cone of half-angle i_c where sin i_c = 1/n ⇒ tan i_c = 1 / √(n² − 1).",
    "Radius r = h tan i_c = 0.80 / √(1.33² − 1) = 0.80 / √0.7689 = 0.80 / 0.8769 = 0.912 m.",
  ], "ch9-tir-cone"),
  "A2-2024-Q48": kseeb("R = 26 cm;  f_water = 91 cm", [
    "Given: n_g = 1.52, f = 25 cm, R₁ = +R, R₂ = −R, n_w = 1.33.",
    "1/25 = (1.52 − 1)(2/R) = 1.04/R ⇒ R = 25 × 1.04 = 26 cm.",
    "In water: 1/f_w = (1.52/1.33 − 1)(2/26) = (0.19/1.33)(1/13) = (1/7)(1/13) = 1/91 ⇒ f_w = 91 cm.",
  ]),
  "A3-2024-Q48": kseeb("D_m = 40.0°", [
    "Given: A = 60°, n = 1.532.",
    "n = sin[(A + D_m)/2] / sin(A/2) ⇒ sin[(60° + D_m)/2] = 1.532 × sin 30° = 0.7660.",
    "(60° + D_m)/2 = sin⁻¹(0.7660) = 50.0° ⇒ 60° + D_m = 100.0° ⇒ D_m = 40.0°.",
  ], "ch9-prism-dev-graph"),

  // ============================ CHAPTER 10 ============================
  "V1-2026-Q11": T26_MCQ("c) same as that of the wave", "Secondary wavelets spread out in all directions at the same speed as the wave in that medium."),
  "26E204-Q11": kseeb("d) Same wavelength and constant phase difference", ["Coherent sources emit waves of identical frequency/wavelength with a constant phase difference."]),
  "H2-2025-Q10": kseeb("d) Both Statement I and Statement II are correct", ["In an isotropic medium speed is identical in all directions, so a point source emits spherical wavefronts."]),
  "H2-2025-Q11": kseeb("b) Polarization", ["Only transverse waves can be polarised."]),
  "LX-2025-Q11": kseeb("c) 2π", ["Constructive interference requires Δφ = 2nπ (even multiple of π): 2π."]),
  "X1-2025-Q11": kseeb("a) Light waves of same wavelength coming from two independent sources can be coherent and can produce interference", ["Two independent light sources cannot maintain a constant phase difference, so they are incoherent."]),
  "A1-2024-Q11": kseeb("c) same as that of the wave", ["By Huygens' principle, secondary wavelets travel with the same speed as the primary wave."]),
  "A2-2024-Q11": kseeb("(c) Both the statements are correct and statement II is correct confirmation of Statement I", ["Polarisation confirms that light waves are transverse."]),
  "A3-2024-Q11": kseeb("b) Control the intensity of light", ["Polaroids absorb one plane-polarised component of light, so rotating a polaroid controls the transmitted intensity (Malus's law: I = I₀ cos²θ)."]),

  "V1-2026-Q19": T26_FIB("diffraction", "Bending of light around edges into geometrical shadow is diffraction."),
  "26E204-Q19": kseeb("Diffraction", ["Diffraction is bending of light around sharp edges into shadow."]),
  "LX-2025-Q19": kseeb("half of", ["A single polaroid transmits half the intensity of unpolarised light: I = I₀/2."]),
  "X1-2025-Q19": kseeb("transverse", ["Polarisation proves light is a transverse wave."]),
  "A1-2024-Q18": kseeb("diffraction", ["Diffraction fringes have rapidly decreasing unequal intensities."]),
  "A2-2024-Q18": kseeb("diffraction", ["Diffraction produces alternate bright/dark regions inside geometrical shadow."]),
  "A3-2024-Q18": kseeb("Diffraction", ["Diffraction."]),

  "26E204-Q40": jeevith(
    "Jeevith II PU Physics · Ch 10, pp. 323 & 334",
    [
      img("jv_ch10_huygens_refl", "Jeevith Guide — Law of reflection via Huygens principle", "3 / 5 marks"),
      img("jv_ch10_polaroids_uses", "Jeevith Guide — Uses of polaroids", "2 / 5 marks"),
    ],
    "∠i = ∠r  +  2 uses of polaroids",
    ["(i) Congruent right triangles AEC ≅ ABC (common AC, AE = BC = vτ) give ∠i = ∠r. (ii) Uses: glare-reducing sunglasses, windshields, 3D cinema glasses, controlling intensity in LCDs."],
    { answerDiagramKey: "ch10-huygens-reflection" }
  ),
  "H2-2025-Q40": TOPPER_HUYGENS_SNELL,
  "X1-2025-Q40": TOPPER_HUYGENS_SNELL,
  "LX-2025-Q40": jeevith(
    "Jeevith II PU Physics · Ch 10, p. 323",
    [img("jv_ch10_huygens_refl", "Jeevith Guide — Huygens reflection proof", "5 / 5 marks")],
    "∠i = ∠r",
    ["(a) Every point on a primary wavefront acts as a source of secondary spherical wavelets travelling at wave speed v. New wavefront is their common forward tangent envelope.", "(b) Show congruent triangles EAC and BAC ⇒ ∠i = ∠r."],
    { answerDiagramKey: "ch10-huygens-reflection" }
  ),
  "A1-2024-Q42": jeevith(
    "Jeevith II PU Physics · Ch 10, pp. 324–325 & 334",
    [
      img("jv_ch10_interference_5m", "Jeevith Guide — Interference conditions", "3 / 5 marks"),
      img("jv_ch10_polaroids_uses", "Jeevith Guide — Uses of polaroids", "2 / 5 marks"),
    ],
    "Δx = nλ (bright) · (n+½)λ (dark)",
    ["(a) Redistribution of light energy due to superposition of two coherent light waves.", "(b) Constructive: Δx = nλ; Destructive: Δx = (n + ½)λ.", "(c) Sunglasses, camera filters, 3D glasses, window panes."]
  ),
  "A2-2024-Q42": jeevith(
    "Jeevith II PU Physics · Ch 10, pp. 324–325 & 334",
    [
      img("jv_ch10_interference_5m", "Jeevith Guide — Interference path difference conditions", "3 / 5 marks"),
      img("jv_ch10_polaroids_uses", "Jeevith Guide — Uses of polaroids", "2 / 5 marks"),
    ],
    "Δx = nλ (max) · (2n+1)λ/2 (min)",
    ["(a) Coherent sources emit waves of same wavelength with constant phase difference.", "(b) Constructive: nλ; Destructive: (n + ½)λ.", "(c) Sunglasses, car headlights/windshields, 3D films."]
  ),
  "A3-2024-Q42": jeevith(
    "Jeevith II PU Physics · Ch 10, p. 323 (Q24 & Q25)",
    [
      img("jv_ch10_huygens_refl", "Jeevith Guide — Reflection via Huygens principle", "3 / 5 marks"),
      img("jv_ch10_thin_prism", "Jeevith Guide — Plane wave through thin prism", "2 / 5 marks"),
    ],
    "∠i = ∠r  +  tilted plane wavefront",
    ["(a) Prove ∠i = ∠r via congruent triangles. (b) Lower part traverses greater thickness of glass (slower), tilting the emerging plane wavefront toward the base."]
  ),

  "V1-2026-Q45": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q45)",
    [
      img("t26_q45_ydse_part1", "2026 Topper Script — Dual-wavelength YDSE (p.1)", "3 / 5 marks"),
      img("t26_q45_ydse_part2", "2026 Topper Script — YDSE 3rd dark fringe (p.2)", "2 / 5 marks"),
    ],
    "(i) y = 3.6 mm · (ii) y_dark3 = 1.5 mm",
    [
      "Given: λ₁ = 500 nm, λ₂ = 600 nm, d = 1 mm = 10⁻³ m, D = 1.2 m.",
      "(i) Coincidence: n₁λ₁ = n₂λ₂ ⇒ n₁/n₂ = 600/500 = 6/5 ⇒ least n₁ = 6 (n₂ = 5).",
      "y = n₁λ₁D/d = (6 × 500×10⁻⁹ × 1.2) / 10⁻³ = 3.6 × 10⁻³ m = 3.6 mm.",
      "(ii) 3rd dark fringe (n = 2 for 0-indexed (n+½), i.e., 2.5): y = 2.5 λ₁D/d = 2.5 × 0.6 mm = 1.5 mm.",
    ],
    {
      secondary: kseeb("β₁ = 0.60 mm, β₂ = 0.72 mm ⇒ LCM = 3.6 mm; y_d3 = 1.5 mm", [
        "Fringe widths: β₁ = λ₁D/d = 0.60 mm; β₂ = λ₂D/d = 0.72 mm.",
        "LCM(0.60, 0.72) = 3.60 mm (6β₁ = 5β₂). Third dark fringe is at 2.5β₁ = 1.50 mm.",
      ]),
    }
  ),

  // ============================ CHAPTER 11 ============================
  "V1-2026-Q12": T26_MCQ("b) electron", "Since λ = h/(mv), at equal velocity the lightest particle (electron) has the longest de Broglie wavelength."),
  "26E204-Q12": kseeb("d) Alpha particle", ["At equal speed, λ = h/(mv) is shortest for the heaviest particle (α-particle)."]),
  "H2-2025-Q12": kseeb("d) Thermionic emission", ["Emission of electrons by heating a metal surface is thermionic emission."]),
  "LX-2025-Q12": kseeb("a) h/e", ["From V₀ = (h/e)ν − (φ₀/e), slope of V₀ vs ν graph is h/e."]),
  "X1-2025-Q12": kseeb("b) keeps decreasing", ["Velocity v increases during free fall, so λ = h/(mv) keeps decreasing."]),
  "A1-2024-Q12": kseeb("d) their wavelength is negligibly small", ["Due to large mass m and tiny h, λ = h/(mv) is negligibly small for macroscopic bodies."]),
  "A2-2024-Q12": kseeb("(d) electron", ["Smallest mass ⇒ longest de Broglie wavelength at equal speed."]),
  "A3-2024-Q12": kseeb("c) Only statements I and II are correct", ["Photons are electrically neutral and undeflected by E⃗ and B⃗. Statement III treats them strictly as classical waves and IV violates energy/momentum conservation."]),

  "V1-2026-Q20": T26_FIB("photons", "Energy packets (quanta) of electromagnetic radiation are called photons."),
  "26E204-Q20": kseeb("Photon", ["Each packet of light energy is a photon (E = hν)."]),
  "LX-2025-Q20": kseeb("photon", ["Radiation interacts with matter as energy packets called photons."]),
  "X1-2025-Q20": kseeb("instantaneous", ["Photoelectric emission is instantaneous (time lag < 10⁻⁹ s)."]),

  "V1-2026-Q35": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q35)",
    [img("t26_q35_pe_obs", "2026 Topper Script — Photoelectric experimental observations", "3 / 3 marks")],
    "3 observations of photoelectric effect",
    [
      "Instantaneous process (no measurable time lag above threshold frequency).",
      "Above ν₀, photoelectric current is directly proportional to intensity of incident light.",
      "Maximum KE (and stopping potential V₀) increases linearly with frequency and is independent of intensity.",
    ],
    {
      answerDiagramKey: "ch11-photoelectric-graphs",
      secondary: jeevith(
        "Jeevith II PU Physics · Ch 11, p. 351 (Q42)",
        [img("jv_ch11_pe_results", "Jeevith Guide — Experimental observations of photoelectric effect", "3 / 3 marks")],
        "Threshold ν₀, intensity law, frequency law",
        ["Include the existence of threshold frequency ν₀ below which no emission occurs regardless of intensity."]
      ),
    }
  ),
  "26E204-Q35": kseeb("K_max = 5.54 × 10⁻²⁰ J  (0.346 eV)", [
    "Given: φ₀ = 2.14 eV = 2.14 × 1.6×10⁻¹⁹ = 3.424 × 10⁻¹⁹ J; ν = 6 × 10¹⁴ Hz; h = 6.63 × 10⁻³⁴ J s.",
    "Photon energy: E = hν = 6.63×10⁻³⁴ × 6×10¹⁴ = 3.978 × 10⁻¹⁹ J (= 2.486 eV).",
    "Einstein's equation: K_max = hν − φ₀ = (3.978 − 3.424)×10⁻¹⁹ = 5.54 × 10⁻²⁰ J = 0.346 eV.",
  ]),
  "LX-2025-Q34": jeevith(
    "Jeevith II PU Physics · Ch 11, p. 351 (Q42)",
    [img("jv_ch11_pe_results", "Jeevith Guide — Photoelectric effect observations", "3 / 3 marks")],
    "3 experimental laws",
    ["(1) Instantaneous emission; (2) photocurrent ∝ intensity; (3) K_max depends linearly on ν (> ν₀), independent of intensity."]
  ),
  "X1-2025-Q34": kseeb("ν₀ = 4.83 × 10¹⁴ Hz", [
    "Given: E = 3 eV, K_max = 1 eV, h = 6.63 × 10⁻³⁴ J s, e = 1.6 × 10⁻¹⁹ C.",
    "Work function: φ₀ = E − K_max = 3 − 1 = 2 eV = 2 × 1.6×10⁻¹⁹ = 3.2 × 10⁻¹⁹ J.",
    "Threshold frequency: ν₀ = φ₀ / h = (3.2 × 10⁻¹⁹) / (6.63 × 10⁻³⁴) = 4.827 × 10¹⁴ Hz.",
  ]),

  "A1-2024-Q43": jeevith(
    "Jeevith II PU Physics · Ch 11, pp. 353–354 (Q58)",
    [img("jv_ch11_einstein_eq", "Jeevith Guide — Einstein's photoelectric equation", "5 / 5 marks")],
    "K_max = hν − φ₀ = h(ν − ν₀)",
    [
      "Einstein's equation: hν = φ₀ + K_max = hν₀ + ½mv_max².",
      "Explains: (1) threshold frequency ν₀ (if ν < ν₀, K_max < 0, no emission); (2) linear rise of K_max with ν; (3) independence of K_max on intensity; (4) instantaneous elastic 1-to-1 photon-electron transfer.",
    ],
    { answerDiagramKey: "ch11-photoelectric-graphs" }
  ),
  "A2-2024-Q43": jeevith(
    "Jeevith II PU Physics · Ch 11, pp. 351 & 353–354",
    [
      img("jv_ch11_pe_results", "Jeevith Guide — Photoelectric observations", "2 / 5 marks"),
      img("jv_ch11_einstein_eq", "Jeevith Guide — Einstein's photoelectric equation", "3 / 5 marks"),
    ],
    "K_max = hν − φ₀",
    ["(a) Emission of electrons from a metal surface when light of suitable frequency falls on it. (b) Any two experimental observations. (c) K_max = hν − φ₀ with terms defined."]
  ),
  "A3-2024-Q43": jeevith(
    "Jeevith II PU Physics · Ch 11, pp. 351 & 350",
    [
      img("jv_ch11_pe_results", "Jeevith Guide — Experimental observations of photoelectric effect", "4 / 5 marks"),
      img("jv_ch11_pe_graphs", "Jeevith Guide — Photoelectric graphs", "1 / 5 marks"),
    ],
    "Definition + 4 experimental observations",
    ["Define photoelectric effect (1M) + state threshold frequency, intensity dependence, stopping potential vs frequency, and instantaneous nature (4M)."],
    { answerDiagramKey: "ch11-photoelectric-graphs" }
  ),

  "H2-2025-Q45": kseeb("(a) E = 4.31 × 10⁻¹⁹ J (2.69 eV);  (b) V₀ = 0.493 V", [
    "Given: φ₀ = 2.20 eV, ν = 6.50 × 10¹⁴ Hz, h = 6.63 × 10⁻³⁴ J s, e = 1.6 × 10⁻¹⁹ C.",
    "(a) Photon energy: E = hν = 6.63×10⁻³⁴ × 6.50×10¹⁴ = 4.3095 × 10⁻¹⁹ J = 2.693 eV.",
    "(b) K_max = E − φ₀ = 2.693 − 2.20 = 0.493 eV ⇒ stopping potential V₀ = 0.493 V.",
  ]),

  // ============================ CHAPTER 12 ============================
  "V1-2026-Q13": T26_MCQ("b) K > 0, U < 0, E < 0", "For a bound electron in hydrogen, K = +|E| > 0, U = −2|E| < 0, and total energy E = K + U = −|E| < 0."),
  "26E204-Q13": kseeb("c) Ionization energy", ["Minimum energy required to free a ground-state electron (13.6 eV for hydrogen) is ionization energy."]),
  "H2-2025-Q13": kseeb("a) Hydrogen atom", ["Bohr's model applies accurately only to hydrogen and hydrogen-like single-electron ions."]),
  "LX-2025-Q13": kseeb("d) Bohr's second postulate of quantization of angular momentum", ["Standing matter-wave condition 2πr = nλ with λ = h/(mv) yields mvr = nh/(2π)."]),
  "X1-2025-Q13": kseeb("c) θ = 180°", ["Zero impact parameter (b = 0) means a head-on collision, scattering the α-particle back by θ = 180°."]),
  "A1-2024-Q13": kseeb("b) entire kinetic energy is converted into potential energy", ["At closest approach r₀, the α-particle stops momentarily so all initial KE becomes electrostatic PE."]),
  "A2-2024-Q13": kseeb("(a) J.J. Thomson", ["Plum-pudding model was proposed by J. J. Thomson."]),
  "A3-2024-Q13": kseeb("b) Nucleus", ["Geiger-Marsden α-scattering led Rutherford to discover the dense positively charged nucleus."]),

  "V1-2026-Q27": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q27)",
    [img("t26_q27_impact_param", "2026 Topper Script — Impact parameter definition", "2 / 2 marks")],
    "θ = 180° for b = 0",
    ["Impact parameter b is the perpendicular distance of the initial velocity vector of the α-particle from the centre of the nucleus. For b = 0 (head-on), scattering angle θ = 180°."]
  ),
  "26E204-Q27": jeevith(
    "Jeevith II PU Physics · Ch 12, p. 376 (Q63)",
    [img("jv_ch12_bohr_limits", "Jeevith Guide — Limitations of Bohr's model", "2 / 2 marks")],
    "Any two limitations of Bohr's model",
    ["(1) Fails for multi-electron atoms (applies only to H-like ions). (2) Cannot explain fine structure / doublet splitting or Zeeman/Stark effects or relative spectral line intensities."]
  ),

  "H2-2025-Q35": jeevith(
    "Jeevith II PU Physics · Ch 12, p. 375 (Q50–Q55)",
    [img("jv_ch12_bohr_energy", "Jeevith Guide — Total energy of electron in hydrogen orbit", "3 / 3 marks")],
    "E = −e² / (8πε₀r)",
    ["Centripetal = Coulomb: mv²/r = e²/(4πε₀r²) ⇒ K = ½mv² = e²/(8πε₀r). Potential energy U = −e²/(4πε₀r). Total E = K + U = −e²/(8πε₀r)."],
    { answerDiagramKey: "ch12-bohr-orbits" }
  ),
  "A2-2024-Q37": jeevith(
    "Jeevith II PU Physics · Ch 12, p. 375",
    [img("jv_ch12_bohr_energy", "Jeevith Guide — Total energy E = −e²/(8πε₀r)", "3 / 3 marks")],
    "E = −e² / (8πε₀r)",
    ["Equate mv²/r to e²/(4πε₀r²), sum K + U to obtain E = −e²/(8πε₀r)."]
  ),
  "LX-2025-Q35": TOPPER_BOHR_POSTULATES,
  "X1-2025-Q35": TOPPER_BOHR_POSTULATES,
  "A1-2024-Q37": TOPPER_BOHR_POSTULATES,
  "A3-2024-Q37": jeevith(
    "Jeevith II PU Physics · Ch 12, p. 376 (Q63)",
    [img("jv_ch12_bohr_limits", "Jeevith Guide — Three limitations of Bohr's model", "3 / 3 marks")],
    "Multi-electron spectra · line intensities · fine structure",
    ["Fails for atoms with Z > 1; cannot explain varying intensities of spectral lines; cannot explain Zeeman/Stark splitting or wave nature."]
  ),

  // ============================ CHAPTER 13 ============================
  "V1-2026-Q14": T26_MCQ("d) ₁³H and ₂³He", "Isobars have the same mass number A (= 3) but different atomic numbers Z (1 and 2)."),
  "26E204-Q14": kseeb("b) (i) → (q), (ii) → (r), (iii) → (p)", ["Isotopes: same Z (₁¹H, ₁²H); Isobars: same A (₁³H, ₂³He); Isotones: same N = A−Z = 2 (₁³H, ₂⁴He)."]),
  "H2-2025-Q14": kseeb("a) a – ii, b – iii, c – i", ["Isotopes: same protons; Isobars: same nucleons; Isotones: same neutrons."]),
  "LX-2025-Q14": kseeb("d) R ∝ A^(1/3)", ["Nuclear radius R = R₀ A^(1/3)."]),
  "X1-2025-Q14": kseeb("d) stability", ["Higher binding energy per nucleon indicates greater nuclear stability."]),
  "A1-2024-Q14": kseeb("d) repulsive for distance r < 0.8 fm", ["Nuclear force is strongly attractive for r > 0.8 fm and becomes repulsive for r < 0.8 fm."]),
  "A2-2024-Q14": kseeb("(d) charge dependent forces", ["Nuclear forces are charge-INDEPENDENT (not charge dependent)."]),
  "A3-2024-Q14": kseeb("d) Thermonuclear fussion", ["Stars shine by thermonuclear fusion of hydrogen into helium."]),

  "A1-2024-Q19": kseeb("helium", ["An α-particle is a doubly ionised helium nucleus (₂⁴He)."]),
  "A2-2024-Q19": kseeb("Heavy nucleus", ["Nuclear fission splits a heavy nucleus into two intermediate-mass nuclei."]),
  "A3-2024-Q19": kseeb("Independent", ["Nuclear density (≈ 2.3 × 10¹⁷ kg m⁻³) is independent of mass number A."]),

  "V1-2026-Q36": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q36)",
    [img("t26_q36_be_curve", "2026 Topper Script — Binding energy curve conclusions", "3 / 3 marks")],
    "3 conclusions from BE/A vs A curve",
    [
      "BE/A is nearly constant (~8 MeV) for intermediate nuclei (30 < A < 170), indicating saturation of nuclear force.",
      "Iron (⁵⁶Fe) sits at peak stability (~8.75 MeV/nucleon).",
      "Very light nuclei fuse and very heavy nuclei fission to reach higher BE/A (releasing energy).",
    ],
    {
      secondary: jeevith(
        "Jeevith II PU Physics · Ch 13, pp. 393–394 (Q36)",
        [img("jv_ch13_be_curve", "Jeevith Guide — Binding energy per nucleon curve", "3 / 3 marks")],
        "Constancy · Peak at Fe-56 · Fission/Fusion gain",
        ["Highlight the sharp stability peaks at ⁴He, ¹²C, ¹⁶O among light nuclei."]
      ),
    }
  ),
  "26E204-Q36": TOPPER_NUCLEAR_FORCE,
  "LX-2025-Q36": TOPPER_NUCLEAR_FORCE,
  "X1-2025-Q36": TOPPER_NUCLEAR_FORCE,
  "H2-2025-Q36": jeevith(
    "Jeevith II PU Physics · Ch 13, p. 397 (Q57)",
    [img("jv_ch13_fission_fusion", "Jeevith Guide — Nuclear fusion & thermonuclear reaction", "3 / 3 marks")],
    "Light nuclei combine at ~10⁷ K",
    ["(a) Two or more light nuclei fuse to form a heavier nucleus, releasing enormous energy due to mass defect.", "(b) Extremely high temperature (~10⁷ K) is required to overcome Coulomb repulsion between positive nuclei, so it is called a thermonuclear reaction."]
  ),
  "A1-2024-Q38": kseeb("BE = 104.66 MeV;  BE/A = 7.48 MeV/nucleon", [
    "Given: Δm = 0.11236 u, A = 14, 1 u = 931.5 MeV/c².",
    "Total binding energy: BE = Δm × 931.5 = 0.11236 × 931.5 = 104.66 MeV.",
    "Binding energy per nucleon: BE/A = 104.66 / 14 = 7.476 MeV/nucleon.",
  ]),
  "A2-2024-Q38": kseeb("BE = 127.53 MeV", [
    "Oxygen nucleus ₈¹⁶O has Z = 8 protons and N = 8 neutrons.",
    "Mass defect: Δm = [8(1.00727) + 8(1.00866)] − 15.99053 = 16.12744 − 15.99053 = 0.13691 u.",
    "Binding energy: BE = Δm × 931.5 = 0.13691 × 931.5 = 127.53 MeV.",
  ]),
  "A3-2024-Q38": kseeb("R = 6.0 × 10⁻¹⁵ m (6.0 fm)", [
    "Given: A = 125, R₀ = 1.2 × 10⁻¹⁵ m.",
    "R = R₀ A^(1/3) = (1.2 × 10⁻¹⁵) × (125)^(1/3) = (1.2 × 10⁻¹⁵) × 5 = 6.0 × 10⁻¹⁵ m = 6 fm.",
  ]),

  // ============================ CHAPTER 14 ============================
  "V1-2026-Q15": T26_MCQ("b) Silicon and germanium", "Silicon (Si) and germanium (Ge) are classic elemental semiconductors."),
  "26E204-Q15": kseeb("c) Phosphorus", ["Pentavalent impurity (P, As, Sb) produces n-type semiconductor."]),
  "H2-2025-Q15": kseeb("b) trivalent", ["Trivalent impurity (B, Al, In) produces p-type semiconductor."]),
  "LX-2025-Q15": kseeb("b) (i) – (r); (ii) – (p); (iii) – (q)", ["Conductors: E_g = 0; Insulators: E_g > 3 eV; Semiconductors: E_g < 3 eV."]),
  "X1-2025-Q15": kseeb("b) 1.1 eV", ["Forbidden energy gap of silicon at room temperature is ≈ 1.1 eV (Ge is ≈ 0.72 eV)."]),
  "A1-2024-Q15": kseeb("c) neutral", ["Overall p-type semiconductor is electrically neutral (total positive charge = total negative charge)."]),
  "A2-2024-Q15": kseeb("(a) a substance having equal number of free electrons and holes at room temperature", ["In intrinsic semiconductor, thermally generated carriers satisfy n_e = n_h = n_i."]),
  "A3-2024-Q15": kseeb("c) Number of free electrons are equal to the number of holes", ["In pure (intrinsic) semiconductor, n_e = n_h."]),

  "A1-2024-Q20": kseeb("greater", ["Insulators have energy band gap E_g > 3 eV."]),
  "A2-2024-Q20": kseeb("decreases", ["Increasing forward bias lowers the potential barrier and narrows the depletion region."]),
  "A3-2024-Q20": kseeb("Silicon", ["Silicon is an elemental semiconductor."]),

  "V1-2026-Q28": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q28)",
    [img("t26_q28_p_vs_n", "2026 Topper Script — p-type vs n-type semiconductors", "2 / 2 marks")],
    "Trivalent vs pentavalent · holes vs electrons",
    ["p-type: doped with trivalent impurities; majority carriers are holes.", "n-type: doped with pentavalent impurities; majority carriers are free electrons."]
  ),
  "26E204-Q28": jeevith(
    "Jeevith II PU Physics · Ch 14, p. 411 (Q24)",
    [img("jv_ch14_intr_vs_extr", "Jeevith Guide — Intrinsic vs extrinsic semiconductors", "2 / 2 marks")],
    "Pure vs doped · n_e = n_h vs n_e ≠ n_h",
    ["Intrinsic: pure crystal, low conductivity, n_e = n_h. Extrinsic: doped with impurity atoms, high conductivity, n_e ≠ n_h."]
  ),
  "H2-2025-Q28": jeevith(
    "Jeevith II PU Physics · Ch 14, pp. 414 & 417",
    [img("jv_ch14_hwr_5m", "Jeevith Guide — Rectification & p-n junction diagram", "2 / 2 marks")],
    "Depletion layer + rectification definition",
    ["(a) Draw p-region with fixed acceptor (−) ions and n-region with fixed donor (+) ions across the depletion zone.", "(b) Rectification is the process of converting alternating current (AC) into pulsating direct current (DC)."],
    { answerDiagramKey: "ch14-impurity-bands" }
  ),
  "LX-2025-Q28": jeevith(
    "Jeevith II PU Physics · Ch 14, p. 411 (Q17–Q20)",
    [img("jv_ch14_intr_extr_def", "Jeevith Guide — Extrinsic semiconductor conductivity factors", "2 / 2 marks")],
    "Doping concentration & temperature",
    ["Conductivity of an extrinsic semiconductor depends on: (1) nature/concentration of added dopant impurity, and (2) temperature."]
  ),
  "X1-2025-Q28": kseeb("n_h = 4.5 × 10⁹ m⁻³", [
    "Given: n_e = 5 × 10²² m⁻³, n_i = 1.5 × 10¹⁶ m⁻³.",
    "Mass-action law: n_e n_h = n_i² ⇒ n_h = n_i² / n_e.",
    "n_h = (1.5 × 10¹⁶)² / (5 × 10²²) = (2.25 × 10³²) / (5 × 10²²) = 4.5 × 10⁹ m⁻³.",
  ]),
  "A1-2024-Q29": jeevith(
    "Jeevith II PU Physics · Ch 14, p. 411 (Q24)",
    [img("jv_ch14_intr_vs_extr", "Jeevith Guide — Intrinsic vs extrinsic", "2 / 2 marks")],
    "Pure vs doped semiconductors",
    ["Compare purity, carrier equality (n_e = n_h vs n_e ≠ n_h), and temperature sensitivity."]
  ),
  "A2-2024-Q29": jeevith(
    "Jeevith II PU Physics · Ch 14, p. 413 (Q32)",
    [img("jv_ch14_p_vs_n", "Jeevith Guide — p-type vs n-type", "2 / 2 marks")],
    "Trivalent/holes vs pentavalent/electrons",
    ["Contrast dopant valency (3 vs 5) and majority charge carriers (holes vs free electrons)."]
  ),
  "A3-2024-Q29": jeevith(
    "Jeevith II PU Physics · Ch 14, p. 410 (Q7)",
    [img("jv_ch14_energy_bands_5m", "Jeevith Guide — Conductors vs insulators band diagrams", "2 / 2 marks")],
    "Overlapping bands vs E_g > 3 eV",
    ["Conductors: conduction and valence bands overlap (or partially filled, E_g = 0). Insulators: large forbidden energy gap (E_g > 3 eV)."],
    { answerDiagramKey: "ch14-energy-bands" }
  ),

  "V1-2026-Q41": TOPPER_HWR,
  "26E204-Q41": TOPPER_HWR,
  "A3-2024-Q44": TOPPER_HWR,
  "H2-2025-Q41": jeevith(
    "Jeevith II PU Physics · Ch 14, pp. 410–411",
    [
      img("jv_ch14_energy_bands_5m", "Jeevith Guide — Classification of solids by band theory", "3 / 5 marks"),
      img("jv_ch14_intr_vs_extr", "Jeevith Guide — Intrinsic vs extrinsic semiconductors", "2 / 5 marks"),
    ],
    "Conductors (0), Semiconductors (<3 eV), Insulators (>3 eV)",
    ["(a) Explain energy band diagrams for metals (overlapping), insulators (E_g > 3 eV), and semiconductors (E_g < 3 eV).", "(b) Give two differences between intrinsic and extrinsic semiconductors."],
    { answerDiagramKey: "ch14-energy-bands" }
  ),
  "LX-2025-Q41": TOPPER_FWR,
  "X1-2025-Q41": TOPPER_FWR,
  "A1-2024-Q44": TOPPER_FWR,
  "A2-2024-Q44": TOPPER_FWR,
};
