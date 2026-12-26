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

// Shared Reusable Topper & Jeevith Solutions (Ch 1–7)
const T26_MCQ = (ans: string, note: string) =>
  topper("2026_33_1.pdf — V1-2026 Topper Script (Part-A MCQ)", [img("t26_partA_mcq", "2026 Topper Script — Part-A MCQs (Q1–Q15)", "1 / 1 mark")], ans, [note]);

const T26_FIB = (ans: string, note: string) =>
  topper("2026_33_1.pdf — V1-2026 Topper Script (Part-A FIB)", [img("t26_fib_16_20", "2026 Topper Script — Fill in the Blanks (Q16–Q20)", "1 / 1 mark")], ans, [note]);

const JV_CH1_FIELD_LINES = jeevith(
  "Jeevith II PU Physics · Ch 1, p. 12",
  [img("jv_ch1_field_lines_diag", "Jeevith Guide — Properties & diagrams of electric field lines", "3 / 3 marks")],
  "3 standard properties of electric field lines",
  [
    "Electric field lines originate from positive charges and terminate on negative charges (or at infinity).",
    "Two field lines never intersect each other; otherwise the field would have two directions at the intersection point.",
    "They never form closed loops in electrostatics (conservative field) and are always perpendicular to the surface of a charged conductor.",
  ],
  { answerDiagramKey: "ch1-field-lines" }
);

const TOPPER_FIELD_LINES = topper(
  "Mar 2025 Topper Booklet 1, p. 7 (3/3 Marks)",
  [img("topper_ch1_field_lines", "Evaluated 70/70 Topper Script — Properties of electric field lines", "3 / 3 marks")],
  "3 properties of electric field lines",
  [
    "Field lines start from positive charge and end at negative charge.",
    "They do not form closed loops and never intersect each other.",
    "Tangent at any point on a field line gives the direction of electric field at that point.",
  ],
  { secondary: JV_CH1_FIELD_LINES }
);

const JV_GAUSS_WIRE = jeevith(
  "Jeevith II PU Physics · Ch 1, pp. 22–23",
  [img("jeevith_ch1_gauss_wire", "Jeevith Guide — Electric field due to infinitely long straight wire", "4 / 5 marks")],
  "E = λ / (2πε₀r)",
  [
    "Consider an infinite straight wire of uniform linear charge density λ.",
    "Draw a coaxial cylindrical Gaussian surface of radius r and length l enclosing charge q = λl.",
    "Flux through flat circular caps is zero (E⃗ ⟂ dS⃗); flux through curved surface is φ = E(2πrl).",
    "By Gauss's law, E(2πrl) = λl/ε₀ ⇒ E = λ/(2πε₀r) radially outward (for λ > 0).",
  ],
  {
    additionalLabel: "Additional Point (KSEEB Scheme — 1 Mark)",
    additionalPoints: ["Write Gauss's law statement explicitly: total electric flux through a closed surface is 1/ε₀ times enclosed charge."],
  }
);

const TOPPER_CAP_PARALLEL = topper(
  "Mar 2025 Topper Booklet 1, pp. 7–8 (3/3 Marks)",
  [img("topper_ch2_cap_parallel", "Evaluated 70/70 Topper Script — Capacitors in parallel", "3 / 3 marks")],
  "C_p = C₁ + C₂",
  [
    "In parallel combination, potential difference V is common across both capacitors.",
    "Total charge stored: Q = Q₁ + Q₂ = C₁V + C₂V.",
    "For equivalent capacitor Q = C_p V ⇒ C_p = C₁ + C₂.",
  ],
  {
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 2 (Parallel Combination)",
      [
        img("jv_pyq_ch2_cap_parallel_p1", "Jeevith Guide — Capacitors in parallel circuit & derivation (p.1)", "2 / 3 marks"),
        img("jv_pyq_ch2_cap_parallel_p2", "Jeevith Guide — Capacitors in parallel completion (p.2)", "1 / 3 marks"),
      ],
      "C_p = C₁ + C₂",
      [
        "Connect C₁ and C₂ across the same two terminals A and B so V₁ = V₂ = V.",
        "Charge splits as q = q₁ + q₂; substitute q₁ = C₁V, q₂ = C₂V, q = C_pV.",
        "Cancelling V gives C_p = C₁ + C₂ (for n capacitors, C_p = C₁ + C₂ + … + C_n).",
      ]
    ),
  }
);

const TOPPER_POTENTIAL_PT = topper(
  "Mar 2025 Topper Booklet 2, p. 9 (5/5 Marks)",
  [img("topper_ch2_potential_pt", "Evaluated 70/70 Topper Script — Electrostatic potential due to a point charge", "5 / 5 marks")],
  "V = (1/4πε₀)(q/r)",
  [
    "Electrostatic potential at a point is work done per unit positive test charge bringing it from infinity to that point against electric force.",
    "At distance x from +q, force on +1 C test charge is F = q/(4πε₀x²).",
    "Small work done over dx toward q: dW = −F dx = −[q/(4πε₀x²)] dx.",
    "Integrating from ∞ to r: V = −∫(∞→r) [q/(4πε₀x²)] dx = (1/4πε₀)(q/r).",
  ],
  {
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 2 (Point Charge Potential)",
      [img("jv_pyq_ch2_pt_potential", "Jeevith Guide — Potential at a point due to an isolated point charge", "5 / 5 marks")],
      "V = (1/4πε₀)(q/r)",
      [
        "Place +q at origin O and consider intermediate point A at distance x along the ray OP.",
        "Work done moving +1 C from A to B (distance dx against E⃗): dW = −E dx = −q/(4πε₀x²) dx.",
        "Total work from ∞ to r yields V = q/(4πε₀r), a scalar quantity varying as 1/r.",
      ]
    ),
  }
);

const TOPPER_OHMS_LIMITS = topper(
  "Mar 2025 Topper Booklet 2, p. 22 (2/2 Marks)",
  [img("topper_ch3_ohms_limits", "Evaluated 70/70 Topper Script — Limitations of Ohm's law", "2 / 2 marks")],
  "Non-linearity, directional dependence, non-unique V–I",
  [
    "V ceases to be proportional to I at high currents (Joule heating increases temperature and R).",
    "For diodes (p-n junction), the V–I relation depends on the sign of V (asymmetric curve).",
    "For GaAs (thyristor/tunnel devices), the V–I relation is not unique (negative resistance region).",
  ],
  {
    additionalLabel: "Additional Point (KSEEB Scheme — 3rd Mark)",
    additionalPoints: ["State an explicit example for each limitation (e.g., tungsten filament heating, p-n junction diode, GaAs) to secure full 3/3 marks."],
  }
);

const TOPPER_WHEATSTONE = topper(
  "Mar 2025 Topper Booklet 1, pp. 13–14 (5/5 Marks)",
  [img("topper_ch3_wheatstone", "Evaluated 70/70 Topper Script — Balanced Wheatstone bridge", "5 / 5 marks")],
  "R₁/R₂ = R₃/R₄  (or P/Q = R/S)",
  [
    "Draw quadrilateral ABCD with resistances R₁, R₂, R₃, R₄, galvanometer G between B and D, and cell between A and C.",
    "At balance (I_g = 0), KCL gives I₁ = I₃ and I₂ = I₄.",
    "KVL on loop ABDA: −I₁R₁ + I₂R₂ = 0 ⇒ I₁R₁ = I₂R₂.",
    "KVL on loop BCDB: −I₃R₃ + I₄R₄ = 0 ⇒ I₁R₃ = I₂R₄. Dividing yields R₁/R₂ = R₃/R₄ (P/Q = R/S).",
  ],
  {
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 3 (Wheatstone Network)",
      [img("jv_pyq_ch3_wheatstone_5m", "Jeevith Guide — Kirchhoff's laws & Wheatstone bridge balance", "5 / 5 marks")],
      "R₁/R₂ = R₃/R₄",
      [
        "Write general KCL at junctions B and D with galvanometer current I_g included.",
        "Apply KVL to closed loops ABDA and CBDC; set I_g = 0 for the null deflection balance condition.",
        "Take the ratio of the two loop equations to arrive at R₁/R₃ = R₂/R₄ (equivalently R₁/R₂ = R₃/R₄).",
      ]
    ),
  }
);

const TOPPER_LORENTZ = topper(
  "Mar 2025 Topper Booklet 1, p. 5 (2/2 Marks)",
  [img("topper_ch4_lorentz", "Evaluated 70/70 Topper Script — Lorentz force", "2 / 2 marks")],
  "F⃗ = q(E⃗ + v⃗ × B⃗)",
  [
    "Lorentz force is the total force on a charge q moving with velocity v⃗ in combined electric (E⃗) and magnetic (B⃗) fields.",
    "Expression: F⃗ = F⃗_e + F⃗_m = q(E⃗ + v⃗ × B⃗).",
    "Terms: q = charge, E⃗ = electric field, v⃗ = velocity, B⃗ = magnetic field.",
  ]
);

const TOPPER_GALV_VOLTMETER = topper(
  "Mar 2025 Topper Booklet 1, p. 9 (3/3 Marks)",
  [img("topper_ch4_galv_voltmeter", "Evaluated 70/70 Topper Script — Galvanometer to voltmeter", "3 / 3 marks")],
  "Series high resistance R = (V/I_g) − G",
  [
    "A moving coil galvanometer is converted into a voltmeter by connecting a large resistance R in series with it.",
    "By Ohm's law for full-scale deflection: V = I_g(R + G).",
    "Solving gives R = (V/I_g) − G. An ideal voltmeter has infinite resistance.",
  ],
  {
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 4 (Voltmeter Conversion)",
      [img("jv_pyq_ch4_galv_voltmeter", "Jeevith Guide — Conversion of galvanometer into voltmeter", "3 / 3 marks")],
      "R = (V/I_g) − G",
      [
        "Connect series multiplier resistance R so only maximum current I_g flows at potential difference V.",
        "Total resistance of the converted voltmeter becomes R_v = G + R (high resistance to avoid loading the circuit).",
      ]
    ),
  }
);

const TOPPER_PARALLEL_WIRES = topper(
  "Mar 2025 Topper Booklet 1, pp. 26–27 (4/5 Marks — Case 1 Partial)",
  [img("topper_ch4_parallel_wires_case1", "Evaluated Topper Script — Force between parallel current conductors", "4 / 5 marks")],
  "f = μ₀I₁I₂ / (2πd);  1 ampere defined",
  [
    "Magnetic field at wire 2 due to current I₁ in wire 1: B₁ = μ₀I₁/(2πd).",
    "Force on segment l of wire 2 carrying I₂: F₂₁ = B₁I₂l = μ₀I₁I₂l/(2πd).",
    "Force per unit length: f = μ₀I₁I₂/(2πd). Like currents attract; unlike currents repel.",
    "1 ampere: steady current maintained in two infinite parallel wires 1 m apart in vacuum producing a force of 2 × 10⁻⁷ N m⁻¹.",
  ],
  {
    additionalLabel: "Additional Point (KSEEB Scheme — 1 Mark)",
    additionalPoints: ["Show field directions explicitly: B₁ inward (⊗) at wire 2, B₂ outward (⊙) at wire 1, verified by Fleming's left-hand rule."],
    answerDiagramKey: "ch4-parallel-wires",
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 4 (Parallel Wires & Ampere)",
      [img("jv_pyq_ch4_parallel_wires_5m", "Jeevith Guide — Force between two parallel current-carrying conductors", "5 / 5 marks")],
      "f = μ₀I₁I₂ / (2πd)",
      [
        "By Biot-Savart / Ampere's law, wire a produces uniform field B_a = μ₀I_a/(2πd) perpendicular to wire b.",
        "By Lorentz force on conductor, F_ba = I_b L B_a = μ₀I_a I_b L/(2πd) ⇒ F/L = μ₀I_a I_b/(2πd).",
        "By Newton's third law, F_ab = −F_ba. Setting I_a = I_b = 1 A, d = 1 m yields F/L = 2 × 10⁻⁷ N m⁻¹.",
      ]
    ),
  }
);

const TOPPER_LENZ = topper(
  "Mar 2025 Topper Booklet 1, p. 6 (2/2 Marks)",
  [img("topper_ch6_lenz_law", "Evaluated 70/70 Topper Script — Lenz's law & significance", "2 / 2 marks")],
  "Opposes change in flux · Conservation of energy",
  [
    "Lenz's law: Polarity of induced emf is such that it tends to produce a current opposing the change in magnetic flux that produced it.",
    "Significance: Determines polarity/direction of induced emf and upholds the law of conservation of energy.",
  ]
);

