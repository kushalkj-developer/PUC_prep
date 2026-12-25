import type { PhysicsAnswer } from "./types";

const TOPPER_FIELD_LINES: PhysicsAnswer = {
  sourceType: "topper",
  sourceRef: "Mar 2025 Topper Booklet 1, p. 7 (3/3 Marks)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch1_field_lines.jpg",
      caption: "Evaluated 70/70 topper script — Properties of electric field lines (3/3)",
      marksCovered: "3 / 3 marks",
    },
  ],
  steps: [
    "Electric field lines start from a positive charge and terminate on a negative charge (or at infinity).",
    "They form continuous open curves in a charge-free region and never form closed loops.",
    "Two electric field lines never intersect each other (otherwise the field would have two directions at that point).",
    "The tangent drawn at any point on a field line gives the direction of the electric field at that point.",
  ],
};

const JEEVITH_GAUSS_WIRE: PhysicsAnswer = {
  sourceType: "jeevith-plus-kseeb",
  sourceRef: "Jeevith II PU Physics, Ch 1, pp. 22–23",
  croppedImages: [
    {
      src: "/assets/physics-answers/jeevith_ch1_gauss_wire.jpg",
      caption: "Jeevith guide — Cylindrical Gaussian surface & derivation for infinite straight wire",
      marksCovered: "4 / 5 marks",
    },
  ],
  steps: [
    "Consider an infinitely long straight wire with uniform linear charge density λ.",
    "Imagine a coaxial cylindrical Gaussian surface of radius r and length l.",
    "Flux through end faces: φ₁ = φ₂ = E·dS cos 90° = 0.",
    "Flux through curved surface: φ₃ = E(2πrl). Total flux φ = E(2πrl).",
    "By Gauss's law: φ = q/ε₀ = λl/ε₀ ⇒ E = λ / (2πε₀r). Vector form: E⃗ = [λ / (2πε₀r)] r̂.",
  ],
  additionalLabel: "Additional Point (KSEEB Scheme — 1 Mark Statement)",
  additionalPoints: [
    "State Gauss's law explicitly: The total electric flux through any closed surface in vacuum is equal to 1/ε₀ times the net charge enclosed by the surface (φ = q/ε₀).",
  ],
};

const TOPPER_CAP_PARALLEL: PhysicsAnswer = {
  sourceType: "topper",
  sourceRef: "Mar 2025 Topper Booklet 1, pp. 7–8 (3/3 Marks)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch2_cap_parallel.jpg",
      caption: "Evaluated 70/70 topper script — Effective capacitance in parallel (3/3)",
      marksCovered: "3 / 3 marks",
    },
  ],
  steps: [
    "In parallel combination, potential difference V is the same across both capacitors: Q = Q₁ + Q₂.",
    "Using Q₁ = C₁V, Q₂ = C₂V and Q = C_p V ⇒ C_p V = C₁V + C₂V ⇒ C_p = C₁ + C₂.",
  ],
};

const TOPPER_POTENTIAL_PT: PhysicsAnswer = {
  sourceType: "topper",
  sourceRef: "Mar 2025 Topper Booklet 2, p. 9 (5/5 Marks)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch2_potential_pt.jpg",
      caption: "Evaluated 70/70 topper script — Electric potential due to a point charge (5/5)",
      marksCovered: "5 / 5 marks",
    },
  ],
  steps: [
    "Electrostatic force on unit positive test charge at distance x: F = (1/4πε₀)(q/x²).",
    "Small work done moving it through dx against the field: dW = −F dx.",
    "Integrating from ∞ to r: V = −∫(∞→r) (q/4πε₀x²) dx = [q / (4πε₀x)]∞ʳ = (1/4πε₀)(q/r).",
  ],
};

const TOPPER_OHMS_LIMITS: PhysicsAnswer = {
  sourceType: "topper",
  sourceRef: "Mar 2025 Topper Booklet 2, p. 22 (2/2 Marks)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch3_ohms_limits.jpg",
      caption: "Evaluated 70/70 topper script — Limitations of Ohm's law with I–V graphs (2/2)",
      marksCovered: "2 / 2 marks",
    },
  ],
  steps: [
    "Does not hold for non-ohmic devices such as p-n junction diodes (V–I relation is non-linear and depends on the sign of V).",
    "Does not hold when V–I relation is not unique (e.g., GaAs shows negative differential resistance).",
    "Fails at very high currents/temperatures because resistance increases with heating.",
  ],
};

const JEEVITH_CONDUCTIVITY: PhysicsAnswer = {
  sourceType: "jeevith-plus-kseeb",
  sourceRef: "Jeevith II PU Physics, Ch 3, p. 56 (printed p. 101)",
  croppedImages: [
    {
      src: "/assets/physics-answers/jeevith_ch3_conductivity.jpg",
      caption: "Jeevith guide — Derivation of conductivity σ = ne²τ/m",
      marksCovered: "4 / 5 marks",
    },
  ],
  steps: [
    "Drift velocity magnitude: v_d = eEτ/m.",
    "Current in conductor: I = neAv_d = ne²AEτ/m.",
    "Current density: J = I/A = (ne²τ/m)E. Comparing with Ohm's law J = σE gives σ = ne²τ/m.",
  ],
  additionalLabel: "Additional Note (KSEEB Scheme — 1 Mark)",
  additionalPoints: [
    "Define each symbol clearly: n = free electron number density, e = charge of electron, τ = relaxation time, m = mass of electron. Note: the printed fraction denominator 'A' in step (1) of the guide cancels with A in the numerator and should read m (σ = ne²τ/m).",
  ],
};

const TOPPER_WHEATSTONE: PhysicsAnswer = {
  sourceType: "topper",
  sourceRef: "Mar 2025 Topper Booklet 1, pp. 13–14 (5/5 Marks)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch3_wheatstone.jpg",
      caption: "Evaluated 70/70 topper script — Wheatstone bridge circuit & balance derivation (5/5)",
      marksCovered: "5 / 5 marks",
    },
  ],
  steps: [
    "Apply Kirchhoff's junction rule at B and D: I₁ = I_g + I₄ and I₃ = I_g + I₂.",
    "Apply loop rule to ABDA and CBDC: −I₁P − I_gG + I₂R = 0 and I₄Q − I_gG − I₃S = 0.",
    "At balance (I_g = 0): I₁ = I₄, I₃ = I₂, I₁P = I₂R and I₄Q = I₃S. Dividing gives P/Q = R/S.",
  ],
};

const TOPPER_LORENTZ: PhysicsAnswer = {
  sourceType: "topper",
  sourceRef: "Mar 2025 Topper Booklet 1, p. 5 (2/2 Marks)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch4_lorentz.jpg",
      caption: "Evaluated 70/70 topper script — Lorentz force definition & vector form",
      marksCovered: "2 / 2 marks",
    },
  ],
  steps: [
    "Lorentz force is the net force experienced by a charge q moving with velocity v⃗ in combined electric (E⃗) and magnetic (B⃗) fields.",
    "Expression: F⃗ = F⃗_e + F⃗_m = q(E⃗ + v⃗ × B⃗).",
    "Symbols: q = charge, v⃗ = velocity, E⃗ = electric field, B⃗ = magnetic field.",
  ],
};

const TOPPER_GALV_VOLTMETER: PhysicsAnswer = {
  sourceType: "topper",
  sourceRef: "Mar 2025 Topper Booklet 1, p. 9 (3/3 Marks)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch4_galv_voltmeter.jpg",
      caption: "Evaluated 70/70 topper script — Galvanometer to voltmeter diagram & formula (3/3)",
      marksCovered: "3 / 3 marks",
    },
  ],
  steps: [
    "Connect a suitable high resistance R in series with the galvanometer of resistance G.",
    "Full-scale voltage: V = I_g(R + G) ⇒ R = (V/I_g) − G.",
    "An ideal voltmeter has infinite resistance.",
  ],
};

const TOPPER_PARALLEL_WIRES_CASE1: PhysicsAnswer = {
  sourceType: "topper-plus-kseeb",
  sourceRef: "Mar 2025 Topper Booklet 1, pp. 26–27 (4/5 Marks — Case 1 Partial)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch4_parallel_wires_case1.jpg",
      caption: "Evaluated topper script (marked 4/5 — evaluator noted missing magnetic field vector label)",
      marksCovered: "4 / 5 marks",
    },
  ],
  steps: [
    "Magnetic field at wire Y due to current I₁ in wire X: B₁ = μ₀I₁/(2πd).",
    "Force on length l of Y carrying I₂: F₂₁ = B₁I₂l = μ₀I₁I₂l/(2πd). Force per unit length: f = F/l = μ₀I₁I₂/(2πd).",
    "Definition of ampere: That steady current which, maintained in two infinitely long parallel conductors 1 m apart in vacuum, produces a force of 2 × 10⁻⁷ N m⁻¹ between them.",
  ],
  additionalLabel: "Additional Point (KSEEB Scheme — Remaining 1 Mark)",
  additionalPoints: [
    "Explicitly show the magnetic field direction using right-hand thumb rule: B₁ points into the page (⊗) at wire Y and B₂ points out of the page (⊙) at wire X. By Fleming's left-hand rule, parallel currents attract and antiparallel currents repel.",
  ],
  answerDiagramKey: "ch4-parallel-wires",
};

const JEEVITH_BIOT_SAVART: PhysicsAnswer = {
  sourceType: "jeevith",
  sourceRef: "Jeevith II PU Physics, Ch 4, p. 77 (printed p. 138)",
  croppedImages: [
    {
      src: "/assets/physics-answers/jeevith_ch4_biot_savart.jpg",
      caption: "Jeevith guide — Biot-Savart law diagram, derivation & vector form",
      marksCovered: "3 / 3 marks",
    },
  ],
  steps: [
    "dB ∝ I dl sinθ / r² ⇒ dB = (μ₀/4π)(I dl sinθ / r²).",
    "Vector form: dB⃗ = (μ₀/4π) [I (dl⃗ × r̂) / r²] = (μ₀/4π) [I (dl⃗ × r⃗) / r³].",
    "μ₀ = 4π × 10⁻⁷ T m A⁻¹ is the permeability of free space.",
  ],
};

const JEEVITH_CIRCULAR_ORBIT: PhysicsAnswer = {
  sourceType: "jeevith",
  sourceRef: "Jeevith II PU Physics, Ch 4, p. 76 (printed p. 137)",
  croppedImages: [
    {
      src: "/assets/physics-answers/jeevith_ch4_circular_orbit.jpg",
      caption: "Jeevith guide — Radius & angular frequency of charged particle in uniform B-field",
      marksCovered: "3 / 3 marks",
    },
  ],
  steps: [
    "Centripetal force = magnetic Lorentz force: mv²/r = qvB ⇒ r = mv/(qB).",
    "Angular frequency: ω = v/r = qB/m. Linear frequency: f = qB/(2πm), independent of speed and radius.",
  ],
};

const TOPPER_MAG_TERMS: PhysicsAnswer = {
  sourceType: "topper",
  sourceRef: "Mar 2025 Topper Booklet 1, p. 25 (3/3 Marks)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch5_mag_terms.jpg",
      caption: "Evaluated 70/70 topper script — Magnetisation, permeability & susceptibility (3/3)",
      marksCovered: "3 / 3 marks",
    },
  ],
  steps: [
    "Magnetisation (M): Net magnetic dipole moment acquired per unit volume of a sample, M = m_net / V (SI unit: A m⁻¹).",
    "Relation with magnetic intensity H: M = χ H, where χ is magnetic susceptibility (dimensionless).",
  ],
};

const TOPPER_LENZ_LAW: PhysicsAnswer = {
  sourceType: "topper",
  sourceRef: "Mar 2025 Topper Booklet 1, p. 6 (2/2 Marks)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch6_lenz_law.jpg",
      caption: "Evaluated 70/70 topper script — Lenz's law & significance (2/2)",
      marksCovered: "2 / 2 marks",
    },
  ],
  steps: [
    "Lenz's law: The polarity of induced emf is such that it tends to produce a current which opposes the change in magnetic flux that produced it.",
    "Significance: It gives the polarity/direction of induced emf and is a consequence of the law of conservation of energy.",
  ],
};

const TOPPER_MOTIONAL_EMF: PhysicsAnswer = {
  sourceType: "topper",
  sourceRef: "Mar 2025 Topper Booklet 2, p. 21 (3/3 Marks)",
  croppedImages: [
    {
      src: "/assets/physics-answers/topper_ch6_motional_emf.jpg",
      caption: "Evaluated 70/70 topper script — Motional emf e = Blv derivation (3/3)",
      marksCovered: "3 / 3 marks",
    },
  ],
  steps: [
    "Consider a conducting rod of length l moving with velocity v perpendicular to a uniform magnetic field B.",
    "Magnetic Lorentz force on free charge q: F = qvB.",
    "Work done moving charge along length l: W = qvBl ⇒ induced emf ε = W/q = Blv (equivalently ε = −dφ_B/dt = Blv).",
  ],
};

const kseeb = (finalAnswer: string, steps: string[], answerDiagramKey?: string): PhysicsAnswer => ({
  sourceType: "kseeb-expert",
  sourceRef: "KSEEB Scheme of Evaluation (Expert Solution)",
  finalAnswer,
  steps,
  ...(answerDiagramKey ? { answerDiagramKey } : {}),
});