const TOPPER_MOTIONAL_3M = topper(
  "Mar 2025 Topper Booklet 1 (3/3 Marks — Motional EMF)",
  [img("topper_ch6_motional_emf", "Evaluated Topper Script — Motional emf derivation", "3 / 3 marks")],
  "ε = Bℓv",
  [
    "Consider rod PQ of length ℓ moving with speed v perpendicular to uniform B⃗ on U-shaped rails.",
    "At distance x from fixed end, area enclosed is A = ℓx, magnetic flux φ_B = Bℓx.",
    "By Faraday's law: ε = −dφ_B/dt = −Bℓ(dx/dt) = Bℓv (since dx/dt = −v as area decreases).",
  ],
  {
    secondary: jeevith(
      "Jeevith II PU Physics · Ch 6 (Motional EMF)",
      [img("jv_pyq_ch6_motional_emf", "Jeevith Guide — Motional emf in a straight conductor", "3 / 3 marks")],
      "ε = Bℓv",
      [
        "Alternative Lorentz force approach: magnetic force F_m = qvB drives free charges along length ℓ.",
        "Work done per unit charge across the rod: ε = W/q = (qvB·ℓ)/q = Bℓv.",
      ]
    ),
  }
);

export const PYQ_ANSWERS_PART_1: Record<string, PhysicsAnswer> = {
  // ============================ CHAPTER 1 ============================
  "V1-2026-Q1": T26_MCQ("c) 3.5 e", "By quantisation of charge (q = ±ne), charge must be an integral multiple of e. Fractional charge 3.5 e cannot exist."),
  "26E204-Q1": kseeb("c) Charge is vector", ["Electric charge is a scalar quantity; basic properties are additivity, conservation, and quantisation."]),
  "H2-2025-Q1": kseeb("c) F ∝ 1/r²", ["Coulomb's law: F = (1/4πε₀)(q₁q₂/r²), so F varies inversely as the square of distance r."]),
  "LX-2025-Q1": kseeb("b) Zero", ["An electric dipole consists of equal and opposite charges +q and −q, so net charge = +q + (−q) = 0."]),
  "X1-2025-Q1": kseeb("d) does not change", ["By superposition principle, the individual two-body Coulomb force exerted by q₁ on q₂ is unaffected by the presence of q₃."]),
  "A1-2024-Q1": kseeb("d) 180°", ["Potential energy U = −pE cos θ is maximum (+pE) when θ = 180°, corresponding to unstable equilibrium."]),
  "A2-2024-Q1": kseeb("(b) 6.25 × 10¹⁸", ["q = ne ⇒ n = q/e = 1 / (1.6 × 10⁻¹⁹) = 6.25 × 10¹⁸ electrons."]),
  "A3-2024-Q1": kseeb("b) Only torque", ["In a uniform field, net force is +qE − qE = 0, while the couple exerts a net torque τ = pE sin θ."]),

  "H2-2025-Q16": kseeb("linear", ["Linear charge density λ = q / l (charge per unit length; SI unit: C m⁻¹)."]),
  "LX-2025-Q16": kseeb("electric dipole moment", ["Polar molecules (e.g., H₂O, HCl) have a permanent electric dipole moment because centres of +ve and −ve charges do not coincide."]),
  "X1-2025-Q16": kseeb("torque", ["In a uniform electric field, F_net = 0 while net torque τ = pE sin θ acts on the dipole."]),

  "V1-2026-Q21": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q21)",
    [img("t26_q21_field_lines", "2026 Topper Script — Two properties of electric field lines", "2 / 2 marks")],
    "Any two properties of electric field lines",
    [
      "Electric field lines start from positive charges and end at negative charges.",
      "Two electric field lines never intersect each other (otherwise E⃗ would have two directions at that point).",
    ]
  ),
  "26E204-Q21": kseeb("q = 0.2 C", [
    "Given: q₁ = q₂ = q, r = 0.2 m, F = 9 × 10⁹ N, k = 9 × 10⁹ N m² C⁻².",
    "F = kq²/r² ⇒ q² = (F r²)/k = (9 × 10⁹ × 0.04) / (9 × 10⁹) = 0.04.",
    "Taking square root: q = √0.04 = 0.2 C.",
  ]),
  "H2-2025-Q21": TOPPER_FIELD_LINES,
  "H2-2025-Q22": kseeb("F = 1.6 × 10⁻⁶ N", [
    "Given: q = 2 × 10⁻⁶ C, E = 0.8 N C⁻¹.",
    "Formula: F = qE = (2 × 10⁻⁶) × 0.8 = 1.6 × 10⁻⁶ N (directed along E⃗).",
  ]),
  "LX-2025-Q21": kseeb("F = (1/4πε₀)(q₁q₂/r²)", [
    "Statement (1M): The electrostatic force between two stationary point charges is directly proportional to the product of the magnitudes of charges and inversely proportional to the square of the distance between them.",
    "Formula & direction (1M): F = (1/4πε₀)(q₁q₂/r²), acting along the line joining the two charges.",
  ]),
  "A1-2024-Q21": kseeb("∮ E⃗·dS⃗ = q/ε₀", [
    "Statement (1M): The total electric flux through any closed surface in vacuum is equal to 1/ε₀ times the net charge enclosed by the surface.",
    "Formula (1M): φ = ∮ E⃗·dS⃗ = q_enclosed / ε₀, where ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻².",
  ]),
  "A2-2024-Q21": kseeb("∮ E⃗·dS⃗ = q/ε₀", [
    "Statement: Total outward electric flux over any closed surface equals q_enclosed / ε₀.",
    "Symbols: φ = electric flux, q = algebraic sum of enclosed charges, ε₀ = permittivity of free space.",
  ]),
  "A3-2024-Q21": kseeb("∮ E⃗·dS⃗ = q/ε₀", [
    "Statement (1M): The total electric flux through any closed surface in vacuum is equal to 1/ε₀ times the net charge enclosed by the surface.",
    "Explanation & Formula (1M): φ = ∮ E⃗·dS⃗ = q / ε₀, where q is the net enclosed charge and ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻² is the permittivity of free space.",
  ]),

  "V1-2026-Q29": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q29)",
    [img("t26_q29_coulomb_vec", "2026 Topper Script — Coulomb's law in vector form & 1 coulomb", "3 / 3 marks")],
    "F⃗₂₁ = (1/4πε₀)(q₁q₂/r₂₁²) r̂₂₁",
    [
      "Vector form: F⃗₂₁ = (1/4πε₀)(q₁q₂/r₂₁²) r̂₂₁, where r̂₂₁ is unit vector pointing from q₁ to q₂.",
      "Symbols: ε₀ = permittivity of free space, r₂₁ = distance between q₁ and q₂.",
      "1 coulomb: charge that repels an equal like charge placed 1 m away in vacuum with a force of 9 × 10⁹ N.",
    ],
    {
      secondary: jeevith(
        "Jeevith II PU Physics · Ch 1, p. 7 (Q71–Q72)",
        [
          img("jv_ch1_coulomb_vec", "Jeevith Guide — Coulomb's law vector form", "2 / 3 marks"),
          img("jv_ch1_1coulomb", "Jeevith Guide — Definition of 1 coulomb", "1 / 3 marks"),
        ],
        "F⃗₁₂ = −F⃗₂₁ = (1/4πε₀)(q₁q₂/r²) r̂₁₂",
        [
          "Write both action and reaction forms F⃗₁₂ and F⃗₂₁ to highlight Newton's third law.",
          "State 1 C strictly from F = 9 × 10⁹ × (1 × 1)/1² = 9 × 10⁹ N in vacuum.",
        ]
      ),
    }
  ),
  "26E204-Q29": jeevith(
    "Jeevith II PU Physics · Ch 1, p. 18 (Q155)",
    [img("jv_ch1_torque_3m", "Jeevith Guide — Torque on an electric dipole in uniform electric field", "3 / 3 marks")],
    "τ = pE sin θ  (τ⃗ = p⃗ × E⃗)",
    [
      "Forces on +q and −q are +qE⃗ and −qE⃗, forming a couple with perpendicular arm 2a sin θ.",
      "Torque magnitude: τ = (qE)(2a sin θ) = (q·2a)E sin θ = pE sin θ.",
      "In vector form: τ⃗ = p⃗ × E⃗ (maximum at θ = 90°, zero at θ = 0° or 180°).",
    ],
    {
      secondary: kseeb("τ⃗ = p⃗ × E⃗", [
        "Alternate method using individual torques about dipole centre O:",
        "τ⃗ = r⃗_+ × (+qE⃗) + r⃗_− × (−qE⃗) = (â × qE⃗) + (−â × −qE⃗) = (2qâ) × E⃗ = p⃗ × E⃗.",
      ], "ch1-dipole-axial"),
    }
  ),
  "LX-2025-Q29": TOPPER_FIELD_LINES,
  "X1-2025-Q29": TOPPER_FIELD_LINES,
  "A1-2024-Q30": TOPPER_FIELD_LINES,
  "A2-2024-Q30": jeevith(
    "Jeevith II PU Physics · Ch 1, pp. 4–5 (Q53)",
    [img("jv_ch1_basic_props", "Jeevith Guide — Three basic properties of electric charge", "3 / 3 marks")],
    "Additivity · Conservation · Quantisation",
    [
      "Additivity: Total charge of a system is the algebraic sum of individual charges (Q = Σq_i).",
      "Conservation: Total charge of an isolated system remains constant (neither created nor destroyed).",
      "Quantisation: Any free charge is an integral multiple of elementary charge e (q = ±ne, e = 1.6 × 10⁻¹⁹ C).",
    ]
  ),
  "A3-2024-Q30": jeevith(
    "Jeevith II PU Physics · Ch 1, pp. 4–5 (Q53 & Q57)",
    [
      img("jv_ch1_basic_props", "Jeevith Guide — Basic properties of electric charge", "2 / 3 marks"),
      img("jv_ch1_props_explain", "Jeevith Guide — Explanations of charge properties", "1 / 3 marks"),
    ],
    "Additivity · Conservation · Quantisation",
    [
      "Additivity: Charge behaves like a scalar and adds algebraically with sign.",
      "Conservation: In any nuclear or pair-production process, net initial charge equals net final charge.",
      "Quantisation: Smallest free charge is e = 1.6 × 10⁻¹⁹ C; q = ±ne.",
    ]
  ),

  "V1-2026-Q37": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q37)",
    [
      img("t26_q37_gauss_wire_p1", "2026 Topper Script — Gauss's law & infinite charged wire (p.1)", "3 / 5 marks"),
      img("t26_q37_gauss_wire_p2", "2026 Topper Script — Infinite charged wire completion (p.2)", "2 / 5 marks"),
    ],
    "E = λ / (2πε₀r)",
    [
      "Construct coaxial cylindrical Gaussian surface of radius r and length l around wire with linear charge density λ.",
      "Flux through circular end caps = 0 since E⃗ ⟂ dS⃗ (cos 90° = 0).",
      "Flux through curved cylindrical surface = E(2πrl).",
      "By Gauss's law: E(2πrl) = q/ε₀ = λl/ε₀ ⇒ E = λ / (2πε₀r).",
    ],
    { secondary: JV_GAUSS_WIRE }
  ),
  "26E204-Q37": JV_GAUSS_WIRE,
  "H2-2025-Q37": jeevith(
    "Jeevith II PU Physics · Ch 1, pp. 24–25 (Q184)",
    [img("jv_ch1_shell_5m", "Jeevith Guide — Electric field due to uniformly charged spherical shell", "5 / 5 marks")],
    "E = q/(4πε₀r²) = σR²/(ε₀r²)  (r > R)",
    [
      "Consider thin spherical shell of radius R carrying uniform charge q (surface density σ = q/4πR²).",
      "For an outside point at distance r > R, draw a concentric Gaussian sphere of radius r.",
      "By symmetry, E⃗ is radial and constant on the sphere: φ = E(4πr²).",
      "By Gauss's law: E(4πr²) = q/ε₀ ⇒ E = (1/4πε₀)(q/r²), behaving as if all charge is concentrated at the centre.",
    ],
    { answerDiagramKey: "ch1-shell-gauss" }
  ),

  "LX-2025-Q42": kseeb(
    "E_res = 9.81 × 10⁵ N C⁻¹ (9.808 × 10⁵ N C⁻¹)",
    [
      "Given: q_A = 2 × 10⁻⁶ C, q_B = 3 × 10⁻⁶ C, side r = 0.2 m, angle at C = 60°.",
      "E_A = kq_A/r² = (9 × 10⁹ × 2 × 10⁻⁶)/(0.2)² = 4.5 × 10⁵ N C⁻¹ (along AC).",
      "E_B = kq_B/r² = (9 × 10⁹ × 3 × 10⁻⁶)/(0.2)² = 6.75 × 10⁵ N C⁻¹ (along BC).",
      "Angle between E⃗_A and E⃗_B is 60°. Resultant: E = √(E_A² + E_B² + 2E_A E_B cos 60°).",
      "E = 10⁵ √(4.5² + 6.75² + 4.5 × 6.75) = 10⁵ √(20.25 + 45.5625 + 30.375) = 10⁵ √96.1875 = 9.808 × 10⁵ N C⁻¹.",
    ],
    "ch1-field-lines",
    kseeb("E_res = 9.81 × 10⁵ N C⁻¹ (component check)", [
      "Take AC along +x axis: E_Ax = 4.5 × 10⁵, E_Ay = 0.",
      "E_Bx = 6.75 × 10⁵ cos 60° = 3.375 × 10⁵; E_By = 6.75 × 10⁵ sin 60° = 5.846 × 10⁵.",
      "E_x = 7.875 × 10⁵, E_y = 5.846 × 10⁵ ⇒ E = √(E_x² + E_y²) = 9.808 × 10⁵ N C⁻¹ (at 36.6° to AC).",
    ])
  ),
  "X1-2025-Q42": kseeb(
    "(a) E(20 cm) = 4.52 × 10⁵ N C⁻¹ (for 16 μC m⁻²);  (b) E(5 cm) = 0",
    [
      "Given: R = 10 cm = 0.10 m. Note printed PDF typo '16 μ cm⁻²' stands for 16 μC m⁻² (standard textbook value).",
      "Total charge on shell: q = σ(4πR²) = (16 × 10⁻⁶) × 4π × (0.1)² = 2.01 × 10⁻⁶ C.",
      "(a) At r = 20 cm = 0.20 m (outside shell): E = σR²/(ε₀r²) = (16 × 10⁻⁶ × 0.01)/(8.854 × 10⁻¹² × 0.04) = 4.52 × 10⁵ N C⁻¹.",
      "(b) At r = 5 cm = 0.05 m (inside shell, r < R): enclosed charge q_enc = 0 ⇒ E = 0.",
    ],
    "ch1-shell-gauss",
    kseeb("Literal 16 μC cm⁻² check: E(20 cm) = 4.52 × 10⁹ N C⁻¹, E(5 cm) = 0", [
      "If taken literally as σ = 16 μC cm⁻² = 16 × 10⁻⁶ / 10⁻⁴ = 0.16 C m⁻² (10⁴× larger):",
      "E(20 cm) = (0.16 × 0.01)/(8.854 × 10⁻¹² × 0.04) = 4.52 × 10⁹ N C⁻¹ radially outward.",
      "Inside the spherical shell (r = 5 cm < 10 cm), electric field remains strictly E = 0.",
    ])
  ),
  "A1-2024-Q45": kseeb(
    "E_mid = 2.25 × 10⁷ N C⁻¹ (toward −10 μC);  F = 4.5 × 10⁵ N",
    [
      "Given: q₁ = +15 μC, q₂ = −10 μC, separation d = 20 cm = 0.20 m ⇒ midpoint distance r = 0.10 m.",
      "E₁ = kq₁/r² = (9 × 10⁹ × 15 × 10⁻⁶)/0.01 = 1.35 × 10⁷ N C⁻¹ (toward q₂).",
      "E₂ = k|q₂|/r² = (9 × 10⁹ × 10 × 10⁻⁶)/0.01 = 0.90 × 10⁷ N C⁻¹ (also toward q₂).",
      "Net field: E_mid = E₁ + E₂ = 2.25 × 10⁷ N C⁻¹ toward the −10 μC charge.",
      "Force on q₀ = 20 mC = 20 × 10⁻³ C: F = q₀ E_mid = 0.02 × 2.25 × 10⁷ = 4.5 × 10⁵ N (toward −10 μC).",
    ],
    undefined,
    kseeb("Direct combined formula check: F = 4.5 × 10⁵ N", [
      "Since both fields add along the same direction: E_mid = k(|q₁| + |q₂|)/(d/2)² = 4k(25 × 10⁻⁶)/0.04 = 2.25 × 10⁷ N C⁻¹.",
      "Check force as sum of two Coulomb forces on 20 mC: F₁ = 2.7 × 10⁵ N + F₂ = 1.8 × 10⁵ N = 4.5 × 10⁵ N.",
    ])
  ),
  "A2-2024-Q45": kseeb(
    "(a) d = 0.12 m (12 cm);  (b) F = 0.2 N (attractive)",
    [
      "Given: q₁ = +0.4 μC, q₂ = −0.8 μC, F = 0.2 N, k = 9 × 10⁹ N m² C⁻².",
      "(a) d² = k|q₁q₂|/F = (9 × 10⁹ × 0.4 × 10⁻⁶ × 0.8 × 10⁻⁶) / 0.2 = 0.0144 m².",
      "d = √0.0144 = 0.12 m = 12 cm.",
      "(b) By Newton's third law, force on the second sphere due to the first is equal in magnitude (0.2 N) and opposite in direction (attractive toward sphere 1).",
    ],
    undefined,
    kseeb("Unit-prefix verification: d = 12 cm, F = 0.2 N", [
      "Numerator: 9 × 0.4 × 0.8 × 10^(9−12) = 2.88 × 10⁻³ N m².",
      "Divide by 0.2 N: d² = 1.44 × 10⁻² m² ⇒ d = 1.2 × 10⁻¹ m = 12 cm.",
    ])
  ),
  "A3-2024-Q45": kseeb(
    "d = 0.379 m (≈ 38 cm);  F_after = 5.625 × 10⁻³ N (repulsive)",
    [
      "Given: q₁ = +0.6 μC, q₂ = −1.2 μC, F = 45 × 10⁻³ N.",
      "d² = k|q₁q₂|/F = (9 × 10⁹ × 0.6 × 10⁻⁶ × 1.2 × 10⁻⁶) / (45 × 10⁻³) = 0.144 m².",
      "d = √0.144 = 0.3795 m ≈ 38.0 cm.",
      "When identical spheres touch, charge redistributes equally: q' = (q₁ + q₂)/2 = (0.6 − 1.2)/2 = −0.3 μC each.",
      "New force at same distance: F' = k(q')²/d² = (9 × 10⁹ × 0.09 × 10⁻¹²) / 0.144 = 5.625 × 10⁻³ N (repulsive).",
    ],
    undefined,
    kseeb("Ratio shortcut check: F' = F/8 = 5.625 mN", [
      "At fixed separation d, F' / F = (q'²) / |q₁q₂| = (0.3²) / (0.6 × 1.2) = 0.09 / 0.72 = 1/8.",
      "Therefore F' = (45 × 10⁻³)/8 = 5.625 × 10⁻³ N (repulsive, since both carry −0.3 μC).",
    ])
  ),

  // ============================ CHAPTER 2 ============================
  "V1-2026-Q2": T26_MCQ("c) Concentric spherical surfaces centred at the charge", "V = q/(4πε₀r) is constant at fixed distance r from a point charge, defining concentric spheres."),
  "26E204-Q2": kseeb("b) E ≠ 0 and V = 0", ["On the equatorial plane of a dipole, potentials from +q and −q cancel (V = 0), while E = p/(4πε₀r³) ≠ 0."]),
  "LX-2025-Q2": kseeb("d) Electric field is tangential at all points on the surface of a charged conductor", ["In electrostatic equilibrium, E⃗ is always NORMAL (perpendicular) to the surface of a conductor, never tangential."]),
  "X1-2025-Q2": kseeb("a) spherical", ["Equipotential surfaces of an isolated point charge are concentric spheres centred at the charge."]),
  "H2-2025-Q2": kseeb("b) dielectric strength", ["Dielectric strength is the maximum electric field a dielectric can withstand without breaking down."]),
  "A1-2024-Q2": kseeb("a) 0.12 J", ["U = ½CV² = ½ × (6 × 10⁻⁶) × (200)² = 3 × 10⁻⁶ × 4 × 10⁴ = 0.12 J."]),
  "A2-2024-Q2": kseeb("(b) the centres of positive and negative charges do not coincide", ["In polar molecules (e.g., H₂O), the +ve and −ve charge centres are separated, yielding a permanent dipole moment."]),
  "A3-2024-Q2": kseeb("b) V ≠ 0 and E = 0", ["Inside a charged conducting sphere, E = 0 everywhere while V = Q/(4πε₀R) = constant ≠ 0."]),

  "H2-2025-Q17": kseeb("electrostatic potential", ["Work done per unit positive test charge from ∞ to a point against the field equals electrostatic potential."]),

  "V1-2026-Q22": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q22)",
    [img("t26_q22_shielding", "2026 Topper Script — Electrostatic shielding & use", "2 / 2 marks")],
    "Faraday cage — protecting sensitive instruments",
    [
      "Electrostatic shielding is the phenomenon of making a region free from any external electric field by enclosing it inside a hollow conductor (E_inside = 0).",
      "Use: Protecting sensitive electronic instruments from external electric fields / sitting inside a closed car during lightning.",
    ]
  ),
  "26E204-Q22": jeevith(
    "Jeevith II PU Physics · Ch 2, p. 66 (Q85–Q87)",
    [img("jv_ch2_cap_factors", "Jeevith Guide — Factors affecting capacitance of parallel plate capacitor", "2 / 2 marks")],
    "Plate area A, separation d, dielectric K",
    [
      "From C = Kε₀A/d, capacitance depends on:",
      "(1) Area of overlap of the plates (C ∝ A).",
      "(2) Distance between the plates (C ∝ 1/d) and nature of the dielectric medium (C ∝ K).",
    ]
  ),
  "X1-2025-Q21": jeevith(
    "Jeevith II PU Physics · Ch 2, p. 60 (Q46)",
    [img("jv_ch2_pe_2charges", "Jeevith Guide — Potential energy of a system of two charges", "1 / 2 marks")],
    "U increases (becomes less negative)",
    [
      "Electric potential energy of a system of charges is the total work done in assembling the charges from infinity to their present positions.",
      "For two unlike charges (q₁q₂ < 0), U = −|q₁q₂|/(4πε₀r) < 0. As r increases, |U| decreases so U increases toward 0.",
    ],
    {
      additionalLabel: "Additional Point (KSEEB Scheme — 1 Mark)",
      additionalPoints: ["State clearly: U increases (becomes less negative) when two unlike charges are moved farther apart because work is done against attraction."],
    }
  ),
  "A1-2024-Q22": kseeb("x = 6.25 cm from +5 × 10⁻⁸ C (3.75 cm from −3 × 10⁻⁸ C)", [
    "Let point P lie between the charges at distance x cm from q₁ = +5 × 10⁻⁸ C, so its distance from q₂ = −3 × 10⁻⁸ C is (10 − x) cm.",
    "For zero potential: V₁ + V₂ = 0 ⇒ (1/4πε₀)[q₁/x + q₂/(10 − x)] = 0.",
    "5/x − 3/(10 − x) = 0 ⇒ 5(10 − x) = 3x ⇒ 50 = 8x ⇒ x = 6.25 cm from +5 × 10⁻⁸ C (i.e., 3.75 cm from −3 × 10⁻⁸ C).",
  ]),
  "A2-2024-Q22": kseeb("C_s = 2 μF", [
    "Formula for two capacitors in series: C_s = (C₁ C₂)/(C₁ + C₂).",
    "Substituting C₁ = 3 μF, C₂ = 6 μF: C_s = (3 × 6)/(3 + 6) = 18/9 = 2 μF.",
  ]),
  "A3-2024-Q22": kseeb("E = 2bx − a", [
    "Relation between electric field and potential: E = −dV/dx.",
    "Differentiating V = ax − bx² gives dV/dx = a − 2bx.",
    "Therefore E = −(a − 2bx) = 2bx − a.",
  ]),

  "V1-2026-Q30": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q30)",
    [img("t26_q30_capacitor", "2026 Topper Script — Capacitor definition & factors", "3 / 3 marks")],
    "C = Q/V;  depends on A, d, K",
    [
      "A capacitor is a system of two conductors separated by an insulator used to store electric charge and electrostatic energy.",
      "Factors for parallel plate capacitor (C = Kε₀A/d): (1) Area of plates A, (2) Separation d between plates, (3) Dielectric constant K of medium.",
    ],
    {
      secondary: jeevith(
        "Jeevith II PU Physics · Ch 2, p. 66",
        [img("jv_ch2_cap_factors", "Jeevith Guide — Capacitor & parallel plate factors", "3 / 3 marks")],
        "C = Kε₀A/d",
        [
          "Write C = Kε₀A/d explicitly and explain direct proportionality with A and K and inverse proportionality with d.",
        ]
      ),
    }
  ),
  "26E204-Q30": jeevith(
    "Jeevith II PU Physics · Ch 2, p. 62 (Q54)",
    [img("jv_ch2_conductors_props", "Jeevith Guide — Electrostatics of conductors", "3 / 3 marks")],
    "E_in = 0 · E_surf ⟂ surface · V = const",
    [
      "Inside a conductor in electrostatic equilibrium, electric field E = 0.",
      "At the surface of a charged conductor, E⃗ is everywhere normal to the surface.",
      "No excess charge resides inside the bulk; all excess charge sits on the outer surface (and V is constant throughout).",
    ]
  ),
  "H2-2025-Q29": jeevith(
    "Jeevith II PU Physics · Ch 2, pp. 57–58 (Q31 & Q41)",
    [
      img("jv_ch2_equipotential_def", "Jeevith Guide — Equipotential surface definition", "1 / 3 marks"),
      img("jv_ch2_equipotential_diag", "Jeevith Guide — Equipotential diagrams", "2 / 3 marks"),
    ],
    "Surface of constant electric potential",
    [
      "(a) An equipotential surface is a surface on which the electric potential has the same value at every point.",
      "(b) Uniform E⃗: parallel planes perpendicular to E⃗. Isolated point charge: concentric spheres centred at the charge.",
    ],
    { answerDiagramKey: "ch2-equipotential-dipole" }
  ),
  "LX-2025-Q30": TOPPER_CAP_PARALLEL,
  "X1-2025-Q30": TOPPER_CAP_PARALLEL,
  "A1-2024-Q31": jeevith(
    "Jeevith II PU Physics · Ch 2, p. 59 (Q42)",
    [img("jv_ch2_e_dv_dl", "Jeevith Guide — Derivation of E = −dV/dx", "3 / 3 marks")],
    "E = −dV/dx",
    [
      "Consider two closely spaced equipotential surfaces A (potential V) and B (potential V + dV) separated by dx along E⃗.",
      "Work done moving +1 C from A to B against E⃗: dW = −E dx.",
      "By definition dW = V_B − V_A = dV ⇒ dV = −E dx ⇒ E = −dV/dx.",
    ]
  ),
  "A2-2024-Q31": jeevith(
    "Jeevith II PU Physics · Ch 2, p. 59 (Q42)",
    [img("jv_ch2_e_dv_dl", "Jeevith Guide — E = −dV/dl derivation", "3 / 3 marks")],
    "E = −dV/dl",
    [
      "Work done bringing unit positive charge through displacement dx against field E is dW = −E dx.",
      "Equating to potential change dV gives E = −dV/dx (negative sign indicates E points in direction of decreasing V).",
    ]
  ),
  "A3-2024-Q31": jeevith(
    "Jeevith II PU Physics · Ch 2, p. 60 (Q46)",
    [img("jv_ch2_pe_2charges", "Jeevith Guide — Potential energy of two point charges", "3 / 3 marks")],
    "U = (1/4πε₀)(q₁q₂/r₁₂)",
    [
      "Bringing q₁ from ∞ to r⃗₁ in zero external field requires work W₁ = 0.",
      "Potential at r⃗₂ due to q₁ is V₁ = (1/4πε₀)(q₁/r₁₂).",
      "Work bringing q₂ to r⃗₂ is W₂ = q₂V₁ = (1/4πε₀)(q₁q₂/r₁₂). Total U = W₁ + W₂ = (1/4πε₀)(q₁q₂/r₁₂).",
    ]
  ),

  "LX-2025-Q37": TOPPER_POTENTIAL_PT,
  "X1-2025-Q37": TOPPER_POTENTIAL_PT,
  "A2-2024-Q39": TOPPER_POTENTIAL_PT,
  "A1-2024-Q39": jeevith(
    "Jeevith II PU Physics · Ch 2, pp. 64 & 66–67",
    [
      img("jv_ch2_polar_nonpolar", "Jeevith Guide — Polar and non-polar molecules", "2 / 5 marks"),
      img("jv_ch2_pp_cap_air", "Jeevith Guide — Parallel plate capacitor derivation", "3 / 5 marks"),
    ],
    "C = ε₀A / d",
    [
      "(a) Polar molecules have permanent dipole moment (H₂O, HCl); non-polar molecules have zero permanent dipole moment (O₂, CO₂, N₂).",
      "(b) Between plates of area A, charge ±Q (σ = Q/A): E = σ/ε₀ = Q/(ε₀A).",
      "Potential difference V = Ed = Qd/(ε₀A) ⇒ C = Q/V = ε₀A/d.",
    ]
  ),
  "A3-2024-Q39": jeevith(
    "Jeevith II PU Physics · Ch 2, pp. 70 & 58",
    [
      img("jv_ch2_cap_series", "Jeevith Guide — Capacitors in series derivation", "3 / 5 marks"),
      img("jv_ch2_equipotential_props", "Jeevith Guide — Properties of equipotential surfaces", "2 / 5 marks"),
    ],
    "1/C_s = 1/C₁ + 1/C₂",
    [
      "(a) In series, charge Q is identical on both capacitors; total voltage V = V₁ + V₂ = Q/C₁ + Q/C₂.",
      "With V = Q/C_s, cancelling Q gives 1/C_s = 1/C₁ + 1/C₂ ⇒ C_s = C₁C₂/(C₁ + C₂).",
      "(b) Properties: (1) No work is done moving a charge along an equipotential surface; (2) Two equipotential surfaces never intersect.",
    ]
  ),

  "V1-2026-Q42": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q42)",
    [
      img("t26_q42_null_pt_p1", "2026 Topper Script — Zero electric potential points (p.1)", "3 / 5 marks"),
      img("t26_q42_null_pt_p2", "2026 Topper Script — Zero electric potential completion (p.2)", "2 / 5 marks"),
    ],
    "10 cm from +5×10⁻⁸ C (inside) and 40 cm from +5×10⁻⁸ C (outside)",
    [
      "Given: q₁ = +5 × 10⁻⁸ C at x = 0, q₂ = −3 × 10⁻⁸ C at x = 16 cm.",
      "Case 1 (between charges, 0 < x < 16): kq₁/x + kq₂/(16 − x) = 0 ⇒ 5/x = 3/(16 − x) ⇒ 80 − 5x = 3x ⇒ x = 10 cm from q₁.",
      "Case 2 (outside, nearer q₂, x > 16): 5/x = 3/(x − 16) ⇒ 5x − 80 = 3x ⇒ x = 40 cm from q₁ (24 cm from q₂).",
    ],
    {
      secondary: kseeb("x = 10 cm (between) and x = 40 cm (beyond −3×10⁻⁸ C)", [
        "Ratio check: |q₁|/|q₂| = 5/3. Internal division divides 16 cm in ratio 5:3 ⇒ (5/8)×16 = 10 cm.",
        "External division gives d₁/(d₁ − 16) = 5/3 ⇒ d₁ = (5/2)×16 = 40 cm from q₁.",
      ]),
    }
  ),
  "26E204-Q42": kseeb(
    "W = +1.965 × 10⁻⁴ J (≈ 0.197 mJ)",
    [
      "Square ABCD side a = 0.10 m; diagonal d = a√2 = 0.1414 m; centre distance r_O = d/2 = 0.07071 m.",
      "Charges: q_A = +4 μC, q_B = −6 μC, q_C = +8 μC.",
      "Potential at D: V_D = 9×10⁹ × [4/0.10 − 6/0.14142 + 8/0.10] × 10⁻⁶ = 6.982 × 10⁵ V.",
      "Potential at O: V_O = 9×10⁹ × (4 − 6 + 8)×10⁻⁶ / 0.07071 = 7.637 × 10⁵ V.",
      "Work done bringing +3 nC from D to O: W = q(V_O − V_D) = 3×10⁻⁹ × (7.637 − 6.982)×10⁵ = +1.965 × 10⁻⁴ J.",
    ],
    undefined,
    kseeb("Factored difference check: W = +1.965 × 10⁻⁴ J", [
      "ΔV = (kq/a)[6√2 − (12 − 3√2)] = (9×10⁹ × 10⁻⁶ / 0.1)[9√2 − 12] = 9×10⁴ × 0.7279 = 6.551 × 10⁴ V.",
      "W = (3×10⁻⁹) × (6.551×10⁴) = +1.965 × 10⁻⁴ J.",
    ])
  ),
  "H2-2025-Q42": kseeb(
    "(a) C_eq = 12 μF;  (b) Q_AD = 2.7 mC, Q_AB = Q_BC = Q_CD = 0.9 mC",
    [
      "Across adjacent corners A and D, three 9 μF capacitors (AB, BC, CD) are in series: 1/C_s = 1/9 + 1/9 + 1/9 = 1/3 ⇒ C_s = 3 μF.",
      "C_s (3 μF) is in parallel with the fourth 9 μF capacitor (AD): C_eq = 3 + 9 = 12 μF.",
      "Charge on directly connected capacitor AD: Q_AD = C·V = 9 μF × 300 V = 2700 μC = 2.7 mC.",
      "Charge on each of the three series capacitors AB, BC, CD: Q_s = C_s·V = 3 μF × 300 V = 900 μC = 0.9 mC.",
    ],
    "h25-q42-cap-square",
    kseeb("Energy & charge conservation check: C_eq = 12 μF", [
      "Total charge drawn from 300 V supply: Q_tot = C_eq V = 12 × 300 = 3600 μC = Q_AD (2700 μC) + Q_s (900 μC).",
      "Voltage divides equally across the 3 identical series capacitors: 100 V each ⇒ Q = 9 μF × 100 V = 900 μC.",
    ])
  ),

  // ============================ CHAPTER 3 ============================
  "V1-2026-Q3": T26_MCQ("d) Both the Statements are true", "In a balanced Wheatstone bridge, I_g = 0 and interchanging cell and galvanometer preserves the balance condition R₁/R₂ = R₃/R₄."),
  "26E204-Q3": kseeb("a) The current through the galvanometer is zero.", ["A Wheatstone bridge is balanced when zero current flows through the galvanometer (I_g = 0)."]),
  "H2-2025-Q3": kseeb("c) Current density", ["Current density j = I/A is electric current per unit normal cross-sectional area."]),
  "LX-2025-Q3": kseeb("a) mobility", ["Mobility μ = |v_d| / E is the magnitude of drift velocity per unit electric field."]),
  "X1-2025-Q3": kseeb("c) material", ["Resistivity ρ is an intrinsic property depending only on the nature of the material and temperature."]),
  "A1-2024-Q3": kseeb("c) vector and its SI unit is A / m²", ["Current density j⃗ = I/A n̂ is a vector quantity with SI unit A m⁻²."]),
  "A2-2024-Q3": kseeb("(b) area of cross section of the conductor", ["R = ρl/A, so resistance is inversely proportional to area of cross-section A."]),
  "A3-2024-Q3": kseeb("d) Mobility", ["μ = |v_d|/E is charge carrier mobility (SI unit: m² V⁻¹ s⁻¹)."]),

  "V1-2026-Q23": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q23)",
    [img("t26_q23_semi_rho", "2026 Topper Script — Semiconductor resistivity vs temperature graph", "2 / 2 marks")],
    "Resistivity decreases exponentially with temperature",
    [
      "For a semiconductor, increasing temperature breaks covalent bonds and raises free carrier concentration n strongly.",
      "Thus resistivity ρ decreases non-linearly (exponentially) as absolute temperature T increases.",
    ],
    { answerDiagramKey: "ch3-resistivity-temp" }
  ),
  "26E204-Q23": jeevith(
    "Jeevith II PU Physics · Ch 3, pp. 102–103 (Q65–Q66)",
    [img("jv_ch3_rho_temp_graphs", "Jeevith Guide — ρ vs T graphs for copper & silicon", "2 / 2 marks")],
    "Copper increases · Silicon decreases",
    [
      "(i) Copper (metal): ρ increases slowly at very low T, then increases nearly linearly with T.",
      "(ii) Silicon (semiconductor): ρ decreases rapidly/exponentially with increase in absolute temperature T.",
    ],
    { answerDiagramKey: "ch3-resistivity-temp" }
  ),
  "LX-2025-Q22": jeevith(
    "Jeevith II PU Physics · Ch 3, pp. 102–103",
    [img("jv_ch3_rho_temp_graphs", "Jeevith Guide — Resistivity vs temperature curves", "2 / 2 marks")],
    "Metal rises · Semiconductor falls",
    [
      "(i) Copper: ρ rises smoothly (convex curve near 0 K, linear at room T).",
      "(ii) Semiconductor: ρ decreases sharply as T increases.",
    ],
    { answerDiagramKey: "ch3-resistivity-temp" }
  ),
  "H2-2025-Q23": jeevith(
    "Jeevith II PU Physics · Ch 3, p. 109 (Q101–Q104)",
    [
      img("jv_ch3_kcl", "Jeevith Guide — Kirchhoff's junction rule", "1 / 2 marks"),
      img("jv_ch3_kvl", "Jeevith Guide — Kirchhoff's loop rule", "1 / 2 marks"),
    ],
    "ΣI = 0 (KCL)  ·  ΣΔV = 0 (KVL)",
    [
      "Junction Rule (KCL): At any junction, sum of currents entering equals sum of currents leaving (conservation of charge).",
      "Loop Rule (KVL): Around any closed loop, algebraic sum of changes in potential is zero (conservation of energy).",
    ]
  ),
  "X1-2025-Q22": TOPPER_OHMS_LIMITS,

  "A1-2024-Q32": TOPPER_OHMS_LIMITS,
  "A2-2024-Q32": jeevith(
    "Jeevith II PU Physics · Ch 3, p. 109",
    [
      img("jv_ch3_kcl", "Jeevith Guide — Kirchhoff's current law", "1.5 / 3 marks"),
      img("jv_ch3_kvl", "Jeevith Guide — Kirchhoff's voltage law", "1.5 / 3 marks"),
    ],
    "KCL: ΣI = 0 · KVL: ΣΔV = 0",
    [
      "Junction rule (KCL): Algebraic sum of currents meeting at a junction is zero (conservation of charge).",
      "Loop rule (KVL): Algebraic sum of emfs and IR drops around a closed loop is zero (conservation of energy).",
    ]
  ),
  "A3-2024-Q32": jeevith(
    "Jeevith II PU Physics · Ch 3, p. 97 (Q22)",
    [img("jv_ch3_res_factors", "Jeevith Guide — Factors affecting resistance of a conductor", "3 / 3 marks")],
    "Length l, area A, material ρ, temperature T",
    [
      "From R = ρl/A, resistance depends on: (1) Length l (R ∝ l), (2) Cross-sectional area A (R ∝ 1/A), (3) Nature of the material (ρ) and its temperature.",
    ]
  ),

  "V1-2026-Q38": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q38)",
    [
      img("t26_q38_cells_series_p1", "2026 Topper Script — Two cells in series (p.1)", "3 / 5 marks"),
      img("t26_q38_cells_series_p2", "2026 Topper Script — Cells in series completion (p.2)", "2 / 5 marks"),
    ],
    "E_eq = E₁ + E₂;   r_eq = r₁ + r₂",
    [
      "Terminal potential across cell 1: V_AB = E₁ − Ir₁; across cell 2: V_BC = E₂ − Ir₂.",
      "Total terminal PD: V_AC = V_AB + V_BC = (E₁ + E₂) − I(r₁ + r₂).",
      "Comparing with V_AC = E_eq − Ir_eq gives E_eq = E₁ + E₂ and r_eq = r₁ + r₂.",
    ],
    {
      secondary: jeevith(
        "Jeevith II PU Physics · Ch 3, pp. 106–107 (Q90)",
        [img("jv_ch3_cells_series", "Jeevith Guide — Equivalent emf & internal resistance in series", "5 / 5 marks")],
        "E_eq = E₁ + E₂;  r_eq = r₁ + r₂",
        [
          "Ensure diagram marks opposite polarities connected together (series aiding). If one cell is reversed, E_eq = E₁ − E₂ while r_eq = r₁ + r₂ still adds.",
        ]
      ),
    }
  ),
  "26E204-Q38": jeevith(
    "Jeevith II PU Physics · Ch 3, pp. 106–107 (Q90)",
    [img("jv_ch3_cells_series", "Jeevith Guide — Two cells connected in series", "5 / 5 marks")],
    "E_eq = E₁ + E₂;  r_eq = r₁ + r₂",
    [
      "V_AB = E₁ − Ir₁ and V_BC = E₂ − Ir₂ ⇒ V_AC = (E₁ + E₂) − I(r₁ + r₂).",
      "Comparing with equivalent cell V_AC = E_eq − Ir_eq yields E_eq = E₁ + E₂, r_eq = r₁ + r₂.",
    ]
  ),
  "A1-2024-Q40": jeevith(
    "Jeevith II PU Physics · Ch 3, pp. 106–107 (Q90)",
    [img("jv_ch3_cells_series", "Jeevith Guide — Series combination of cells", "5 / 5 marks")],
    "E_eq = E₁ + E₂;  r_eq = r₁ + r₂",
    [
      "Sum terminal voltages across both cells: V = (E₁ + E₂) − I(r₁ + r₂) ⇒ E_eq = E₁ + E₂ and r_eq = r₁ + r₂.",
    ]
  ),
  "A2-2024-Q40": jeevith(
    "Jeevith II PU Physics · Ch 3, pp. 107–108 (Q97)",
    [img("jv_ch3_cells_parallel", "Jeevith Guide — Two different cells in parallel", "5 / 5 marks")],
    "E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂);   r_eq = r₁r₂/(r₁ + r₂)",
    [
      "Total current I = I₁ + I₂ with common terminal voltage V: I₁ = (E₁ − V)/r₁, I₂ = (E₂ − V)/r₂.",
      "Rearranging for V gives V = (E₁r₂ + E₂r₁)/(r₁ + r₂) − I·r₁r₂/(r₁ + r₂).",
      "Comparing with V = E_eq − Ir_eq yields E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂) and 1/r_eq = 1/r₁ + 1/r₂.",
    ]
  ),
  "H2-2025-Q38": jeevith(
    "Jeevith II PU Physics · Ch 3, p. 101 (printed p. 56)",
    [img("jeevith_ch3_conductivity", "Jeevith Guide — Derivation of electrical conductivity σ = ne²τ/m", "4 / 5 marks")],
    "σ = ne²τ / m",
    [
      "Drift velocity magnitude: v_d = eEτ/m.",
      "Current I = neAv_d = (ne²Aτ/m)E ⇒ current density j = I/A = (ne²τ/m)E.",
      "Comparing with Ohm's law j = σE gives σ = ne²τ/m.",
    ],
    {
      additionalLabel: "Additional Note (KSEEB Scheme — 1 Mark)",
      additionalPoints: ["Define all symbols explicitly: n = electron number density, e = electron charge, τ = relaxation time, m = electron mass."],
    }
  ),
  "LX-2025-Q38": TOPPER_WHEATSTONE,
  "X1-2025-Q38": TOPPER_WHEATSTONE,
  "A3-2024-Q40": TOPPER_WHEATSTONE,

  "V1-2026-Q43": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q43)",
    [img("t26_q43_wire_power", "2026 Topper Script — Wire resistance, current & current density", "5 / 5 marks")],
    "(i) R = 2.5 Ω · (ii) I = 2 A · (iii) j = 10⁷ A m⁻²",
    [
      "Given: l = 0.5 m, A = 0.2 × 10⁻⁶ m², ρ = 1 × 10⁻⁶ Ω m, P = 10 W.",
      "(i) R = ρl/A = (1×10⁻⁶ × 0.5) / (0.2×10⁻⁶) = 2.5 Ω.",
      "(ii) P = I²R ⇒ I = √(P/R) = √(10/2.5) = √4 = 2 A.",
      "(iii) j = I/A = 2 / (0.2 × 10⁻⁶) = 1.0 × 10⁷ A m⁻².",
    ],
    {
      secondary: kseeb("R = 2.5 Ω, I = 2 A, j = 10⁷ A m⁻² (voltage check)", [
        "V = √(PR) = √25 = 5 V ⇒ I = V/R = 5/2.5 = 2 A.",
        "Electric field E = V/l = 10 V m⁻¹ ⇒ j = E/ρ = 10 / 10⁻⁶ = 10⁷ A m⁻².",
      ]),
    }
  ),
  "26E204-Q43": kseeb(
    "v_d = 3.68 × 10⁻⁴ m s⁻¹;  j = 5 × 10⁶ A m⁻²",
    [
      "Given: l = 0.5 m, A = 0.30 mm² = 0.30 × 10⁻⁶ m², I = 1.5 A, n = 8.5 × 10²⁸ m⁻³, e = 1.6 × 10⁻¹⁹ C.",
      "Drift velocity: v_d = I/(neA) = 1.5 / (8.5×10²⁸ × 1.6×10⁻¹⁹ × 0.30×10⁻⁶) = 1.5 / 4080 = 3.676 × 10⁻⁴ m s⁻¹.",
      "Current density: j = I/A = 1.5 / (0.30 × 10⁻⁶) = 5.0 × 10⁶ A m⁻².",
    ]
  ),
  "H2-2025-Q43": kseeb(
    "I = 0.419 A (13/31 A);  V = 8.39 V",
    [
      "Parallel cells: E₁ = 8 V, r₁ = 1 Ω; E₂ = 10 V, r₂ = 2 Ω; R = 20 Ω.",
      "E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂) = (8×2 + 10×1)/(1 + 2) = 26/3 = 8.667 V.",
      "r_eq = r₁r₂/(r₁ + r₂) = (1×2)/3 = 2/3 = 0.667 Ω.",
      "I = E_eq/(R + r_eq) = (26/3) / (62/3) = 26/62 = 13/31 ≈ 0.419 A.",
      "PD across 20 Ω: V = IR = 0.4194 × 20 = 8.39 V.",
    ],
    "ch3-num-parallel-cells"
  ),
  "LX-2025-Q43": kseeb(
    "r = 2 Ω;  E = 1.5 V",
    [
      "Two identical cells (E, r) across R = 2 Ω produce equal current 0.5 A in both series and parallel:",
      "Series: I = 2E/(R + 2r). Parallel: I = E/(R + r/2).",
      "Equating currents: 2/(2 + 2r) = 1/(2 + r/2) ⇒ 4 + r = 2 + 2r ⇒ r = 2 Ω.",
      "Substituting back: 0.5 = 2E/(2 + 4) = E/3 ⇒ E = 1.5 V.",
    ]
  ),
  "X1-2025-Q43": kseeb(
    "(a) r = 5 Ω;  (b) I = 2 A",
    [
      "Given: E = 15 V, R = 5 Ω. Equal current condition for two identical cells in series vs parallel: 2E/(R + 2r) = E/(R + r/2).",
      "(a) Simplifying yields r = R = 5 Ω.",
      "(b) Series current: I = 2(15)/(5 + 2×5) = 30/15 = 2.0 A. (Check parallel: 15/(5 + 2.5) = 2.0 A.)",
    ]
  ),
  "A1-2024-Q46": kseeb(
    "I_g = 2/49 A ≈ 0.0408 A (40.8 mA) from D to B",
    [
      "Wheatstone network: AB = 10 Ω, BC = 20 Ω, CD = 15 Ω, DA = 5 Ω, G = 10 Ω (B–D), cell E = 10 V (A–C).",
      "Let I₁ flow in AB, I₂ in AD, and I_g from B to D. Then BC carries (I₁ − I_g) and DC carries (I₂ + I_g).",
      "Loop ABDA: 10I₁ + 10I_g − 5I₂ = 0 ⇒ I₂ = 2I₁ + 2I_g.",
      "Loop BCDB: 20(I₁ − I_g) − 15(I₂ + I_g) − 10I_g = 0 ⇒ 20I₁ − 15I₂ − 45I_g = 0 ⇒ I₁ = −7.5I_g.",
      "Loop ABCE: 10I₁ + 20(I₁ − I_g) = 10 ⇒ 30I₁ − 20I_g = 10 ⇒ −245I_g = 10 ⇒ I_g = −2/49 A ≈ −0.0408 A.",
      "Negative sign means 0.0408 A (40.8 mA) flows from D to B (with I₁ = 15/49 ≈ 0.306 A, I₂ = 26/49 ≈ 0.531 A).",
    ],
    "a124-q46-wheatstone",
    kseeb("Node voltage verification: V_D > V_B ⇒ I_g = 40.8 mA (D → B)", [
      "Nodal equations at B and D (with V_A = 10 V, V_C = 0 V):",
      "At B: (V_B − 10)/10 + V_B/20 + (V_B − V_D)/10 = 0 ⇒ 5V_B − 2V_D = 20.",
      "At D: (V_D − 10)/5 + V_D/15 + (V_D − V_B)/10 = 0 ⇒ −3V_B + 11V_D = 60.",
      "Solving: V_B = 340/49 = 6.939 V, V_D = 360/49 = 7.347 V ⇒ I_g = (V_D − V_B)/10 = 20/490 = 2/49 ≈ 0.0408 A (D → B).",
    ])
  ),
  "A2-2024-Q46": kseeb(
    "v_d = 1.04 × 10⁻⁴ m s⁻¹;  j = 1.33 × 10⁶ A m⁻²",
    [
      "Given: n = 8.0 × 10²⁸ m⁻³, A = 1.5 × 10⁻⁶ m², I = 2.0 A, e = 1.6 × 10⁻¹⁹ C.",
      "v_d = I/(neA) = 2.0 / (8.0×10²⁸ × 1.6×10⁻¹⁹ × 1.5×10⁻⁶) = 2.0 / 19200 = 1.042 × 10⁻⁴ m s⁻¹.",
      "j = I/A = 2.0 / (1.5 × 10⁻⁶) = 1.333 × 10⁶ A m⁻².",
    ]
  ),
  "A3-2024-Q46": kseeb(
    "v_d = 1.47 × 10⁻⁴ m s⁻¹;  t = 3.40 × 10⁴ s (≈ 9.44 h)",
    [
      "Given: n = 8.5 × 10²⁸ m⁻³, l = 5.0 m, A = 1.5 mm² = 1.5 × 10⁻⁶ m², I = 3.0 A.",
      "v_d = I/(neA) = 3.0 / (8.5×10²⁸ × 1.6×10⁻¹⁹ × 1.5×10⁻⁶) = 3.0 / 20400 = 1.471 × 10⁻⁴ m s⁻¹.",
      "Time taken: t = l/v_d = 5.0 / (1.471 × 10⁻⁴) = 3.40 × 10⁴ s ≈ 9.44 hours.",
    ]
  ),

  // ============================ CHAPTER 4 ============================
  "V1-2026-Q4": T26_MCQ("a) circle", "When v⃗ ⟂ B⃗, magnetic Lorentz force acts purely as a centripetal force, giving a circular path of radius r = mv/(qB)."),
  "26E204-Q4": kseeb("c) current sensitivity doubles and voltage sensitivity remains same", ["Doubling turns N doubles I_s = NBA/k, while coil resistance R also doubles so V_s = NBA/(kR) stays unchanged."]),
  "H2-2025-Q4": kseeb("b) low resistance in parallel", ["To convert a galvanometer into an ammeter, a low shunt resistance S is connected in parallel."]),
  "LX-2025-Q4": kseeb("c) Only statement I is correct", ["Statement I is true (low shunt in parallel). For a coil of given wire length/geometry, R ∝ N, so V_s = NBA/(kR) is independent of N (making Statement II false under the standard KSEEB textbook key; note if R were held fixed artificially, V_s would vary with N)."]),
  "X1-2025-Q4": kseeb("b) (i) – (r), (ii) – (q), (iii) – (p)", ["Straight wire: μ₀I/(2πr); centre of loop: μ₀I/(2r); solenoid interior: μ₀nI."]),
  "A1-2024-Q4": kseeb("b) at any point inside the pipe is zero", ["By Ampere's circuital law, any coaxial Amperian loop inside a thin hollow pipe encloses I_enc = 0 ⇒ B = 0 everywhere inside."]),
  "A2-2024-Q4": kseeb("(c) tesla", ["SI unit of magnetic field B is tesla (T = N A⁻¹ m⁻¹)."]),

  "A1-2024-Q16": kseeb("increasing", ["τ = NIAB sin θ increases on increasing area A of the loop."]),
  "A2-2024-Q16": kseeb("attract", ["Parallel wires carrying currents in the same direction attract each other."]),
  "A3-2024-Q16": kseeb("Circular", ["Charge moving perpendicular to uniform magnetic field traces a circular path."]),

  "V1-2026-Q24": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q24)",
    [img("t26_q24_wire_b", "2026 Topper Script — Magnetic field near straight wire", "2 / 2 marks")],
    "B = 4.0 × 10⁻⁶ T",
    [
      "Given: I = 5 A, r = 0.25 m, μ₀ = 4π × 10⁻⁷ H m⁻¹.",
      "B = μ₀I/(2πr) = (4π × 10⁻⁷ × 5) / (2π × 0.25) = (2 × 10⁻⁷ × 5)/0.25 = 4.0 × 10⁻⁶ T.",
    ]
  ),
  "26E204-Q24": jeevith(
    "Jeevith II PU Physics · Ch 4, p. 135 (Q53)",
    [img("jv_ch4_radius_path", "Jeevith Guide — Radius of circular path in uniform B-field", "2 / 2 marks")],
    "r = mv / (qB)",
    [
      "Magnetic Lorentz force provides centripetal force: qvB = mv²/r.",
      "Simplifying yields radius r = mv / (qB).",
    ]
  ),
  "H2-2025-Q24": jeevith(
    "Jeevith II PU Physics · Ch 4, pp. 148–149 (Q121–Q124)",
    [img("jv_ch4_curr_sens", "Jeevith Guide — Current sensitivity of galvanometer", "2 / 2 marks")],
    "I_s = θ/I = NBA / k",
    [
      "Any two factors: (1) Number of turns N, (2) Magnetic field strength B, (3) Area of coil A, (4) Torsional constant k of spring.",
    ]
  ),
  "LX-2025-Q23": TOPPER_LORENTZ,
  "X1-2025-Q23": TOPPER_LORENTZ,
  "A3-2024-Q23": TOPPER_LORENTZ,
  "A1-2024-Q23": jeevith(
    "Jeevith II PU Physics · Ch 4, p. 131 (Q18)",
    [img("jv_ch4_force_charge_maxmin", "Jeevith Guide — Max & min magnetic force on moving charge", "2 / 2 marks")],
    "Max at θ = 90°;  Min (0) at θ = 0° or 180°",
    [
      "From F = qvB sin θ: (a) Maximum force F_max = qvB when charge moves perpendicular to B⃗ (θ = 90°).",
      "(b) Minimum force F_min = 0 when charge moves parallel or antiparallel to B⃗ (θ = 0° or 180°), or is at rest.",
    ]
  ),
  "A2-2024-Q23": jeevith(
    "Jeevith II PU Physics · Ch 4, p. 131 (Q18)",
    [img("jv_ch4_force_charge_maxmin", "Jeevith Guide — Max & zero magnetic force on charge", "2 / 2 marks")],
    "Max at θ = 90°;  Min (0) at θ = 0° or 180°",
    [
      "(i) Maximum when v⃗ ⟂ B⃗ (θ = 90°): F = qvB.",
      "(ii) Minimum (zero) when v⃗ ∥ B⃗ or antiparallel (θ = 0° or 180°) or v = 0.",
    ]
  ),

  "V1-2026-Q31": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q31)",
    [img("t26_q31_galv_voltmeter", "2026 Topper Script — Galvanometer to voltmeter conversion", "3 / 3 marks")],
    "R = (V/I_g) − G in series",
    [
      "Connect a high resistance R in series with galvanometer resistance G.",
      "Full-scale voltage V = I_g(G + R) ⇒ R = (V/I_g) − G.",
    ],
    {
      secondary: jeevith(
        "Jeevith II PU Physics · Ch 4",
        [img("jv_pyq_ch4_galv_voltmeter", "Jeevith Guide — Voltmeter conversion circuit & formula", "3 / 3 marks")],
        "R = (V/I_g) − G",
        ["Include neat series circuit diagram showing G, high resistor R, and full-scale current I_g."]
      ),
    }
  ),
  "26E204-Q31": jeevith(
    "Jeevith II PU Physics · Ch 4, pp. 138–139 (Q70)",
    [img("jeevith_ch4_biot_savart", "Jeevith Guide — Biot-Savart law diagram & vector form", "3 / 3 marks")],
    "dB⃗ = (μ₀/4π) [I (dl⃗ × r̂) / r²]",
    [
      "Magnitude: dB = (μ₀/4π)(I dl sin θ / r²), where θ is angle between dl⃗ and r⃗.",
      "Vector form: dB⃗ = (μ₀/4π) [I (dl⃗ × r⃗) / r³], perpendicular to plane of dl⃗ and r⃗.",
    ]
  ),
  "H2-2025-Q30": jeevith(
    "Jeevith II PU Physics · Ch 4, pp. 142–143 (Q83–Q84)",
    [img("jv_ch4_ampere_wire_5m", "Jeevith Guide — Infinite straight wire via Ampere's law", "3 / 3 marks")],
    "B = μ₀I / (2πr)",
    [
      "Draw circular Amperian loop of radius r coaxial with wire carrying current I.",
      "By symmetry B⃗ is tangential and constant: ∮ B⃗·dl⃗ = B(2πr) = μ₀I ⇒ B = μ₀I/(2πr).",
    ]
  ),
  "LX-2025-Q31": kseeb(
    "τ = 2.0 N m",
    [
      "Given: N = 50, side a = 10 cm = 0.10 m ⇒ area A = a² = 0.01 m², I = 10 A, B = 0.80 T, θ = 30°.",
      "Formula: τ = NIAB sin θ.",
      "τ = 50 × 10 × 0.01 × 0.80 × sin 30° = 4.0 × 0.5 = 2.0 N m.",
    ],
    undefined,
    kseeb("Magnetic moment method: τ = mB sin θ = 2.0 N m", [
      "Dipole moment m = NIA = 50 × 10 × 0.01 = 5.0 A m².",
      "τ = mB sin 30° = 5.0 × 0.80 × 0.5 = 2.0 N m.",
    ])
  ),
  "X1-2025-Q31": TOPPER_GALV_VOLTMETER,
  "A1-2024-Q33": TOPPER_GALV_VOLTMETER,
  "A2-2024-Q33": TOPPER_GALV_VOLTMETER,
  "A3-2024-Q33": jeevith(
    "Jeevith II PU Physics · Ch 4, p. 150 (Q138)",
    [img("jv_ch4_galv_ammeter", "Jeevith Guide — Galvanometer to ammeter conversion", "3 / 3 marks")],
    "Parallel shunt S = I_g G / (I − I_g)",
    [
      "Connect a small shunt resistance S in parallel with the galvanometer of resistance G.",
      "Since PD is equal across parallel branches: I_g G = (I − I_g) S ⇒ S = I_g G / (I − I_g).",
    ],
    { answerDiagramKey: "ch4-galv-ammeter" }
  ),

  "V1-2026-Q39": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q39)",
    [
      img("t26_q39_loop_axis_p1", "2026 Topper Script — Field on axis of circular loop (p.1)", "3 / 5 marks"),
      img("t26_q39_loop_axis_p2", "2026 Topper Script — Circular loop completion (p.2)", "2 / 5 marks"),
    ],
    "B = μ₀ I R² / [2(x² + R²)^(3/2)]",
    [
      "Consider circular loop of radius R carrying current I and axial point P at distance x from centre.",
      "By Biot-Savart law, element dl gives dB = (μ₀/4π)(I dl / r²), where r = √(x² + R²).",
      "Perpendicular components dB⊥ cancel pairwise; axial components dB_x = dB cos θ = dB(R/r) add up.",
      "Integrating over circumference 2πR yields B = μ₀ I R² / [2(x² + R²)^(3/2)].",
    ],
    {
      secondary: jeevith(
        "Jeevith II PU Physics · Ch 4, pp. 140–141 (Q75)",
        [img("jv_ch4_axis_loop_5m", "Jeevith Guide — Axial magnetic field of circular current loop", "5 / 5 marks")],
        "B = μ₀IR² / [2(x² + R²)^(3/2)]",
        ["Include special case at centre (x = 0): B_centre = μ₀I/(2R). For N turns multiply by N."]
      ),
    }
  ),
  "H2-2025-Q39": jeevith(
    "Jeevith II PU Physics · Ch 4, pp. 140–141 (Q75)",
    [img("jv_ch4_axis_loop_5m", "Jeevith Guide — Field on axis of circular loop", "5 / 5 marks")],
    "B = μ₀IR² / [2(x² + R²)^(3/2)]",
    ["Derive using Biot-Savart law resolving dB along axis and perpendicular to axis."]
  ),
  "LX-2025-Q39": jeevith(
    "Jeevith II PU Physics · Ch 4, pp. 140–141 (Q75)",
    [img("jv_ch4_axis_loop_5m", "Jeevith Guide — Field on axis of circular loop", "5 / 5 marks")],
    "B = μ₀IR² / [2(x² + R²)^(3/2)]",
    ["Derive via Biot-Savart law integrating dB_x around circumference 2πR."]
  ),
  "A1-2024-Q41": jeevith(
    "Jeevith II PU Physics · Ch 4, pp. 140–141 (Q75)",
    [img("jv_ch4_axis_loop_5m", "Jeevith Guide — Field on axis of circular loop", "5 / 5 marks")],
    "B = μ₀IR² / [2(x² + R²)^(3/2)]",
    ["Derive via Biot-Savart law resolving axial components dB cos θ."]
  ),
  "A2-2024-Q41": jeevith(
    "Jeevith II PU Physics · Ch 4, pp. 140–141 (Q75)",
    [img("jv_ch4_axis_loop_5m", "Jeevith Guide — Field on axis of circular loop", "5 / 5 marks")],
    "B = μ₀IR² / [2(x² + R²)^(3/2)]",
    ["Derive via Biot-Savart law integrating over loop circumference 2πR."]
  ),
  "A3-2024-Q41": jeevith(
    "Jeevith II PU Physics · Ch 4, pp. 140–141 (Q75)",
    [img("jv_ch4_axis_loop_5m", "Jeevith Guide — Field on axis of circular loop", "5 / 5 marks")],
    "B = μ₀IR² / [2(x² + R²)^(3/2)]",
    ["Derive via Biot-Savart law; note special case x = 0 ⇒ B = μ₀I/(2R)."]
  ),
  "26E204-Q39": TOPPER_PARALLEL_WIRES,
  "X1-2025-Q39": TOPPER_PARALLEL_WIRES,

  // ============================ CHAPTER 5 ============================
  "V1-2026-Q5": T26_MCQ("a) θ = 0°", "Magnetic potential energy U = −mB cos θ is minimum (−mB) when θ = 0° (stable equilibrium)."),
  "26E204-Q5": kseeb("b) Both the statements are true", ["Net magnetic flux over any closed surface is zero because magnetic monopoles do not exist."]),
  "H2-2025-Q5": kseeb("a) Diamagnetic", ["Diamagnetic substances are weakly repelled and move from stronger to weaker magnetic field regions."]),
  "LX-2025-Q5": kseeb("d) −mB cos θ", ["U = −m⃗·B⃗ = −mB cos θ."]),
  "X1-2025-Q5": kseeb("b) Gauss' law in magnetism", ["∮ B⃗·dS⃗ = 0 is Gauss's law in magnetism."]),
  "A1-2024-Q5": kseeb("a) Diamagnetism", ["Diamagnetism is present in all materials (universal property), though masked in para-/ferromagnets."]),
  "A2-2024-Q5": kseeb("(a) magnetisation", ["Magnetisation M = m_net / V is net magnetic dipole moment per unit volume."]),
  "A3-2024-Q5": kseeb("b) Both statements I and II are correct and II statement is the correct explanation for I", ["Paired electrons have opposite spins/moments that cancel each other, leaving zero net atomic dipole moment."]),

  "V1-2026-Q16": T26_FIB("monopoles", "Gauss's law in magnetism (∮ B⃗·dS⃗ = 0) implies isolated magnetic monopoles do not exist."),
  "26E204-Q16": kseeb("Magnetisation", ["Net magnetic moment per unit volume is magnetisation (M)."]),
  "H2-2025-Q18": kseeb("Iron", ["Iron (along with Co, Ni) is a ferromagnetic substance."]),
  "LX-2025-Q17": kseeb("magnetic flux", ["Net magnetic flux through any closed surface is zero."]),
  "X1-2025-Q17": kseeb("diamagnetic", ["Water is a weakly repelled diamagnetic substance."]),

  "A1-2024-Q24": topper(
    "Mar 2025 Topper Booklet 1, p. 25 (3/3 Marks)",
    [img("topper_ch5_mag_terms", "Evaluated 70/70 Topper Script — Magnetisation & susceptibility", "2 / 2 marks")],
    "χ = M/H;   M = m_net / V",
    [
      "Magnetic susceptibility (χ): ratio of magnetisation M to magnetic intensity H (χ = M/H, dimensionless).",
      "Magnetisation (M): net magnetic dipole moment per unit volume of the sample (SI unit: A m⁻¹).",
    ]
  ),
  "A2-2024-Q24": jeevith(
    "Jeevith II PU Physics · Ch 5, p. 170 (Q12)",
    [img("jv_ch5_mag_field_lines", "Jeevith Guide — Properties of magnetic field lines", "2 / 2 marks")],
    "Closed continuous loops · Never intersect",
    [
      "Magnetic field lines form closed continuous loops (north to south outside, south to north inside).",
      "Two magnetic field lines never intersect each other.",
    ]
  ),
  "A3-2024-Q24": topper(
    "Mar 2025 Topper Booklet 1, p. 25",
    [img("topper_ch5_mag_terms", "Evaluated 70/70 Topper Script — Magnetisation definition & unit", "2 / 2 marks")],
    "M = m_net / V  (SI unit: A m⁻¹)",
    ["Magnetisation is the net magnetic dipole moment developed per unit volume of a material. SI unit: A m⁻¹."]
  ),

  "V1-2026-Q32": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q32)",
    [img("t26_q32_dia_ferro", "2026 Topper Script — Diamagnetic vs ferromagnetic differences", "3 / 3 marks")],
    "χ, μ_r, domain & field-line behaviour",
    [
      "Susceptibility χ: small negative (dia) vs very large positive (ferro).",
      "Relative permeability μ_r: slightly < 1 (dia) vs >> 1 (ferro).",
      "External B-field: weakly repelled (Cu, Bi, water) vs strongly attracted (Fe, Co, Ni).",
    ],
    {
      secondary: jeevith(
        "Jeevith II PU Physics · Ch 5, p. 175 (Q65)",
        [img("jv_ch5_dia_ferro", "Jeevith Guide — Diamagnetic vs ferromagnetic table", "3 / 3 marks")],
        "3 contrasting properties",
        ["Include Curie temperature effect on ferromagnets and temperature-independence of diamagnets."]
      ),
    }
  ),
  "26E204-Q32": jeevith(
    "Jeevith II PU Physics · Ch 5, p. 175 (Q65)",
    [img("jv_ch5_dia_ferro", "Jeevith Guide — Diamagnetic vs ferromagnetic", "3 / 3 marks")],
    "χ, μ_r & field-line behaviour",
    ["Contrast susceptibility (small −ve vs very large +ve), permeability (μ < μ₀ vs μ >> μ₀), and examples (Bi vs Fe)."]
  ),
  "A2-2024-Q34": jeevith(
    "Jeevith II PU Physics · Ch 5, p. 175 (Q65)",
    [img("jv_ch5_dia_ferro", "Jeevith Guide — Diamagnetic vs ferromagnetic", "3 / 3 marks")],
    "χ, μ_r & temperature behaviour",
    ["Include three clear tabular differences plus one example of each."]
  ),
  "LX-2025-Q32": jeevith(
    "Jeevith II PU Physics · Ch 5, p. 175 (Q64)",
    [img("jv_ch5_dia_para", "Jeevith Guide — Diamagnetic vs paramagnetic materials", "3 / 3 marks")],
    "Small −ve χ vs small +ve χ",
    ["Diamagnetic: weakly repelled, χ < 0 (independent of T), e.g., Bi/Cu. Paramagnetic: weakly attracted, χ > 0 (Curie law χ ∝ 1/T), e.g., Al/O₂."]
  ),
  "H2-2025-Q31": jeevith(
    "Jeevith II PU Physics · Ch 5, p. 172 (Q27–Q32)",
    [img("jv_ch5_mag_intensity", "Jeevith Guide — Susceptibility & relative permeability", "3 / 3 marks")],
    "μ_r = 1 + χ",
    [
      "(a) Susceptibility χ = M/H (measure of ease of magnetisation, dimensionless).",
      "(b) Relative permeability μ_r = μ/μ₀. Relation: μ_r = 1 + χ.",
    ]
  ),
  "X1-2025-Q32": topper(
    "Mar 2025 Topper Booklet 1, p. 25 (3/3 Marks)",
    [img("topper_ch5_mag_terms", "Evaluated 70/70 Topper Script — M, μ, χ definitions", "3 / 3 marks")],
    "M = m_net/V · μ = B/H · χ = M/H",
    [
      "(a) Magnetisation M = m_net / V (A m⁻¹).",
      "(b) Magnetic permeability μ = B / H (T m A⁻¹).",
      "(c) Magnetic susceptibility χ = M / H (dimensionless).",
    ]
  ),
  "A1-2024-Q34": jeevith(
    "Jeevith II PU Physics · Ch 5, p. 175 (Q58–Q63)",
    [img("jv_ch5_paramag", "Jeevith Guide — Properties of paramagnetic materials", "3 / 3 marks")],
    "Weak attraction, χ > 0, χ ∝ 1/T",
    ["Weakly attracted toward stronger magnetic field; small positive susceptibility χ; obeys Curie's law χ = C/T; examples: Al, Na, O₂."]
  ),
  "A3-2024-Q34": jeevith(
    "Jeevith II PU Physics · Ch 5, p. 170 (Q12)",
    [img("jv_ch5_mag_field_lines", "Jeevith Guide — Properties of magnetic field lines", "3 / 3 marks")],
    "Closed loops, non-intersecting, tangent gives B⃗",
    ["Closed continuous loops; never intersect; denser lines represent stronger magnetic field."]
  ),

  // ============================ CHAPTER 6 ============================
  "V1-2026-Q6": T26_MCQ("d) electromagnetic induction", "An AC generator converts mechanical energy to electrical energy via Faraday's law of electromagnetic induction."),
  "26E204-Q6": kseeb("a) Energy", ["Lenz's law is a direct consequence of conservation of energy."]),
  "H2-2025-Q6": kseeb("c) does not induce current in the ring", [
    "By right-hand thumb rule, concentric magnetic field lines around the axial wire lie completely inside the plane of the ring (θ = 90°).",
    "Hence magnetic flux φ_B = 0 at all times ⇒ dφ_B/dt = 0 ⇒ no induced current.",
  ], "h25-q6-wire-ring"),
  "LX-2025-Q6": kseeb("b) Lenz's law", ["Lenz's law determines the polarity/direction of induced emf."]),
  "LX-2025-Q7": kseeb("c) Constant emf is induced", [
    "While exiting a uniform field at constant velocity v⃗, the rate of change of area dA/dt = ℓv is constant.",
    "Therefore induced motional emf ε = Bℓv stays constant in magnitude.",
  ], "lx25-q7-loop"),
  "X1-2025-Q6": kseeb("a) Both Statements are true", ["Both principle and mechanism of AC generator (changing flux via rotating armature in uniform B) are correct."]),
  "A1-2024-Q6": kseeb("b) no current will be induced in the coil", ["Rotating a bar magnet about its own symmetry axis leaves the magnetic flux through the coil unchanged ⇒ I_induced = 0."]),
  "A1-2024-Q7": kseeb("c) 4 H", ["|ε| = L |ΔI/Δt| ⇒ 2.8 = L × (1.4 / 2) = 0.7 L ⇒ L = 4 H."]),
  "A2-2024-Q6": kseeb("(b) Faraday's law", ["Faraday's law states |ε| = dφ_B/dt."]),
  "A2-2024-Q7": kseeb("(b) Both the statements I and II are correct", ["Inductance L is a scalar with dimensions [Φ/I] = [ML²T⁻²A⁻²]."]),
  "A3-2024-Q6": kseeb("d) Energy", ["Lenz's law expresses conservation of energy."]),
  "A3-2024-Q7": kseeb("b) Electrical inertia", ["Self-inductance opposes any change in current, acting as electrical inertia."]),

  "V1-2026-Q17": T26_FIB("polarity", "Lenz's law gives the polarity of induced emf."),
  "26E204-Q17": kseeb("AC generator", ["AC generator converts mechanical energy into alternating electrical energy."]),
  "X1-2025-Q18": kseeb("ferromagnetic", ["Inserting a soft-iron (ferromagnetic) core multiplies coil self-inductance by μ_r."]),
  "A1-2024-Q17": kseeb("decreasing", ["M = μ₀n₁n₂πr₁²l decreases if n₁ or n₂ is decreased."]),
  "A2-2024-Q17": kseeb("Lenz's law", ["Lenz's law determines polarity of induced emf."]),
  "A3-2024-Q17": kseeb("AC generator", ["AC generator works on electromagnetic induction."]),

  "V1-2026-Q25": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q25)",
    [img("t26_q25_motional_emf", "2026 Topper Script — Motional emf expression", "2 / 2 marks")],
    "ε = Bℓv",
    ["Expression: ε = Bℓv, where B = uniform magnetic field, ℓ = length of conductor, v = speed perpendicular to both B⃗ and length."]
  ),
  "26E204-Q25": jeevith(
    "Jeevith II PU Physics · Ch 6, p. 196 (Q28)",
    [img("jv_ch6_solenoid_l_factors", "Jeevith Guide — Self-inductance of solenoid factors", "2 / 2 marks")],
    "(i) Increases · (ii) Remains unchanged",
    [
      "Since L = μ₀μ_r n²Al: (i) Inserting an iron rod (μ_r >> 1) increases self-inductance L greatly.",
      "(ii) L is a geometric property independent of current I, so increasing I leaves L unchanged.",
    ]
  ),
  "H2-2025-Q25": jeevith(
    "Jeevith II PU Physics · Ch 6, pp. 199–200 (Q41–Q42)",
    [img("jv_ch6_ac_gen_5m", "Jeevith Guide — Simple AC generator diagram", "2 / 2 marks")],
    "Labelled AC generator schematic",
    ["Label: field magnets (N–S), rotating armature coil (ABCD), slip rings (R₁, R₂), carbon brushes (B₁, B₂), and external load/galvanometer."],
    { answerDiagramKey: "ch6-ac-generator" }
  ),
  "LX-2025-Q24": kseeb("L = 1.0 H", [
    "Given: ΔI = 0 − 2 = −2 A, Δt = 0.1 s, |ε| = 20 V.",
    "Formula: |ε| = L |ΔI/Δt| ⇒ 20 = L × (2/0.1) = 20L ⇒ L = 1.0 H.",
  ]),
  "X1-2025-Q24": TOPPER_LENZ,
  "A1-2024-Q25": jeevith(
    "Jeevith II PU Physics · Ch 6, pp. 199–200",
    [img("jv_ch6_ac_gen_5m", "Jeevith Guide — AC generator principle & emf expression", "2 / 2 marks")],
    "ε = ε₀ sin(ωt) = NBAω sin(ωt)",
    ["Principle: Electromagnetic induction (Faraday's law). Instantaneous emf: ε = NBAω sin(ωt) = ε₀ sin(ωt)."]
  ),
  "A2-2024-Q25": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q25)",
    [img("t26_q25_motional_emf", "2026 Topper Script — Motional emf expression", "2 / 2 marks")],
    "ε = Bℓv",
    ["ε = Bℓv, where B = magnetic field, ℓ = conductor length, v = speed perpendicular to B⃗."]
  ),
  "A3-2024-Q25": jeevith(
    "Jeevith II PU Physics · Ch 6, pp. 191–192 (Q5–Q7)",
    [img("jv_ch6_flux_def", "Jeevith Guide — Magnetic flux maximum and minimum", "2 / 2 marks")],
    "(a) θ = 0° (φ = BA) · (b) θ = 90° (φ = 0)",
    ["From φ_B = BA cos θ: (a) Maximum when area vector is parallel to B⃗ (θ = 0°, plane perpendicular to B⃗). (b) Minimum (0) when θ = 90° (plane parallel to B⃗)."]
  ),

  "V1-2026-Q33": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q33)",
    [img("t26_q33_inductor_energy", "2026 Topper Script — Magnetic energy stored in inductor", "3 / 3 marks")],
    "U = ½ L I²",
    [
      "Rate of work done against back emf |ε| = L dI/dt is dW/dt = |ε|I = LI dI/dt.",
      "Integrating from 0 to steady current I: U = ∫₀ᴵ LI dI = ½ L I².",
    ],
    {
      secondary: jeevith(
        "Jeevith II PU Physics · Ch 6, p. 198 (Q40)",
        [img("jv_ch6_energy_inductor", "Jeevith Guide — Energy stored in an inductor", "3 / 3 marks")],
        "U = ½ L I²",
        ["Highlight that energy is stored inside the magnetic field inside the inductor coil."]
      ),
    }
  ),
  "26E204-Q33": jeevith(
    "Jeevith II PU Physics · Ch 6, p. 191 (Q2)",
    [img("jv_ch6_coil_magnet", "Jeevith Guide — Coil and bar magnet experiment", "3 / 3 marks")],
    "Relative motion induces current",
    ["Push N-pole toward coil → galvanometer deflects one way; pull away → opposite deflection; hold stationary → zero deflection. Faster motion produces larger deflection."]
  ),
  "H2-2025-Q32": jeevith(
    "Jeevith II PU Physics · Ch 6, p. 192 (Q10–Q12)",
    [img("jv_ch6_faraday_law", "Jeevith Guide — EMI & Faraday's law", "3 / 3 marks")],
    "ε = −N (dφ_B / dt)",
    ["(a) Phenomenon of inducing emf/current in a circuit by changing magnetic flux linked with it. (b) Magnitude of induced emf is directly proportional to time rate of change of magnetic flux linked with the circuit."]
  ),
  "LX-2025-Q33": TOPPER_MOTIONAL_3M,
  "X1-2025-Q33": TOPPER_MOTIONAL_3M,
  "A1-2024-Q35": jeevith(
    "Jeevith II PU Physics · Ch 6, p. 193 (Q13)",
    [img("jv_ch6_lenz_law", "Jeevith Guide — Lenz's law & conservation of energy", "3 / 3 marks")],
    "Mechanical work converts into electrical energy",
    ["When N-pole is pushed into coil, induced current creates N-pole face that repels the magnet. Mechanical work done against this opposing force appears as Joule electrical energy in the coil, conserving energy."]
  ),
  "A2-2024-Q35": jeevith(
    "Jeevith II PU Physics · Ch 6, pp. 199–200 (Q41–Q42)",
    [img("jv_ch6_ac_gen_5m", "Jeevith Guide — AC generator emf derivation", "3 / 3 marks")],
    "ε = NBAω sin(ωt)",
    ["Flux φ = NBA cos(ωt). Differentiating: ε = −dφ/dt = NBAω sin(ωt) = ε₀ sin(ωt)."]
  ),
  "A3-2024-Q35": jeevith(
    "Jeevith II PU Physics · Ch 6, p. 191 (Q2)",
    [img("jv_ch6_coil_magnet", "Jeevith Guide — Coil & magnet EMI experiment", "3 / 3 marks")],
    "Relative motion induces emf",
    ["Explain inward motion, outward motion, rest condition, and reversal of polarity."]
  ),

  // ============================ CHAPTER 7 ============================
  "V1-2026-Q7": T26_MCQ("a) X_L = X_C", "At resonance (X_L = X_C), impedance is minimum (Z = R), phase φ = 0°, so power factor cos φ = 1 (maximum)."),
  "26E204-Q7": kseeb("d) The average power dissipated by the resistor over a complete cycle is zero", ["In a resistor, P_avg = V_rms I_rms = I_rms² R ≠ 0 (always positive)."]),
  "H2-2025-Q7": kseeb("a) Mutual induction", ["A transformer works on mutual induction between primary and secondary windings."]),
  "LX-2025-Q8": kseeb("c) 0", ["In a pure inductor, phase difference φ = π/2 ⇒ power factor cos(π/2) = 0."]),
  "X1-2025-Q7": kseeb("d) may have only resistance or may have a suitable series combination of inductance (L), capacitance (C) and resistance (R)", ["Voltage and current curves peak and cross zero simultaneously (in phase, φ = 0°), which occurs in a pure R circuit or a series LCR circuit at resonance."], "x125-q7-vi-wave"),
  "X1-2025-Q8": kseeb("c) eddy currents", ["Laminating transformer core breaks eddy-current paths and greatly reduces I²R eddy-current heat loss."]),
  "A1-2024-Q8": kseeb("c) L and C", ["Resonance occurs when X_L = X_C, requiring both inductive (L) and capacitive (C) reactance."]),
  "A2-2024-Q8": kseeb("(c) transformer", ["Transformer operates on mutual induction."]),
  "A3-2024-Q8": kseeb("d) Impedance", ["Total opposition offered by a series LCR circuit is called impedance Z."]),

  "V1-2026-Q18": T26_FIB("less than unity", "In a step-down transformer, V_s < V_p ⇒ I_s > I_p, so I_p / I_s < 1 (less than unity)."),
  "26E204-Q18": kseeb("Transformer", ["Transformer operates on mutual induction."]),
  "H2-2025-Q19": kseeb("zero", ["In a pure resistive AC circuit, voltage and current are in phase (φ = 0)."]),
  "LX-2025-Q18": kseeb("greater than", ["In a step-up transformer, N_s > N_p."]),

  "H2-2025-Q26": kseeb("P_avg = V_rms I_rms cos φ", [
    "Expression: P_avg = V_rms I_rms cos φ = V_rms I_rms (R/Z).",
    "V_rms, I_rms = rms voltage & current; cos φ = power factor; R = resistance; Z = impedance.",
  ]),
  "A1-2024-Q26": jeevith(
    "Jeevith II PU Physics · Ch 7, p. 229 (Q54)",
    [img("jv_ch7_transformer_losses", "Jeevith Guide — Energy losses in a transformer", "2 / 2 marks")],
    "Flux leakage, copper loss, eddy currents, hysteresis",
    ["Any two: (1) Flux leakage, (2) Resistance of windings (copper loss), (3) Eddy currents in core, (4) Hysteresis loss."]
  ),
  "A2-2024-Q26": jeevith(
    "Jeevith II PU Physics · Ch 7, p. 223 (Q27)",
    [img("jv_ch7_cap_phase", "Jeevith Guide — Pure capacitor AC current expression", "2 / 2 marks")],
    "i = i_m sin(ωt + π/2)",
    ["For v = v_m sin(ωt), current leads voltage by π/2: i = i_m sin(ωt + π/2), where i_m = v_m/X_C = ωCv_m."]
  ),
  "A3-2024-Q26": jeevith(
    "Jeevith II PU Physics · Ch 7, pp. 219 & 221",
    [
      img("jv_ch7_res_phase", "Jeevith Guide — Pure resistor phase (0°)", "1 / 2 marks"),
      img("jv_ch7_ind_phase", "Jeevith Guide — Pure inductor phase (90°)", "1 / 2 marks"),
    ],
    "(a) cos 0° = 1  ·  (b) cos 90° = 0",
    ["(a) Pure resistive circuit: φ = 0° ⇒ power factor = 1. (b) Pure inductive circuit: φ = 90° ⇒ power factor = 0."]
  ),

  "H2-2025-Q33": kseeb("ω₀ = 1.0 × 10⁶ rad s⁻¹", [
    "Given: R = 100 Ω, L = 1.0 mH = 10⁻³ H, C = 1.0 nF = 10⁻⁹ F.",
    "Resonant angular frequency: ω₀ = 1 / √(LC) = 1 / √(10⁻³ × 10⁻⁹) = 1 / √(10⁻¹²) = 1.0 × 10⁶ rad s⁻¹.",
  ], undefined, kseeb("Linear frequency check: f₀ = 159.15 kHz", [
    "f₀ = ω₀ / (2π) = 10⁶ / (2π) ≈ 159.15 kHz; check X_L = ω₀L = 1000 Ω = X_C = 1/(ω₀C).",
  ])),

  "V1-2026-Q44": topper(
    "2026_33_1.pdf — V1-2026 Topper Script (Q44)",
    [
      img("t26_q44_lr_ac_p1", "2026 Topper Script — Series LR circuit inductance (p.1)", "3 / 5 marks"),
      img("t26_q44_lr_ac_p2", "2026 Topper Script — LR circuit completion (p.2)", "2 / 5 marks"),
    ],
    "L = 0.276 H",
    [
      "Given: V = 200 V, f = 50 Hz, I = 2 A, φ = π/3 (60°).",
      "Impedance: Z = V/I = 200/2 = 100 Ω.",
      "Inductive reactance: X_L = Z sin φ = 100 sin 60° = 50√3 = 86.60 Ω.",
      "L = X_L / (2πf) = 86.60 / (100π) = 0.2757 H ≈ 0.276 H.",
    ],
    {
      secondary: kseeb("R = 50 Ω, X_L = 86.60 Ω ⇒ L = 0.276 H", [
        "R = Z cos 60° = 50 Ω; tan 60° = X_L / R ⇒ X_L = 50√3 Ω.",
        "L = 50√3 / (100π) = √3 / (2π) = 0.2757 H.",
      ]),
    }
  ),
  "26E204-Q44": kseeb(
    "(i) f₀ = 79.6 Hz;  (ii) Z = 20 Ω, I₀ = 15.56 A",
    [
      "Given: L = 0.5 H, C = 8 μF = 8×10⁻⁶ F, R = 20 Ω, V_rms = 220 V.",
      "(i) f₀ = 1 / [2π√(LC)] = 1 / [2π√(0.5 × 8×10⁻⁶)] = 1 / [2π × 2×10⁻³] = 79.58 Hz.",
      "(ii) At resonance X_L = X_C ⇒ Z = R = 20 Ω.",
      "Amplitude (peak) current: I₀ = √2 V_rms / R = (1.414 × 220)/20 = 15.56 A.",
    ]
  ),
  "LX-2025-Q44": kseeb(
    "(i) Z = 104.7 Ω;  (ii) I = 2.10 A",
    [
      "Given: R = 100 Ω, L = 0.2 H, C = 100 μF = 10⁻⁴ F, V = 220 V, f = 50 Hz.",
      "X_L = 2πfL = 100π(0.2) = 62.83 Ω; X_C = 1/(2πfC) = 1/(100π × 10⁻⁴) = 31.83 Ω.",
      "(i) Z = √[R² + (X_L − X_C)²] = √[100² + (31.00)²] = √10961 = 104.7 Ω.",
      "(ii) I = V/Z = 220 / 104.7 = 2.10 A.",
    ]
  ),
  "X1-2025-Q44": kseeb(
    "(a) C = 20.26 μF;  (b) V_L = 314.2 V",
    [
      "Given: L = 0.5 H, R = 100 Ω, V = 200 V, f = 50 Hz.",
      "(a) At resonance X_L = X_C: C = 1 / [(2πf)² L] = 1 / [(100π)² × 0.5] = 2.026 × 10⁻⁵ F = 20.26 μF.",
      "(b) At resonance Z = R = 100 Ω ⇒ I = V/R = 200/100 = 2 A.",
      "X_L = 2πfL = 157.08 Ω ⇒ V_L = I X_L = 2 × 157.08 = 314.16 V.",
    ]
  ),
  "A1-2024-Q47": kseeb(
    "(a) Z = 7.13 Ω;  (b) cos φ = 0.841",
    [
      "Given: V = 250 V, f = 50 Hz, R = 6 Ω, L = 25 mH = 0.025 H, C = 796 μF = 796×10⁻⁶ F.",
      "X_L = 2π(50)(0.025) = 7.854 Ω; X_C = 1/[2π(50)(796×10⁻⁶)] = 3.999 Ω ≈ 4.0 Ω.",
      "(a) Z = √[6² + (7.854 − 3.999)²] = √(36 + 14.86) = 7.132 Ω.",
      "(b) Power factor: cos φ = R/Z = 6 / 7.132 = 0.841 (lagging).",
    ]
  ),
  "A2-2024-Q47": kseeb(
    "(a) Z = 5.00 Ω;  (b) I_rms = 2.00 A;  (c) φ = 53.2° (lagging)",
    [
      "Given: V_rms = 10 V, f = 50 Hz, R = 3 Ω, L = 12.75 mH = 0.01275 H.",
      "X_L = 2π(50)(0.01275) = 4.006 Ω ≈ 4.0 Ω.",
      "(a) Z = √(R² + X_L²) = √(9 + 16.04) = 5.004 Ω ≈ 5.0 Ω.",
      "(b) I_rms = V_rms/Z = 10 / 5.004 = 1.998 A ≈ 2.0 A.",
      "(c) φ = tan⁻¹(X_L/R) = tan⁻¹(4.006/3) = 53.17° (current lags voltage by 53.2°).",
    ]
  ),
  "A3-2024-Q47": kseeb(
    "(a) f₀ = 35.34 Hz;  (b) I_res = 22 A",
    [
      "Given: V = 220 V, R = 10 Ω, L = 25.48 mH = 0.02548 H, C = 796 μF = 796×10⁻⁶ F.",
      "(a) Resonant frequency: f₀ = 1 / [2π√(LC)] = 1 / [2π√(0.02548 × 796×10⁻⁶)] = 35.34 Hz.",
      "(b) At resonance Z = R = 10 Ω ⇒ current at resonance I_res = V/R = 220/10 = 22 A.",
    ]
  ),
};