export const ANSWERS_PART_1: Record<string, PhysicsAnswer> = {
  // ======================= CHAPTER 1 (52) =======================
  "26-M1-Q1": kseeb("(c) −q/6", ["By Gauss's law, φ = q_enc / ε₀.", "Given φ = −q/(6ε₀) ⇒ q_enc = −q/6."]),
  "25-M1-Q1": kseeb("(c) −q/6", ["By Gauss's law, φ = q_enc / ε₀ = −q/(6ε₀) ⇒ q_enc = −q/6."]),
  "26-M2-Q1": kseeb("(b) (n₁ − n₂)e", ["Each proton carries +e and each electron carries −e.", "Net charge Q = n₁(+e) + n₂(−e) = (n₁ − n₂)e."]),
  "25-M2-Q1": kseeb("(b) (n₁ − n₂)e", ["Net charge Q = n₁e − n₂e = (n₁ − n₂)e."]),
  "26-M3-Q1": kseeb("(b) attractive, repulsive", ["Unlike charges attract each other and like charges repel each other."]),
  "25-M3-Q1": kseeb("(b) attractive, repulsive", ["Unlike charges attract and like charges repel."]),
  "26-M4-Q1": kseeb("(a) −1 C", ["Adding electrons makes the body negatively charged.", "q = −ne = −6.25 × 10¹⁸ × 1.6 × 10⁻¹⁹ = −1 C."]),
  "26-M5-Q1": kseeb("(b) [ML³T⁻³A⁻¹]", ["φ_E = E · A = (F/q) · A = [MLT⁻² / (AT)][L²] = [ML³T⁻³A⁻¹]."]),
  "M1-25-Q1": kseeb("(d) Mass of the charges", ["Coulomb force F = k q₁q₂ / (ε_r r²) depends on charges, separation, and medium — not mass."]),
  "E1-25-Q1": kseeb("(b) q/ε₀", ["Gauss's law in electrostatics: φ = ∮ E⃗·dS⃗ = q/ε₀."]),
  "24-M1-Q1": kseeb("(C) coulomb", ["The SI unit of electric charge is the coulomb (C)."]),
  "24-M2-Q1": kseeb("(C) Gauss's law in electrostatics", ["φ = q_enc / ε₀ is the statement of Gauss's law in electrostatics."]),
  "24-M3-Q1": kseeb("(B) C m⁻²", ["Surface charge density σ = q / A, so SI unit is C m⁻²."]),
  // Ch 1 FIB (1)
  "24-M3-Q16": kseeb("additivity / quantisation / conservation", ["Any one basic property of electric charge: additivity, quantisation, or conservation of charge."]),
  // Ch 1 2M (12)
  "26-M1-Q21": kseeb("E⃗ = lim(q₀→0) F⃗/q₀", ["Electric field at a point is the electrostatic force experienced per unit positive test charge placed at that point (1 mark).", "Source charge: The charge that produces the electric field (1 mark)."]),
  "25-M1-Q21": kseeb("E⃗ = lim(q₀→0) F⃗/q₀", ["Electric field at a point is the force experienced per unit positive test charge placed at that point (1 mark).", "Source charge: The charge producing the electric field (1 mark)."]),
  "26-M2-Q21": kseeb("See neat labeled field-line diagram", ["(a) Positive point charge: straight radial lines directed outward (1 mark).", "(b) Electric dipole: curved lines starting on +q and ending on −q (1 mark)."], "ch1-field-lines"),
  "25-M2-Q21": kseeb("See neat labeled field-line diagram", ["(a) Positive point charge: radial outward lines (1 mark).", "(b) Electric dipole: lines originating from +q and terminating on −q (1 mark)."], "ch1-field-lines"),
  "26-M3-Q21": kseeb("φ_E = E⃗·ΔS⃗ · SI unit: N m² C⁻¹ (or V m)", ["Electric flux through an area element is the dot product of electric field and area vector: Δφ_E = E⃗·ΔS⃗ = E ΔS cosθ (1 mark).", "SI unit: N m² C⁻¹ (or volt metre, V m) (1 mark)."]),
  "25-M3-Q21": kseeb("φ_E = E⃗·ΔS⃗ · SI unit: N m² C⁻¹ (or V m)", ["Electric flux is the dot product of electric field and area vector: Δφ_E = E ΔS cosθ (1 mark).", "SI unit: N m² C⁻¹ or V m (1 mark)."]),
  "26-M4-Q21": kseeb("λ = dq/dl · SI unit: C m⁻¹", ["Linear charge density is the charge per unit length of a linear conductor: λ = Δq/Δl (1 mark).", "SI unit: C m⁻¹ (1 mark)."]),
  "26-M5-Q21": kseeb("Magnitude of charge, distance, and medium", ["Any two: (i) magnitude of the point source charge (E ∝ q), (ii) distance of the point from the charge (E ∝ 1/r²), (iii) dielectric medium between them (1+1 marks)."]),
  "M1-25-Q21": kseeb("q = ±ne", ["All free charges are integral multiples of the elementary charge e = 1.6 × 10⁻¹⁹ C (1 mark).", "Formula: q = ±ne, where n = 1, 2, 3, … (1 mark)."]),
  "E1-25-Q21": kseeb("F⃗₁₂ = (1/4πε₀)(q₁q₂/r₁₂²) r̂₁₂", ["Statement: Electrostatic force between two stationary point charges is directly proportional to product of their magnitudes and inversely proportional to square of separation along the joining line (1 mark).", "Vector form: F⃗₂₁ = (1/4πε₀)(q₁q₂/r₂₁²) r̂₂₁ (1 mark)."]),
  "24-M1-Q21": kseeb("∮ E⃗·dS⃗ = q/ε₀", ["The total electric flux through any closed surface in vacuum equals 1/ε₀ times the net charge enclosed by the surface (1 mark).", "Formula: φ = q/ε₀ (1 mark)."]),
  "24-M2-Q21": kseeb("Q = q₁ + q₂ + … + q_n", ["The total charge of an isolated system is the algebraic sum of all individual charges present in the system, taking their signs (+ or −) into account (2 marks)."]),
  // Ch 1 3M (13)
  "26-M1-Q29": kseeb("τ = pE sinθ  (τ⃗ = p⃗ × E⃗)", ["Consider dipole of charges +q, −q separated by 2a at angle θ with uniform E⃗. Forces +qE⃗ and −qE⃗ form a couple (net force = 0) (1 mark).", "Torque = force × perpendicular distance = qE × (2a sinθ) (1 mark).", "Since p = 2qa: τ = pE sinθ; vector form τ⃗ = p⃗ × E⃗ (1 mark)."]),
  "25-M1-Q29": kseeb("τ = pE sinθ  (τ⃗ = p⃗ × E⃗)", ["Forces +qE⃗ and −qE⃗ form a couple with perpendicular arm 2a sinθ.", "τ = qE(2a sinθ) = pE sinθ ⇒ τ⃗ = p⃗ × E⃗."]),
  "24-M3-Q29": kseeb("τ = pE sinθ  (τ⃗ = p⃗ × E⃗)", ["Forces +qE⃗ and −qE⃗ act oppositely at separation 2a sinθ.", "τ = qE(2a sinθ) = pE sinθ ⇒ τ⃗ = p⃗ × E⃗."]),
  "26-M2-Q29": kseeb("1 C = charge producing 9 × 10⁹ N force at 1 m", ["Vector form: F⃗₂₁ = (1/4πε₀)(q₁q₂/r₂₁²) r̂₂₁ (1 mark).", "Explanation of q₁, q₂, r₂₁, r̂₂₁, ε₀ (1 mark).", "1 coulomb: charge that repels an equal charge at 1 m in vacuum with force 9 × 10⁹ N (1 mark)."]),
  "25-M2-Q29": kseeb("1 C = charge producing 9 × 10⁹ N force at 1 m", ["F⃗₂₁ = (1/4πε₀)(q₁q₂/r₂₁²) r̂₂₁ with all symbols explained.", "Define 1 C using F = 9 × 10⁹ N at r = 1 m in vacuum."]),
  "26-M3-Q29": kseeb("E = λ / (2πε₀r)", ["Linear charge density λ = q/l (1 mark).", "Expression: E = λ / (2πε₀r) (1 mark).", "Terms: λ = linear charge density, r = perpendicular distance from wire, ε₀ = permittivity of free space (1 mark)."]),
  "25-M3-Q29": kseeb("E = λ / (2πε₀r)", ["λ = q/l; E = λ/(2πε₀r), explaining λ, r, and ε₀."]),
  "26-M4-Q29": kseeb("φ = q / ε₀", ["Take a spherical Gaussian surface of radius r centred at +q. E = q/(4πε₀r²) is everywhere radial and parallel to dS⃗ (θ = 0°) (1 mark).", "Δφ = E ΔS cos 0° = [q/(4πε₀r²)] ΔS (1 mark).", "Summing over the sphere (ΣΔS = 4πr²): φ = q/ε₀ (1 mark)."]),
  "26-M5-Q29": TOPPER_FIELD_LINES,
  "M1-25-Q29": TOPPER_FIELD_LINES,
  "24-M1-Q29": TOPPER_FIELD_LINES,
  "E1-25-Q29": kseeb("Additivity, Conservation, Quantisation", ["Additivity: Q_total = Σq_i (algebraic sum) (1 mark).", "Conservation: Total charge of an isolated system remains constant (1 mark).", "Quantisation: q = ±ne where e = 1.6 × 10⁻¹⁹ C (1 mark)."]),
  "24-M2-Q29": kseeb("p = q(2a), direction from −q to +q", ["Electric dipole: A pair of equal and opposite point charges separated by a small distance 2a (1 mark).", "Dipole moment: Product of magnitude of one charge and separation between them, p = q(2a) (1 mark).", "Direction: From negative charge (−q) to positive charge (+q) along the dipole axis (1 mark)."]),
  // Ch 1 5M Der (7)
  "26-M2-Q37": kseeb("E_out = q/(4πε₀r²);  E_surface = q/(4πε₀R²)", ["Consider a thin spherical shell of radius R carrying uniform charge q. Take a concentric spherical Gaussian surface of radius r > R.", "Flux through sphere: φ = ∮ E·dS = E(4πr²).", "By Gauss's law: φ = q/ε₀ ⇒ E(4πr²) = q/ε₀ ⇒ E_out = (1/4πε₀)(q/r²).", "At the surface (r = R): E_surface = (1/4πε₀)(q/R²) = σ/ε₀ (inside shell E = 0)."]),
  "25-M2-Q37": kseeb("E_out = q/(4πε₀r²);  E_surface = q/(4πε₀R²)", ["Same concentric Gaussian sphere derivation for r > R giving E = q/(4πε₀r²).", "On surface r = R: E_surface = q/(4πε₀R²) = σ/ε₀."]),
  "26-M3-Q37": kseeb("E_axial = (1/4πε₀) · 2p / r³  (for r >> a)", ["Diagram of dipole (−q at A, +q at B, centre O, axial point P at distance r).", "E₊ = (1/4πε₀) q/(r−a)² along BP; E₋ = (1/4πε₀) q/(r+a)² along PA.", "E_net = E₊ − E₋ = (q/4πε₀) · 4ar / (r² − a²)² = (1/4πε₀) · 2pr / (r² − a²)².", "For a short dipole (r >> a): E_axial = (1/4πε₀)(2p/r³) along p⃗."], "ch1-dipole-axial"),
  "25-M3-Q37": kseeb("E_axial = (1/4πε₀) · 2p / r³  (for r >> a)", ["Net axial field E = (q/4πε₀)[1/(r−a)² − 1/(r+a)²] = (1/4πε₀)·2pr/(r²−a²)².", "For r >> a: E_axial = (1/4πε₀)(2p/r³) along p⃗."], "ch1-dipole-axial"),
  "24-M1-Q37": kseeb("E_axial = (1/4πε₀) · 2p / r³  (for r >> a)", ["E₊ − E₋ = (q/4πε₀)·4ar/(r²−a²)² = (1/4πε₀)·2pr/(r²−a²)².", "For r >> a: E_axial = (1/4πε₀)(2p/r³)."], "ch1-dipole-axial"),
  "26-M5-Q37": JEEVITH_GAUSS_WIRE,
  "24-M3-Q37": JEEVITH_GAUSS_WIRE,
  // Ch 1 5M Num (6)
  "26-M1-Q42": kseeb("q = 8 nC;  q_new = 16 nC", ["Given: R = 0.1 m, r = 0.2 m, E = 1.8 × 10³ N C⁻¹.", "E = (1/4πε₀)(q/r²) ⇒ q = (1.8 × 10³ × 0.04)/(9 × 10⁹) = 8 × 10⁻⁹ C = 8 nC.", "Removing n = 5 × 10¹⁰ electrons adds Δq = +ne = 5 × 10¹⁰ × 1.6 × 10⁻¹⁹ = +8 × 10⁻⁹ C.", "New charge q' = 8 nC + 8 nC = 16 nC (1.6 × 10⁻⁸ C)."]),
  "25-M1-Q42": kseeb("q = 8 nC;  q_new = 16 nC", ["q = Er²/k = (1.8 × 10³ × 0.04)/(9 × 10⁹) = 8 × 10⁻⁹ C = 8 nC.", "Δq = ne = 5 × 10¹⁰ × 1.6 × 10⁻¹⁹ = +8 nC ⇒ q_new = 16 nC."]),
  "26-M4-Q42": kseeb("T = 8.80 × 10⁻⁴ N;  θ ≈ 27.0° (with g = 9.8 m s⁻²)", ["m = 80 mg = 8 × 10⁻⁵ kg ⇒ mg = 8 × 10⁻⁵ × 9.8 = 7.84 × 10⁻⁴ N.", "Horizontal electric force: qE = 2 × 10⁻⁸ × 20,000 = 4 × 10⁻⁴ N.", "T = √[(mg)² + (qE)²] = √[(7.84)² + 4²] × 10⁻⁴ = 8.80 × 10⁻⁴ N (8.94 × 10⁻⁴ N if g = 10).", "tanθ = qE/(mg) = 4/7.84 = 0.5102 ⇒ θ = tan⁻¹(0.5102) ≈ 27.0° (26.6° if g = 10)."]),
  "M1-25-Q42": kseeb("E_res = 4.68 × 10³ N C⁻¹;  F = 9.35 N", ["r = 0.1 m, q = 3 × 10⁻⁹ C. E_X = E_Y = kq/r² = (9 × 10⁹ × 3 × 10⁻⁹)/0.01 = 2700 N C⁻¹.", "Angle between E_X and E_Y at Z is 60° ⇒ E_res = √3 E_X = 2700√3 = 4676.5 N C⁻¹ (along angle bisector away from XY).", "Force on +2 mC = 2 × 10⁻³ C: F = q_Z E_res = 2 × 10⁻³ × 4676.5 = 9.35 N."]),
  "E1-25-Q42": kseeb("E_mid = 5.4 × 10⁶ N C⁻¹ (toward B);  F = 8.1 × 10⁻³ N (toward A)", ["r = AO = OB = 10 cm = 0.1 m. E_A = E_B = (9 × 10⁹ × 3 × 10⁻⁶)/0.01 = 2.7 × 10⁶ N C⁻¹ (both directed toward B).", "(a) E_mid = E_A + E_B = 5.4 × 10⁶ N C⁻¹ along OB.", "(b) F = q_0 E_mid = 1.5 × 10⁻⁹ × 5.4 × 10⁶ = 8.1 × 10⁻³ N along OA (opposite to E)."]),
  "24-M2-Q42": kseeb("E₁ = 3.6 × 10³ N C⁻¹ (toward A);  E₂ = 0", ["Midpoint O: r = 0.1 m. E_A = (9 × 10⁹ × 4 × 10⁻⁹)/0.01 = 3600 N C⁻¹ (toward B); E_B = (9 × 10⁹ × 8 × 10⁻⁹)/0.01 = 7200 N C⁻¹ (toward A).", "Resultant E₁ = 7200 − 3600 = 3600 N C⁻¹ toward A.", "If +4 nC is replaced by +8 nC: equal and opposite fields cancel ⇒ E₂ = 0."]),

  // ======================= CHAPTER 2 (52) =======================
  "26-M1-Q2": kseeb("(b) V = V₁ + V₂", ["In parallel, potential difference across each capacitor is equal (V = V₁ = V₂), not added."]),
  "25-M1-Q2": kseeb("(b) V = V₁ + V₂", ["In parallel connection, V = V₁ = V₂; charges add (Q = Q₁ + Q₂)."]),
  "26-M2-Q2": kseeb("(a) 1/distance", ["V = (1/4πε₀)(q/r), so V ∝ 1/r."]),
  "25-M2-Q2": kseeb("(a) 1/distance", ["V ∝ 1/r for a point charge."]),
  "26-M3-Q2": kseeb("(c) 20 V", ["Inside a charged conducting spherical shell, E = 0 so potential is constant and equals surface potential (20 V)."]),
  "25-M3-Q2": kseeb("(c) 20 V", ["Potential is constant throughout the interior of a charged spherical shell: V_centre = V_surface = 20 V."]),
  "26-M4-Q2": kseeb("(b) V_A ≠ 0 and V_B = 0", ["Axial potential V_A = ±p/(4πε₀r²) ≠ 0; equatorial potential V_B = 0 (θ = 90°)."]),
  "26-M5-Q2": kseeb("(a) both the statements are correct", ["In electrostatic equilibrium, E = 0 inside a conductor and E⃗ is normal to its surface."]),
  "M1-25-Q2": kseeb("(a) Zero", ["In the equatorial plane θ = 90°, cos 90° = 0 ⇒ V = 0."]),
  "E1-25-Q2": kseeb("(a) Electric polarisation", ["Induced/aligned dipole moment per unit volume of a dielectric is electric polarisation (P⃗)."]),
  "24-M1-Q2": kseeb("(A) 90°", ["Electric field lines are always perpendicular (90°) to equipotential surfaces."]),
  "24-M2-Q2": kseeb("(D) negative and it varies as 1/r", ["V = (1/4πε₀)(−q/r) is negative and inversely proportional to distance r."]),
  "24-M3-Q2": kseeb("(C) E ≠ 0, V = 0", ["On the equatorial plane of a dipole, V = 0 but E = p/(4πε₀r³) ≠ 0."]),
  "24-M3-Q3": kseeb("(B) is quadrupled", ["Energy U = ½ CV² ∝ V². Doubling V makes U four times (quadrupled)."]),
  // Ch 2 FIB (2)
  "E1-25-Q16": kseeb("normal / perpendicular", ["At the surface of a charged conductor, the electrostatic field must be normal (perpendicular) to the surface."]),
  "24-M1-Q16": kseeb("polar", ["A molecule possessing a permanent electric dipole moment (e.g., H₂O, HCl) is called a polar molecule."]),
  // Ch 2 2M (10)
  "26-M1-Q22": kseeb("U = (1/4πε₀)(q₁q₂/r) > 0", ["Work must be done by an external agent against the repulsive force to bring two like charges from ∞ to separation r; hence potential energy U > 0."]),
  "25-M1-Q22": kseeb("U = (1/4πε₀)(q₁q₂/r) > 0", ["Since q₁q₂ > 0 for like charges, U = kq₁q₂/r is positive (work done against repulsion)."]),
  "26-M2-Q22": kseeb("Examples: H₂O, HCl, NH₃", ["Molecules in which centres of positive and negative charges do not coincide, giving a permanent dipole moment. Example: H₂O."]),
  "25-M2-Q22": kseeb("Examples: H₂O, HCl, NH₃", ["Molecules with separated positive/negative charge centres possessing permanent dipole moment. Example: HCl / H₂O."]),
  "26-M3-Q22": kseeb("See dipole equipotential diagram", ["Surface where electric potential is the same at every point (1 mark).", "Draw nested eccentric dashed closed curves around +q and −q with V = 0 perpendicular bisector plane (1 mark)."], "ch2-equipotential-dipole"),
  "25-M3-Q22": kseeb("See dipole equipotential diagram", ["Locus of points at equal electric potential (1 mark).", "Equipotential surfaces for a dipole (1 mark)."], "ch2-equipotential-dipole"),
  "26-M4-Q22": kseeb("Two properties", ["(i) No work is done in moving a charge along an equipotential surface.", "(ii) Electric field is always perpendicular to it / two equipotential surfaces never intersect."]),
  "26-M5-Q22": kseeb("U = (1/4πε₀)(q₁q₂/r)", ["For like charges q₁q₂ > 0, so U = kq₁q₂/r is positive and inversely proportional to r.", "As separation r increases, U decreases."]),
  "M1-25-Q22": kseeb("Area A, separation d, dielectric K", ["C = Kε₀A/d. Any two: (i) area of overlap of plates (A), (ii) distance between plates (d), (iii) dielectric medium between plates (K)."]),
  "24-M2-Q22": kseeb("Concentric spherical shells", ["Surface having constant electric potential everywhere (1 mark).", "For a single point charge: concentric spherical shells centred at the charge (1 mark)."]),
  // Ch 2 3M (13)
  "26-M1-Q30": kseeb("C = Kε₀A/d", ["Capacitor: System of two conductors separated by an insulator used to store charge and electrostatic energy (1 mark).", "Factors: plate area A, separation d, dielectric medium (any two, 2 marks)."]),
  "25-M1-Q30": kseeb("C = Kε₀A/d", ["Define capacitor (1 mark) + two factors: area of plates and distance/dielectric (2 marks)."]),
  "24-M2-Q30": kseeb("C = Kε₀A/d", ["Define capacitor (1 mark) + two factors: plate area A, plate separation d (2 marks)."]),
  "26-M2-Q30": kseeb("Three electrostatic properties of conductors", ["(1) Inside a conductor, E = 0.", "(2) At the surface, E⃗ is normal to the surface.", "(3) Interior has no excess charge (all net charge resides on the outer surface) / potential is constant throughout volume and surface."]),
  "25-M2-Q30": kseeb("Three electrostatic properties of conductors", ["(1) E = 0 inside conductor. (2) Net charge resides on outer surface. (3) E⃗ normal to surface / constant potential."]),
  "24-M3-Q30": kseeb("Three electrostatic properties of conductors", ["(1) E = 0 inside. (2) Potential constant throughout. (3) E⃗ perpendicular to surface (σ/ε₀)."]),
  "26-M3-Q30": kseeb("1/C_s = 1/C₁ + 1/C₂", ["In series, charge Q is identical on both capacitors: V = V₁ + V₂.", "Substitute V₁ = Q/C₁, V₂ = Q/C₂, V = Q/C_s ⇒ Q/C_s = Q/C₁ + Q/C₂.", "Cancel Q: 1/C_s = 1/C₁ + 1/C₂ ⇒ C_s = C₁C₂/(C₁ + C₂)."]),
  "25-M3-Q30": kseeb("1/C_s = 1/C₁ + 1/C₂", ["V = V₁ + V₂ ⇒ Q/C_s = Q/C₁ + Q/C₂ ⇒ 1/C_s = 1/C₁ + 1/C₂."]),
  "26-M4-Q30": kseeb("U = (1/4πε₀)(q₁q₂/r₁₂)", ["Work to bring q₁ from ∞ to r₁ is W₁ = 0 (no field present).", "Potential at r₂ due to q₁ is V₁ = q₁/(4πε₀r₁₂).", "Work to bring q₂ from ∞ to r₂ is W₂ = q₂V₁ = (1/4πε₀)(q₁q₂/r₁₂) ⇒ U = W₁ + W₂."]),
  "E1-25-Q30": kseeb("U = (1/4πε₀)(q₁q₂/r₁₂)", ["W₁ = 0; W₂ = q₂V₁ = (1/4πε₀)(q₁q₂/r₁₂). Total potential energy U = (1/4πε₀)(q₁q₂/r₁₂)."]),
  "26-M5-Q30": kseeb("E = −dV/dr", ["Small work done moving +1 C through dr against E⃗: dW = −E dr.", "By definition dV = dW ⇒ dV = −E dr ⇒ E = −dV/dr."]),
  "M1-25-Q30": kseeb("(a) Polar vs non-polar · (b) Electrostatic shielding", ["(a) Polar molecules have permanent dipole moment (H₂O); non-polar have zero permanent dipole moment (O₂, CO₂) (2 marks).", "(b) Use: Protecting sensitive instruments from external electric fields / Faraday cage (1 mark)."]),
  "24-M1-Q30": TOPPER_CAP_PARALLEL,
  // Ch 2 5M Der (6)
  "26-M1-Q37": TOPPER_POTENTIAL_PT,
  "M1-25-Q37": TOPPER_POTENTIAL_PT,
  "25-M1-Q37": TOPPER_POTENTIAL_PT,
  "26-M4-Q37": kseeb("C = ε₀A/d  ·  With dielectric: C' = Kε₀A/d", ["Electric field between parallel plates of surface charge density ±σ = ±Q/A: E = σ/ε₀ = Q/(ε₀A).", "Potential difference: V = Ed = Qd/(ε₀A).", "Capacitance: C = Q/V = ε₀A/d.", "With dielectric of constant K: C' = Kε₀A/d = ε₀ε_r A/d."]),
  "E1-25-Q37": kseeb("C = Q/V = ε₀A/d", ["Capacitance: ratio of charge stored on a conductor to its potential difference, C = Q/V (1 mark).", "Derive E = σ/ε₀ = Q/(ε₀A), V = Ed = Qd/(ε₀A), C = ε₀A/d (4 marks)."]),
  "24-M2-Q37": kseeb("(a) U = −pE cosθ  ·  (b) u = ½ ε₀E²", ["(a) τ = pE sinθ ⇒ dW = τ dθ ⇒ W = ∫(θ₁→θ₂) pE sinθ dθ = pE(cosθ₁ − cosθ₂). Taking θ₁ = 90° as zero reference gives U = −pE cosθ = −p⃗·E⃗ (3 marks).", "(b) Energy density: electrostatic energy stored per unit volume between plates. u = U/(Ad) = (½ CV²)/(Ad) = ½ (ε₀A/d)(E²d²)/(Ad) = ½ ε₀E² (2 marks)."]),
  // Ch 2 5M Num (7)
  "26-M2-Q42": kseeb("C = 1.77 pF;  Q = 1.77 × 10⁻¹⁰ C;  U = 8.85 × 10⁻⁹ J", ["A = 4 cm² = 4 × 10⁻⁴ m², d = 2 mm = 2 × 10⁻³ m.", "(a) C = ε₀A/d = (8.854 × 10⁻¹² × 4 × 10⁻⁴)/(2 × 10⁻³) = 1.771 × 10⁻¹² F = 1.77 pF.", "(b) Q = CV = 1.771 × 10⁻¹² × 100 = 1.771 × 10⁻¹⁰ C; U = ½ CV² = 8.854 × 10⁻⁹ J."]),
  "25-M2-Q42": kseeb("C = 1.77 pF;  Q = 1.77 × 10⁻¹⁰ C;  U = 8.85 × 10⁻⁹ J", ["C = ε₀A/d = 1.771 pF; Q = CV = 1.771 × 10⁻¹⁰ C; U = ½ CV² = 8.854 × 10⁻⁹ J."]),
  "26-M3-Q42": kseeb("U₁ = 1.17 μJ;  W = 1.17 μJ", ["U₁ = (k/r₁)(q₁q₂ + q₂q₃ + q₃q₁) = (9 × 10⁹/0.2)(6 + 8 + 12) × 10⁻¹⁸ = 1.17 × 10⁻⁶ J.", "For side r₂ = 0.1 m (halved): U₂ = 2U₁ = 2.34 × 10⁻⁶ J.", "Work done W = U₂ − U₁ = 1.17 × 10⁻⁶ J = 1.17 μJ."]),
  "25-M3-Q42": kseeb("U₁ = 1.17 μJ;  W = 1.17 μJ", ["U₁ = (9 × 10⁹/0.2)(26 × 10⁻¹⁸) = 1.17 μJ; U₂ = 2.34 μJ; W = U₂ − U₁ = 1.17 μJ."]),
  "26-M5-Q42": kseeb("C_eq = 2 μF;  Q = 600 μC;  U₃ = 0.06 J", ["(i) C_eq = (3 × 6)/(3 + 6) = 2 μF.", "(ii) Q = C_eq V = 2 × 10⁻⁶ × 300 = 6 × 10⁻⁴ C = 600 μC (same on each capacitor).", "(iii) U₃ = Q²/(2C₁) = (6 × 10⁻⁴)² / (2 × 3 × 10⁻⁶) = 0.06 J."]),
  "24-M1-Q42": kseeb("V = 4 × 10⁴ V;  W = 8 × 10⁻⁵ J;  No", ["(a) V = (9 × 10⁹ × 400 × 10⁻⁹)/0.09 = 4 × 10⁴ V.", "(b) W = qV = 2 × 10⁻⁹ × 4 × 10⁴ = 8 × 10⁻⁵ J. No — electrostatic force is conservative, so work is path-independent."]),
  "24-M3-Q42": kseeb("C_eq = 1 μF;  V₆ = 10 V", ["(a) 1/C_eq = 1/2 + 1/3 + 1/6 = 6/6 = 1 ⇒ C_eq = 1 μF.", "(b) Q = C_eq V = 1 μF × 60 V = 60 μC. Voltage across 6 μF: V₆ = Q/C₃ = 60/6 = 10 V."]),

  // ======================= CHAPTER 3 (52) =======================
  "26-M1-Q3": kseeb("(a) the conductivity decreases", ["For metals, higher temperature increases collisions → resistivity increases → conductivity decreases."]),
  "25-M1-Q3": kseeb("(a) the conductivity decreases", ["As T rises, τ drops → ρ rises → σ decreases."]),
  "26-M2-Q3": kseeb("(d) charge", ["Kirchhoff's junction rule (KCL) is based on conservation of electric charge."]),
  "25-M2-Q3": kseeb("(d) charge", ["KCL expresses conservation of electric charge."]),
  "26-M3-Q3": kseeb("(a) metals increases and semiconductors decreases", ["Metals: fewer collisions time τ → ρ increases. Semiconductors: exponentially more charge carriers n → ρ decreases."]),
  "25-M3-Q3": kseeb("(a) metals increases and semiconductors decreases", ["ρ rises for metals and falls for semiconductors with increasing temperature."]),
  "26-M4-Q3": kseeb("(b) positive and negative ions", ["In electrolytic solutions, both cations and anions carry current."]),
  "26-M5-Q3": kseeb("(d) P = V²R", ["Correct power relations are P = VI = I²R = V²/R. So P = V²R is wrong."]),
  "M1-25-Q3": kseeb("(b) I-B, II-C, III-A", ["Copper: non-linear increase at low T (I-B). Nichrome: nearly linear increase (II-C). Semiconductor: non-linear decrease (III-A)."]),
  "E1-25-Q3": kseeb("(d) increases", ["Heating a metallic conductor decreases relaxation time τ, increasing resistivity ρ = m/(ne²τ)."]),
  "24-M1-Q3": kseeb("(A) Both I and II are true and II is the correct explanation of I", ["Higher T raises thermal speed → more frequent electron-ion collisions → lower τ → higher ρ."]),
  "24-M2-Q3": kseeb("(B) Conductivity of semiconductors decreases with increase in temperature", ["Wrong statement: semiconductor conductivity INCREASES with temperature."]),
  "24-M3-Q4": kseeb("(C) Drift speed decreases from A to B", ["Since I = neAv_d is steady, v_d ∝ 1/A. Area increases from A to B, so drift speed decreases from A to B."]),
  // Ch 3 2M (13)
  "26-M1-Q23": kseeb("Free electrons · μ = eτ/m", ["Mobile charge carriers in metals: free (conduction) electrons (1 mark).", "Mobility: μ = v_d/E = eτ/m (1 mark)."]),
  "25-M1-Q23": kseeb("Free electrons · μ = eτ/m", ["Free electrons (1 mark); μ = eτ/m (1 mark)."]),
  "26-M2-Q23": kseeb("V = IR", ["At constant temperature and physical conditions, current I through a conductor is directly proportional to the potential difference V across its ends: I ∝ V ⇒ V = IR (R = resistance)."]),
  "25-M2-Q23": kseeb("V = IR", ["At constant temperature, I ∝ V ⇒ V = IR."]),
  "26-M3-Q23": TOPPER_OHMS_LIMITS,
  "25-M3-Q23": TOPPER_OHMS_LIMITS,
  "26-M4-Q23": kseeb("See ρ vs T graphs", ["(a) Metals/conductors: ρ increases non-linearly at low T then nearly linearly with T (1 mark).", "(b) Semiconductors: ρ decreases exponentially with increasing T (1 mark)."], "ch3-resistivity-temp"),
  "26-M5-Q23": kseeb("Σ ΔV = 0 around any closed loop", ["Kirchhoff's loop rule (KVL): The algebraic sum of changes in potential around any closed loop involving resistors and cells is zero. Based on conservation of energy."]),
  "M1-25-Q23": kseeb("ΣI = 0 · Conservation of charge", ["At any junction, the sum of currents entering equals the sum of currents leaving (1 mark).", "Significance: Conservation of electric charge (1 mark)."]),
  "E1-25-Q22": kseeb("R₁/R₂ = R₃/R₄ (or P/Q = R/S)", ["Balanced Wheatstone bridge circuit (1 mark) + balance condition P/Q = R/S when I_g = 0 (1 mark)."]),
  "24-M1-Q22": kseeb("v_d = eEτ/m · μ = v_d/E", ["Drift velocity: Average velocity acquired by free electrons under an applied electric field opposite to E⃗ (1 mark).", "Mobility: Magnitude of drift velocity per unit electric field, μ = v_d/E (1 mark)."]),
  "24-M2-Q23": kseeb("Scalar vs Vector · A vs A m⁻²", ["Current I is a scalar (unit: A), equal to total charge flowing per second. Current density J⃗ = I/A is a vector (unit: A m⁻²), current per unit normal area."]),
  "24-M3-Q21": kseeb("Length l and cross-sectional area A", ["R = ρl/A. Depends on: (i) length of the wire (R ∝ l), (ii) cross-sectional area (R ∝ 1/A) (also material nature and temperature)."]),
  // Ch 3 5M Der (13)
  "26-M1-Q38": JEEVITH_CONDUCTIVITY,
  "25-M1-Q38": JEEVITH_CONDUCTIVITY,
  "E1-25-Q38": JEEVITH_CONDUCTIVITY,
  "26-M2-Q38": kseeb("E_eq = E₁ + E₂;  r_eq = r₁ + r₂", ["Two cells (E₁, r₁) and (E₂, r₂) in series carry the same current I.", "V_AB = E₁ − Ir₁; V_BC = E₂ − Ir₂ ⇒ V_AC = (E₁ + E₂) − I(r₁ + r₂).", "Comparing with V_AC = E_eq − Ir_eq gives E_eq = E₁ + E₂ and r_eq = r₁ + r₂."]),
  "25-M2-Q38": kseeb("E_eq = E₁ + E₂;  r_eq = r₁ + r₂", ["V_AC = (E₁ + E₂) − I(r₁ + r₂) ⇒ E_eq = E₁ + E₂, r_eq = r₁ + r₂."]),
  "24-M1-Q38": kseeb("E_eq = E₁ + E₂;  r_eq = r₁ + r₂", ["V_AC = V_AB + V_BC = (E₁ + E₂) − I(r₁ + r₂) ⇒ E_eq = E₁ + E₂, r_eq = r₁ + r₂."]),
  "26-M3-Q38": TOPPER_WHEATSTONE,
  "25-M3-Q38": TOPPER_WHEATSTONE,
  "24-M3-Q38": TOPPER_WHEATSTONE,
  "26-M4-Q38": kseeb("E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂);  1/r_eq = 1/r₁ + 1/r₂", ["Cells share the same terminal voltage V: I = I₁ + I₂ = (E₁ − V)/r₁ + (E₂ − V)/r₂.", "Rearranging: V(1/r₁ + 1/r₂) = (E₁/r₁ + E₂/r₂) − I ⇒ V = (E₁r₂ + E₂r₁)/(r₁ + r₂) − I[r₁r₂/(r₁ + r₂)].", "Thus E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂) and r_eq = r₁r₂/(r₁ + r₂)."]),
  "M1-25-Q38": kseeb("E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂);  1/r_eq = 1/r₁ + 1/r₂", ["Same KCL derivation: I = I₁ + I₂ ⇒ E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂), 1/r_eq = 1/r₁ + 1/r₂."]),
  "24-M2-Q38": kseeb("E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂);  1/r_eq = 1/r₁ + 1/r₂", ["I = I₁ + I₂ ⇒ V = (E₁r₂ + E₂r₁)/(r₁ + r₂) − Ir_eq where 1/r_eq = 1/r₁ + 1/r₂."]),
  "26-M5-Q38": kseeb("I = n e A v_d", ["Drift velocity: average velocity acquired by free electrons in a conductor opposite to applied electric field (1 mark).", "In time Δt, electrons travel distance v_d Δt occupying volume A v_d Δt. Charge crossing area A: ΔQ = n e A v_d Δt (2 marks).", "Therefore current I = ΔQ/Δt = n e A v_d (2 marks)."]),
  // Ch 3 5M Num (13)
  "26-M1-Q43": kseeb("E = 3.0 V;  r = 1.0 Ω", ["Using V = ER/(R + r): 2.4 = 4E/(4 + r) and 2.7 = 9E/(9 + r).", "Solving: 0.6(4 + r) = 0.3(9 + r) ⇒ 8 + 2r = 9 + r ⇒ r = 1.0 Ω.", "E = 2.4 × (4 + 1)/4 = 3.0 V."]),
  "25-M1-Q43": kseeb("E = 3.0 V;  r = 1.0 Ω", ["0.6(4 + r) = 0.3(9 + r) ⇒ r = 1.0 Ω; E = 3.0 V."]),
  "26-M2-Q43": kseeb("J = 3.82 × 10⁶ A m⁻²;  v_d = 2.81 × 10⁻⁴ m s⁻¹;  t = 1780 s", ["A = π(0.5 × 10⁻³)² = 7.854 × 10⁻⁷ m².", "(a) J = I/A = 3 / (7.854 × 10⁻⁷) = 3.82 × 10⁶ A m⁻².", "(b) v_d = J/(ne) = 3.82 × 10⁶ / (8.5 × 10²⁸ × 1.6 × 10⁻¹⁹) = 2.81 × 10⁻⁴ m s⁻¹.", "(c) t = l/v_d = 0.5 / (2.81 × 10⁻⁴) = 1780 s (≈ 29.7 min)."]),
  "25-M2-Q43": kseeb("J = 3.82 × 10⁶ A m⁻²;  v_d = 2.81 × 10⁻⁴ m s⁻¹;  t = 1780 s", ["A = 7.854 × 10⁻⁷ m²; J = 3.82 × 10⁶ A m⁻²; v_d = 2.81 × 10⁻⁴ m s⁻¹; t = 1780 s."]),
  "26-M3-Q43": kseeb("P = 0.625 W", ["Parallel cells: E_eq = (2×2 + 4×1)/(1+2) = 8/3 V ≈ 2.67 V; r_eq = (1×2)/(1+2) = 2/3 Ω.", "Total current I = E_eq/(R + r_eq) = (8/3)/(10 + 2/3) = 8/32 = 0.25 A.", "Power in 10 Ω: P = I²R = (0.25)² × 10 = 0.625 W."]),
  "25-M3-Q43": kseeb("P = 0.625 W", ["E_eq = 8/3 V, r_eq = 2/3 Ω ⇒ I = 0.25 A ⇒ P = I² × 10 = 0.625 W."]),
  "26-M4-Q43": kseeb("I_g = 0.286 A (from D to B)", ["Take V_A = 10 V, V_C = 0 V. KCL at B: (V_B−10)/10 + V_B/5 + (V_B−V_D)/5 = 0 ⇒ 0.5V_B − 0.2V_D = 1.", "KCL at D: (V_D−10)/5 + V_D/10 + (V_D−V_B)/5 = 0 ⇒ −0.2V_B + 0.5V_D = 2.", "Solving: V_B = 4.29 V, V_D = 5.71 V ⇒ I_g = (V_D − V_B)/5 = 0.286 A (2/7 A)."]),
  "26-M5-Q43": kseeb("ρ = 2.0 × 10⁻⁷ Ω m;  R₀ = 4.98 Ω", ["ρ = RA/l = (5.0 × 6.0 × 10⁻⁷)/15 = 2.0 × 10⁻⁷ Ω m.", "R₂₇ = R₀(1 + αΔT) ⇒ R₀ = 5.0 / (1 + 1.5 × 10⁻⁴ × 27) = 5.0 / 1.00405 = 4.98 Ω."]),
  "M1-25-Q43": kseeb("t = 2670 s (≈ 44.5 min)", ["A = π(0.25 × 10⁻³)² = 1.963 × 10⁻⁷ m².", "v_d = I/(neA) = 5 / (8.5 × 10²⁸ × 1.6 × 10⁻¹⁹ × 1.963 × 10⁻⁷) = 1.872 × 10⁻³ m s⁻¹.", "t = l/v_d = 5 / (1.872 × 10⁻³) = 2670 s."]),
  "E1-25-Q43": kseeb("E_eq = 2.5 V, r_eq = 0.5 Ω;  V = 2.0 V", ["(a) E_eq = (2×1 + 3×1)/(1+1) = 2.5 V; r_eq = (1×1)/(1+1) = 0.5 Ω.", "(b) I = E_eq/(R + r_eq) = 2.5/(2 + 0.5) = 1 A ⇒ V = IR = 1 × 2 = 2.0 V."]),
  "24-M1-Q43": kseeb("I₃ = 0.222 A (from B to D)", ["Setting V_A = V, V_C = 0 and solving node equations at B and D gives V_B = 0.393V, V_D = 0.286V.", "Equivalent resistance R_eq = 10.37 Ω ⇒ V = 10.37 V for I = 1 A.", "Current I₃ = (V_B − V_D)/5 = (0.107 × 10.37)/5 = 0.222 A."]),
  "24-M2-Q43": kseeb("I₁ = 0.177 A;  I₂ = 0.011 A  (I_10Ω = 0.188 A)", ["Mesh equations (cells pushing upward into central 10 Ω): Left: 22I₁ + 10I₂ = 4; Right: 10I₁ + 21I₂ = 2.", "Solving determinant Δ = 462 − 100 = 362: I₁ = 64/362 = 0.177 A, I₂ = 4/362 = 0.011 A."]),
  "24-M3-Q43": kseeb("σ = 5.88 × 10⁷ S m⁻¹;  τ = 2.46 × 10⁻¹⁴ s", ["σ = 1/ρ = 1/(1.7 × 10⁻⁸) = 5.88 × 10⁷ S m⁻¹.", "τ = m/(ne²ρ) = (9.1 × 10⁻³¹)/(8.5 × 10²⁸ × (1.6 × 10⁻¹⁹)² × 1.7 × 10⁻⁸) = 2.46 × 10⁻¹⁴ s."]),

  // ======================= CHAPTER 4 (52) =======================
  "26-M1-Q4": kseeb("(d) high resistance in series", ["Connecting a high resistance in series converts a galvanometer into a voltmeter."]),
  "25-M1-Q4": kseeb("(d) high resistance in series", ["High resistance in series increases total resistance for voltmeter conversion."]),
  "24-M1-Q4": kseeb("(D) high resistance in series", ["A voltmeter requires high resistance connected in series with the galvanometer."]),
  "26-M2-Q4": kseeb("(a) circle", ["Force qvB is always perpendicular to velocity, producing uniform circular motion."]),
  "25-M2-Q4": kseeb("(a) circle", ["Magnetic force provides centripetal force → circular path."]),
  "26-M3-Q4": kseeb("(d) Frequency varies directly with kinetic energy", ["Cyclotron frequency f = qB/(2πm) is independent of speed and kinetic energy."]),
  "25-M3-Q4": kseeb("(d) Frequency varies directly with kinetic energy", ["f = qB/(2πm) does not depend on kinetic energy."]),
  "26-M4-Q4": kseeb("(c) qB/m", ["ω = v/r = qB/m."]),
  "26-M5-Q4": kseeb("(a) (i)→(q); (ii)→(r); (iii)→(p)", ["Permeability: T m A⁻¹; dipole moment: A m²; magnetic field: tesla."]),
  "M1-25-Q4": kseeb("(c) μ₀i/(2πR)", ["By Ampere's circuital law, B = μ₀i/(2πR)."]),
  "E1-25-Q4": kseeb("(a) Both correct, (ii) explains (i)", ["Connected in series, parallel wires carry current in the same direction (or wait: folded wires carry opposite currents if bent — official key: (a) when both carry same direction current)."]),
  "24-M2-Q4": kseeb("(D) (i)-(c),(ii)-(a),(iii)-(b)", ["B: [MT⁻²A⁻¹]; μ₀: [MLT⁻²A⁻²]; m: [L²A]."]),
  "24-M3-Q5": kseeb("(B) (i)-(b),(ii)-(c),(iii)-(a)", ["θ = 0° → straight line; θ = 45° → helix; θ = 90° → circle."]),
  // Ch 4 2M (13)
  "26-M1-Q24": kseeb("(a) Attractive · (b) Repulsive", ["(a) Same direction currents: attractive force (1 mark). (b) Opposite direction currents: repulsive force (1 mark)."]),
  "25-M1-Q24": kseeb("(a) Attractive · (b) Repulsive", ["(a) Attractive (1 mark). (b) Repulsive (1 mark)."]),
  "26-M2-Q24": kseeb("τ = 0.05 N m", ["Plane parallel to B⃗ ⇒ normal to coil is perpendicular to B⃗ ⇒ θ = 90°.", "τ = mB sin 90° = 10 × 5 × 10⁻³ × 1 = 0.05 N m."]),
  "25-M2-Q24": kseeb("τ = 0.05 N m", ["θ = 90° (normal ⊥ B⃗) ⇒ τ = mB = 10 × 5 × 10⁻³ = 0.05 N m."]),
  "26-M3-Q24": kseeb("dB⃗ = (μ₀/4π) I(dl⃗ × r⃗)/r³", ["Vector form (1 mark) + terms: μ₀ permeability, I current, dl⃗ current element, r⃗ position vector (1 mark)."]),
  "25-M3-Q24": kseeb("dB⃗ = (μ₀/4π) I(dl⃗ × r⃗)/r³", ["Vector form + explanation of I, dl⃗, r⃗, μ₀."]),
  "26-M4-Q24": kseeb("F_max = 0.3 N", ["F_max = BIl sin 90° = 0.3 × 2 × 0.5 = 0.3 N."]),
  "26-M5-Q24": kseeb("(a) θ = 90° · (b) θ = 0° or 180° (or v = 0)", ["F = qvB sinθ. (a) Maximum when moving perpendicular to B⃗ (θ = 90°). (b) Zero when parallel/antiparallel (θ = 0°/180°) or at rest."]),
  "M1-25-Q24": kseeb("B = 4.0 × 10⁻⁷ T", ["B = μ₀I/(2r) = (4π × 10⁻⁷ × 2)/(2 × 3.14) ≈ 4.0 × 10⁻⁷ T."]),
  "E1-25-Q23": kseeb("Any two: v = 0, θ = 0°/180°, B = 0", ["F = qvB sinθ = 0 when: (1) particle is at rest (v = 0), or (2) moves parallel/antiparallel to magnetic field (θ = 0° or 180°)."]),
  "24-M1-Q23": kseeb("B = 2.51 × 10⁻³ T", ["B = μ₀nI = 4π × 10⁻⁷ × 1000 × 2 = 2.51 × 10⁻³ T."]),
  "24-M2-Q24": kseeb("I_s = 5 × 10⁴ div A⁻¹", ["Current sensitivity = θ / I = 10 / (200 × 10⁻⁶) = 5 × 10⁴ div A⁻¹."]),
  "24-M3-Q22": kseeb("(i) θ = 90° · (ii) θ = 0° or 180°", ["F = BIl sinθ: max at θ = 90° (perpendicular), min (0) at θ = 0° or 180° (parallel/antiparallel)."]),
  // Ch 4 3M (13)
  "26-M1-Q31": kseeb("r = 4.2 cm (0.042 m)", ["r = mv/(qB) = (9.1 × 10⁻³¹ × 4.8 × 10⁶) / (1.6 × 10⁻¹⁹ × 6.5 × 10⁻⁴) = 0.042 m = 4.2 cm."]),
  "25-M1-Q31": kseeb("r = 4.2 cm (0.042 m)", ["r = mv/(qB) = 0.042 m = 4.2 cm."]),
  "26-M2-Q31": TOPPER_LORENTZ,
  "25-M2-Q31": TOPPER_LORENTZ,
  "24-M1-Q31": TOPPER_LORENTZ,
  "26-M3-Q31": kseeb("Shunt S = I_g G / (I − I_g)", ["Connect a small shunt resistance S in parallel with the galvanometer of resistance G (1 mark).", "Since both are in parallel: I_g G = (I − I_g) S ⇒ S = I_g G / (I − I_g) (2 marks)."], "ch4-galv-ammeter"),
  "25-M3-Q31": kseeb("Shunt S = I_g G / (I − I_g)", ["Low resistance S in parallel: I_g G = (I − I_g) S ⇒ S = I_g G / (I − I_g)."], "ch4-galv-ammeter"),
  "26-M4-Q31": TOPPER_GALV_VOLTMETER,
  "M1-25-Q31": TOPPER_GALV_VOLTMETER,
  "26-M5-Q31": kseeb("I_s = θ/I = NBA/k", ["Current sensitivity: deflection per unit current flowing through the galvanometer (1 mark).", "Depends on (i) number of turns N, (ii) magnetic field B, (iii) coil area A, (iv) torsional constant k (any two, 2 marks)."]),
  "E1-25-Q31": kseeb("I_s = θ/I  ·  S = I_g G / (I − I_g)", ["Define current sensitivity (1 mark) + explain shunt S in parallel with diagram and S = I_g G/(I − I_g) (2 marks)."], "ch4-galv-ammeter"),
  "24-M2-Q31": JEEVITH_CIRCULAR_ORBIT,
  "24-M3-Q31": JEEVITH_BIOT_SAVART,
  // Ch 4 5M Der (13)
  "26-M1-Q39": kseeb("B = μ₀IR² / [2(R² + x²)³/²]", ["Circular loop of radius R carrying I; axial point P at distance x. By Biot-Savart: dB = μ₀I dl / [4π(R² + x²)].", "Perpendicular components dB_⊥ cancel by symmetry; axial components dB cosθ add (cosθ = R/√(R²+x²)).", "B = ∫ dB cosθ = μ₀IR(2πR) / [4π(R² + x²)³/²] = μ₀IR² / [2(R² + x²)³/²]."]),
  "25-M1-Q39": kseeb("B = μ₀IR² / [2(R² + x²)³/²]", ["B = ∫ dB cosθ = μ₀IR² / [2(R² + x²)³/²]."]),
  "24-M1-Q39": kseeb("B = μ₀IR² / [2(R² + x²)³/²]", ["B = μ₀IR² / [2(R² + x²)³/²]."]),
  "26-M2-Q39": TOPPER_PARALLEL_WIRES_CASE1,
  "25-M2-Q39": TOPPER_PARALLEL_WIRES_CASE1,
  "24-M2-Q39": TOPPER_PARALLEL_WIRES_CASE1,
  "26-M3-Q39": kseeb("B = μ₀I / (2πr)", ["(i) Ampere's circuital law: Line integral of B⃗ around a closed loop equals μ₀ times the net current enclosed: ∮ B⃗·dl⃗ = μ₀I (1 mark).", "(ii) Circular Amperian loop of radius r around wire: ∮ B dl cos 0° = B(2πr) = μ₀I ⇒ B = μ₀I/(2πr) (4 marks)."]),
  "25-M3-Q39": kseeb("B = μ₀I / (2πr)", ["(i) ∮ B⃗·dl⃗ = μ₀I (2 marks). (ii) B(2πr) = μ₀I ⇒ B = μ₀I/(2πr) (3 marks)."]),
  "26-M4-Q39": kseeb("τ = NIAB sinθ  ·  Max: θ=90°, Zero: θ=0°/180°", ["(i) Forces on arms of length a cancel; forces F = BIb on sides of length b form a couple separated by a sinθ. For N turns: τ = NIAB sinθ = mB sinθ (3 marks).", "(ii) (a) Maximum at θ = 90° (plane parallel to B⃗); (b) Zero at θ = 0° or 180° (plane perpendicular to B⃗) (2 marks)."]),
  "26-M5-Q39": kseeb("B = μ₀nI", ["Take rectangular Amperian loop abcd of length l with side ab inside solenoid and cd outside.", "∮ B⃗·dl⃗ = Bl + 0 + 0 + 0 = Bl. Total current enclosed = nlI (n = turns per unit length).", "By Ampere's law: Bl = μ₀nlI ⇒ B = μ₀nI."]),
  "M1-25-Q39": kseeb("(a) r = mv/(qB)  ·  (b) Attractive / Repulsive", ["(a) Centripetal force = qvB ⇒ mv²/r = qvB ⇒ r = mv/(qB) (3 marks).", "(b) Parallel currents attract; antiparallel currents repel (2 marks)."]),
  "E1-25-Q39": kseeb("B = μ₀nI", ["(a) Ampere's circuital law: ∮ B⃗·dl⃗ = μ₀I_enc (2 marks).", "(b) Rectangular Amperian loop across solenoid gives Bl = μ₀nlI ⇒ B = μ₀nI (3 marks)."]),
  "24-M3-Q39": kseeb("φ = (NBA/k) I", ["Principle: A current-carrying coil in a uniform radial magnetic field experiences torque τ = NIAB.", "At equilibrium, deflecting torque = restoring torque: NIAB = kφ ⇒ φ = (NBA/k) I (φ ∝ I)."]),

  // ======================= CHAPTER 5 (39) =======================
  "26-M1-Q5": kseeb("(b) (i)→(r), (ii)→(p), (iii)→(q)", ["Paramagnetic: sodium; diamagnetic: common to all substances; ferromagnetic: domain formation."]),
  "25-M1-Q5": kseeb("(b) (i)→(r), (ii)→(p), (iii)→(q)", ["i→r, ii→p, iii→q."]),
  "26-M2-Q5": kseeb("(b) (i)→(r); (ii)→(p); (iii)→(q)", ["Diamagnetic: small negative; paramagnetic: small positive; ferromagnetic: large positive."]),
  "25-M2-Q5": kseeb("(b) (i)→(r); (ii)→(p); (iii)→(q)", ["i→r, ii→p, iii→q."]),
  "26-M3-Q5": kseeb("(a) θ = 0°", ["Potential energy U = −mB cosθ is minimum (−mB) at θ = 0° (stable equilibrium)."]),
  "25-M3-Q5": kseeb("(a) θ = 0°", ["Stable equilibrium occurs at θ = 0° (minimum energy)."]),
  "26-M4-Q5": kseeb("(b) (i)→(r),(ii)→(p),(iii)→(q)", ["Paramagnetic: μ > μ₀; diamagnetic: μ < μ₀; ferromagnetic: μ >> μ₀."]),
  "26-M5-Q5": kseeb("(c) Paramagnetic materials are strongly magnetised", ["Paramagnetic materials are weakly magnetised; ferromagnetic materials are strongly magnetised."]),
  "M1-25-Q5": kseeb("(d) Magnetic susceptibility", ["By definition, χ = M / H is magnetic susceptibility."]),
  "E1-25-Q5": kseeb("(c) Magnetic susceptibility", ["χ = M / H."]),
  "24-M1-Q5": kseeb("(B) north-south", ["A freely suspended bar magnet aligns along the geographic north–south direction."]),
  "24-M2-Q5": kseeb("(B) nickel", ["Nickel is ferromagnetic; copper, lead and calcium are non-ferromagnetic."]),
  "24-M3-Q6": kseeb("(A) Both I and II correct, II explains I", ["Because magnetic field lines form closed loops, equal lines enter and leave any closed surface → zero net flux."]),
  // Ch 5 FIB (12)
  "26-M1-Q16": kseeb("magnetisation", ["M = m_net / V is called magnetisation."]),
  "25-M1-Q16": kseeb("magnetisation", ["Magnetisation."]),
  "26-M2-Q16": kseeb("solenoid", ["A current-carrying solenoid is equivalent to a bar magnet."]),
  "25-M2-Q16": kseeb("solenoid", ["Solenoid."]),
  "26-M3-Q16": kseeb("magnetic susceptibility (or relative permeability)", ["χ = M/H (or μ_r = μ/μ₀) is dimensionless."]),
  "25-M3-Q16": kseeb("magnetic susceptibility (or relative permeability)", ["χ or μ_r."]),
  "26-M4-Q16": kseeb("ferromagnetic", ["Domain formation occurs in ferromagnetic materials."]),
  "26-M5-Q16": kseeb("magnetisation", ["χ = magnetisation / magnetic intensity."]),
  "M1-25-Q16": kseeb("zero", ["By Gauss's law in magnetism, ∮ B⃗·dS⃗ = 0."]),
  "E1-25-Q17": kseeb("magnetic flux", ["The net magnetic flux through any closed surface is zero."]),
  "24-M1-Q17": kseeb("zero", ["Zero."]),
  "24-M2-Q16": kseeb("diamagnetic", ["Magnetic susceptibility χ is small and negative for diamagnetic materials."]),
  // Ch 5 2M (1)
  "24-M3-Q23": TOPPER_MAG_TERMS,
  // Ch 5 3M (13)
  "26-M1-Q32": kseeb("Three properties of magnetic field lines", ["(1) Form continuous closed loops (no monopoles). (2) Tangent gives direction of B⃗. (3) Never intersect each other."]),
  "25-M1-Q32": kseeb("Three properties of magnetic field lines", ["(1) Closed continuous loops. (2) Tangent gives direction of B⃗. (3) Never intersect."]),
  "24-M2-Q32": kseeb("Three properties of magnetic field lines", ["(1) Closed loops. (2) Never intersect. (3) Closer lines mean stronger magnetic field."]),
  "26-M2-Q32": kseeb("∮ B⃗·dS⃗ = 0", ["Net magnetic flux through any closed surface is zero (1 mark). Significance: Isolated magnetic monopoles do not exist (1–2 marks)."]),
  "25-M2-Q32": kseeb("∮ B⃗·dS⃗ = 0", ["Net magnetic flux through any closed surface is zero; proves isolated magnetic monopoles do not exist."]),
  "26-M3-Q32": kseeb("Diamagnetic vs Paramagnetic", ["Susceptibility: small negative vs small positive. Relative permeability: μ_r < 1 vs μ_r > 1. Behaviour in non-uniform field: moves strong→weak vs weak→strong."]),
  "25-M3-Q32": kseeb("Diamagnetic vs Paramagnetic", ["χ: negative vs positive; μ_r: <1 vs >1; examples: Bi/Cu vs Al/O₂."]),
  "24-M1-Q32": kseeb("Diamagnetic vs Paramagnetic", ["χ: small −ve vs small +ve; field lines expelled vs slightly attracted; temperature independent vs inversely proportional to T (Curie's law)."]),
  "26-M4-Q32": kseeb("Paramagnetic · T and material nature", ["Substances weakly attracted by a magnetic field (small +ve χ) (1 mark). Susceptibility depends on temperature (χ ∝ 1/T) and nature of material (2 marks)."]),
  "26-M5-Q32": kseeb("U = −mB cosθ", ["Torque τ = mB sinθ. Work done dW = τ dθ = mB sinθ dθ. Integrating from θ₀ = 90° to θ: U = −mB cosθ = −m⃗·B⃗."]),
  "M1-25-Q32": kseeb("Diamagnetic vs Ferromagnetic", ["χ: small negative vs very large positive. μ_r: <1 vs >>1. Field lines: expelled vs strongly concentrated (e.g., Cu vs Fe)."]),
  "E1-25-Q32": kseeb("Diamagnetic vs Ferromagnetic", ["χ: negative vs very large positive; domains: absent vs present; example: Bi vs Fe/Co/Ni."]),
  "24-M3-Q32": kseeb("Diamagnetic vs Ferromagnetic", ["Weakly repelled vs strongly attracted; χ < 0 vs χ >> 1; no domains vs domain structure."]),

  // ======================= CHAPTER 6 (52) =======================
  "26-M1-Q6": kseeb("(b) scalar, SI unit Wb", ["Magnetic flux φ_B = B⃗·A⃗ is a scalar with SI unit weber (Wb)."]),
  "25-M1-Q6": kseeb("(b) scalar, SI unit Wb", ["Scalar quantity; SI unit Wb."]),
  "26-M2-Q6": kseeb("(a) Blv", ["Motional emf ε = Blv when v ⊥ B and v ⊥ l."]),
  "25-M2-Q6": kseeb("(c) 0", ["TWIST ALERT: Moving PARALLEL ('in the direction of') B⃗ gives θ = 0° ⇒ ε = Blv sin 0° = 0!"]),
  "26-M3-Q6": kseeb("(a) [ML²T⁻²A⁻²]", ["L = 2U/I² = [ML²T⁻²]/[A²] = [ML²T⁻²A⁻²]."]),
  "25-M3-Q6": kseeb("(a) [ML²T⁻²A⁻²]", ["[ML²T⁻²A⁻²]."]),
  "26-M4-Q6": kseeb("(a) 0°", ["φ = BA cosθ is maximum when cosθ = 1, i.e., θ = 0°."]),
  "26-M5-Q6": kseeb("(c) resistance of the circuit", ["Induced emf ε = −N dφ/dt is independent of resistance (current depends on R, emf does not)."]),
  "26-M5-Q7": kseeb("(d) I²", ["Energy U = ½ LI² ∝ I²."]),
  "M1-25-Q6": kseeb("(b) Rate of change of magnetic flux", ["By Faraday's law, |ε| = dφ_B/dt."]),
  "E1-25-Q6": kseeb("(a) energy", ["Lenz's law is a consequence of conservation of energy."]),
  "E1-25-Q7": kseeb("(d) All (i), (ii) and (iii)", ["ε = Blv depends on B, l, and v."]),
  "24-M1-Q6": kseeb("(D) ½ LI²", ["Magnetic energy stored in an inductor is ½ LI²."]),
  "24-M1-Q7": kseeb("(C) along 'acb' if I increasing", ["Wire produces ⊗ field inside loop. If I increases, ⊗ flux rises → induced current must create ⊙ field → anticlockwise ('acb')."]),
  "24-M2-Q6": kseeb("(C) Both correct", ["Self-inductance depends on geometry/permeability and acts as electrical inertia."]),
  "24-M3-Q7": kseeb("(A) Lenz's law", ["Polarity of induced emf is determined by Lenz's law."]),
  // Ch 6 FIB (10)
  "26-M1-Q17": kseeb("polarity / direction", ["Lenz's law gives the polarity (or direction) of induced emf."]),
  "25-M1-Q17": kseeb("polarity / direction", ["Polarity / direction."]),
  "26-M2-Q17": kseeb("AC generator / dynamo", ["An AC generator converts mechanical energy into electrical energy."]),
  "25-M2-Q17": kseeb("AC generator / dynamo", ["AC generator."]),
  "26-M3-Q17": kseeb("magnetic field (magnetic energy)", ["An inductor stores energy in the form of magnetic field."]),
  "25-M3-Q17": kseeb("magnetic field (magnetic energy)", ["Magnetic field."]),
  "26-M4-Q17": kseeb("self-inductance", ["L = Nφ_B / I is called self-inductance."]),
  "M1-25-Q17": kseeb("electrical inertia", ["Self-inductance plays the role of electrical inertia."]),
  "24-M2-Q17": kseeb("AC generator / transformer", ["AC generator (or transformer) works on electromagnetic induction."]),
  "24-M3-Q17": kseeb("self-inductance", ["Self-inductance."]),
  // Ch 6 2M (13)
  "26-M1-Q25": kseeb("U = 1 × 10⁻³ J (1 mJ)", ["U = ½ LI² = ½ × 0.05 × (0.2)² = 10⁻³ J = 1 mJ."]),
  "25-M1-Q25": kseeb("U = 1 × 10⁻³ J (1 mJ)", ["U = ½ × 0.05 × 0.04 = 1 mJ."]),
  "26-M2-Q25": kseeb("Length, area, turns, core permeability", ["L = μ_r μ₀ n² A l. Any two: number of turns, cross-sectional area, length, permeability of core."]),
  "25-M2-Q25": kseeb("Length, area, turns, core permeability", ["Any two of N, A, l, and core permeability μ_r."]),
  "26-M3-Q25": kseeb("Converts mechanical → AC electrical energy", ["Device converting mechanical energy into alternating electrical energy (1 mark). Principle: Electromagnetic induction (1 mark)."]),
  "25-M3-Q25": kseeb("Converts mechanical → AC electrical energy", ["Define AC generator + principle of electromagnetic induction."]),
  "26-M4-Q25": kseeb("ε = −N dφ_B/dt", ["Magnitude of induced emf in a circuit equals the time rate of change of magnetic flux through the circuit: ε = −N dφ_B/dt."]),
  "26-M5-Q25": kseeb("M = μ₀ n₁ n₂ π r₁² l", ["Write formula (1 mark) + explain μ₀, turn densities n₁, n₂, inner coil radius r₁, common length l (1 mark)."]),
  "M1-25-Q25": kseeb("Reverses direction periodically", ["Device converting mechanical energy into AC (1 mark). Current is alternating because magnetic flux changes sinusoidally (e = e₀ sinωt), reversing polarity every half rotation (1 mark)."]),
  "E1-25-Q24": kseeb("e₀ = 0.314 V", ["e₀ = NBAω = 100 × 0.01 × 0.10 × π = 0.314 V."]),
  "24-M1-Q24": kseeb("Electromagnetic induction · e = e₀ sinωt", ["Principle: Electromagnetic induction. Current reverses direction every half rotation because flux varies sinusoidally."]),
  "24-M2-Q25": TOPPER_LENZ_LAW,
  "24-M3-Q24": kseeb("e₀ = 7.54 V", ["ω = 2πf = 12π rad/s. e₀ = NBAω = 100 × 0.01 × 0.20 × 12π = 2.4π ≈ 7.54 V."]),
  // Ch 6 3M (13)
  "26-M1-Q33": kseeb("Deflection reverses when magnet moves in/out", ["Moving N-pole toward coil deflects galvanometer one way; moving it away deflects opposite way; stationary magnet gives zero deflection. Faster motion gives larger deflection."]),
  "25-M1-Q33": kseeb("Coil & bar magnet experiment", ["Describe approaching, retreating, stationary magnet, and speed dependence."]),
  "24-M1-Q33": kseeb("Coil & bar magnet experiment", ["Show that relative motion induces emf and reversing pole or motion reverses deflection."]),
  "26-M2-Q33": kseeb("U = ½ LI²", ["Induced back emf |ε| = L dI/dt. Rate of work done dW/dt = |ε|I = LI dI/dt.", "Integrating from 0 to I: U = ∫₀ᴵ LI dI = ½ LI²."]),
  "25-M2-Q33": kseeb("U = ½ LI²", ["dW = LI dI ⇒ U = ∫₀ᴵ LI dI = ½ LI²."]),
  "26-M3-Q33": TOPPER_MOTIONAL_EMF,
  "25-M3-Q33": TOPPER_MOTIONAL_EMF,
  "24-M3-Q33": TOPPER_MOTIONAL_EMF,
  "26-M4-Q33": kseeb("ε = NBAω sin ωt", ["Flux linkage at angle θ = ωt: φ = NBA cos(ωt).", "By Faraday's law: ε = −dφ/dt = −d/dt [NBA cos(ωt)] = NBAω sin(ωt) = ε₀ sin(ωt)."], "ch6-ac-generator"),
  "26-M5-Q33": kseeb("e₀ = 0.314 V", ["f = 0.5 rev/s ⇒ ω = 2πf = π rad/s. e₀ = NBAω = 100 × 0.01 × 0.10 × π = 0.314 V."]),
  "M1-25-Q33": kseeb("t = 0.6 s", ["|ε| = L |ΔI| / Δt ⇒ 20 = 4 × (5 − 2) / Δt ⇒ Δt = 12 / 20 = 0.6 s."]),
  "E1-25-Q33": kseeb("ε = −L dI/dt", ["Flux linkage Nφ_B ∝ I ⇒ Nφ_B = LI.", "Differentiating with time using Faraday's law: ε = −d(Nφ_B)/dt = −L dI/dt."]),
  "24-M2-Q33": kseeb("ε = 1.5 × 10⁻³ V (1.5 mV)", ["ε = Blv = 0.30 × 10⁻⁴ × 10 × 5.0 = 1.5 × 10⁻³ V = 1.5 mV."]),

  // ======================= CHAPTER 7 (39) =======================
  "26-M1-Q7": kseeb("(d) only R", ["Resonant frequency ω₀ = 1/√(LC) is independent of resistance R."]),
  "25-M1-Q7": kseeb("(d) R", ["f₀ = 1/(2π√(LC)) does not depend on R."]),
  "26-M2-Q7": kseeb("(c) Average power dissipated = 0", ["In a pure resistor, average power P = V_rms I_rms > 0 (not zero)."]),
  "25-M2-Q7": kseeb("(c) Average power dissipated = 0", ["P = V_rms I_rms ≠ 0."]),
  "26-M3-Q7": kseeb("(c) (i)→(q);(ii)→(p);(iii)→(r)", ["Resistor: in phase; inductor: current lags π/2; capacitor: current leads π/2."]),
  "25-M3-Q7": kseeb("(c) (i)→(q);(ii)→(p);(iii)→(r)", ["i→q, ii→p, iii→r."]),
  "26-M4-Q7": kseeb("(d) Power dissipated is minimum", ["At resonance Z = R is minimum, so current and power dissipated are MAXIMUM."]),
  "26-M4-Q8": kseeb("(c) flux loss", ["Winding primary and secondary together minimises flux leakage."]),
  "24-M3-Q8": kseeb("(A) flux leakage", ["Reduces flux leakage between primary and secondary coils."]),
  "26-M5-Q8": kseeb("(d) series LCR ac circuit", ["Pure R → 0°, pure L/C → 90°. Only a series LCR (or LR/CR) circuit can have phase difference 60°."]),
  "M1-25-Q7": kseeb("(c) Resistance", ["Thick wires have larger area → lower resistance → lower I²R copper loss."]),
  "E1-25-Q8": kseeb("(b) π/2", ["In a pure inductor, current lags voltage by π/2 (90°)."]),
  "24-M1-Q8": kseeb("(A) current", ["Ideal step-up transformer increases voltage and decreases current (V_p I_p = V_s I_s)."]),
  "24-M2-Q7": kseeb("(A) N_P < N_S", ["For step-up transformer, secondary turns exceed primary turns (N_S > N_P)."]),
  // Ch 7 FIB (12)
  "26-M1-Q18": kseeb("zero (0°)", ["Zero phase difference in a purely resistive AC circuit."]),
  "25-M1-Q18": kseeb("zero (0°)", ["Zero."]),
  "26-M2-Q18": kseeb("transformer", ["A transformer steps AC voltages up or down."]),
  "25-M2-Q18": kseeb("transformer", ["Transformer."]),
  "26-M3-Q18": kseeb("1 (unity)", ["At resonance φ = 0°, so cos φ = 1."]),
  "25-M3-Q18": kseeb("1 (unity)", ["1."]),
  "26-M5-Q17": kseeb("greater / more", ["In a step-down transformer V_s < V_p, so I_s > I_p."]),
  "M1-25-Q18": kseeb("1 (unity)", ["Power factor cos 0° = 1."]),
  "24-M2-Q18": kseeb("1 (unity)", ["1."]),
  "E1-25-Q18": kseeb("mutual induction", ["Transformers operate on mutual induction."]),
  "24-M3-Q18": kseeb("mutual induction", ["Mutual induction."]),
  "24-M1-Q18": kseeb("phasor", ["A rotating vector representing sinusoidal quantities is called a phasor."]),
  // Ch 7 5M Num (13)
  "26-M1-Q44": kseeb("Z = 18.62 Ω;  I = 10.74 A", ["X_L = 2πfL = 2π(50)(0.05) = 15.71 Ω.", "Z = √(R² + X_L²) = √(100 + 246.7) = 18.62 Ω.", "I = V/Z = 200/18.62 = 10.74 A."]),
  "25-M1-Q44": kseeb("Z = 18.62 Ω;  I = 10.74 A", ["X_L = 15.71 Ω; Z = 18.62 Ω; I = 200/18.62 = 10.74 A."]),
  "26-M2-Q44": kseeb("L = 0.0191 H (19.1 mH)", ["tan 35° = (X_L − X_C)/R ⇒ X_L − X_C = 10 × 0.7002 = 7.00 Ω.", "Given X_L + X_C = 17 Ω. Adding: 2X_L = 24.00 Ω ⇒ X_L = 12.00 Ω.", "L = X_L / (2πf) = 12.00 / (2π × 100) = 0.0191 H = 19.1 mH."]),
  "25-M2-Q44": kseeb("L = 0.0191 H (19.1 mH)", ["X_L − X_C = 7.00 Ω, X_L + X_C = 17 Ω ⇒ X_L = 12.00 Ω ⇒ L = 19.1 mH."]),
  "26-M3-Q44": kseeb("L = 0.276 H", ["Z = V/I = 200/2 = 100 Ω.", "X_L = Z sin(π/3) = 100 × (√3/2) = 86.60 Ω.", "L = X_L / (2π × 50) = 86.60 / 314.16 = 0.276 H."]),
  "25-M3-Q44": kseeb("L = 0.276 H", ["Z = 100 Ω; X_L = 86.60 Ω; L = 0.276 H."]),
  "26-M4-Q44": kseeb("Z = 149.8 Ω;  cosφ = 0.334", ["X_L = 2π(50)(0.5) = 157.08 Ω; X_C = 1/(2π×50×200×10⁻⁶) = 15.92 Ω.", "(i) Z = √[50² + (157.08 − 15.92)²] = 149.76 Ω.", "(ii) Power factor cosφ = R/Z = 50/149.76 = 0.334."]),
  "26-M5-Q44": kseeb("I_max = 2.24 A;  P = 100 W", ["C = 1/(12π) × 10⁻³ F ⇒ X_C = 1/(100πC) = 120 Ω.", "Z = √(40² + 120²) = 126.49 Ω; I_rms = 200/126.49 = 1.581 A.", "I_max = √2 I_rms = 2.236 A; P = I_rms² R = (1.581)² × 40 = 100 W."]),
  "M1-25-Q44": kseeb("I_rms = 4.01 A", ["X_L = 2π(50)(12.7×10⁻³) = 3.99 Ω; X_C = 1/(2π×50×398×10⁻⁶) = 8.00 Ω.", "Z = √[3² + (3.99 − 8.00)²] = 5.01 Ω; V_rms = 28.4/√2 = 20.08 V.", "I_rms = 20.08/5.01 = 4.01 A."]),
  "E1-25-Q44": kseeb("f = 50 Hz;  Z = 3605.6 Ω (≈ 3.61 kΩ)", ["ω = 100π ⇒ f = 50 Hz.", "X_L = ωL = 100π × (40/π) = 4000 Ω; X_C = 1/(100π × 10/π × 10⁻⁶) = 1000 Ω.", "Z = √[2000² + (4000 − 1000)²] = √(13 × 10⁶) = 3605.6 Ω."]),
  "24-M1-Q44": kseeb("Current lags voltage;  φ = 70.3°", ["X_L = 314.16 Ω; X_C = 35.37 Ω. Since X_L > X_C, circuit is inductive → current LAGS voltage.", "tanφ = (X_L − X_C)/R = 278.79/100 = 2.788 ⇒ φ = 70.27°."]),
  "24-M2-Q44": kseeb("Z = 1412.2 Ω;  f₀ = 15.92 Hz", ["X_L = 1570.8 Ω; X_C = 159.15 Ω ⇒ Z = √[40² + (1570.8 − 159.15)²] = 1412.2 Ω.", "Resonant frequency f₀ = 1/(2π√(LC)) = 1/(2π√(5 × 20 × 10⁻⁶)) = 15.92 Hz."]),
  "24-M3-Q44": kseeb("C = 19.3 μF", ["X_L = 2π(50)(0.25) = 78.54 Ω. Current leads voltage by 60° ⇒ X_C − X_L = R tan 60° = 50√3 = 86.60 Ω.", "X_C = 78.54 + 86.60 = 165.14 Ω ⇒ C = 1/(2π × 50 × 165.14) = 19.27 μF."]),
};
