import type { CroppedAnswerImage, PhysicsAnswer, PhysicsQuestion } from "./types";

interface JeevithRef {
  img: string;
  caption: string;
  pageRef: string;
  marksCovered: string;
}

const JV = (
  file: string,
  pageRef: string,
  caption: string,
  marksCovered: string
): JeevithRef => ({
  img: `/assets/physics-answers/${file}.jpg`,
  caption,
  pageRef,
  marksCovered,
});

// Exact cropped Jeevith Publications ("Student's Illuminator" II PU Physics) scan catalog
const J = {
  // Ch 1
  ch1BasicProps: JV("jv_ch1_basic_props", "Jeevith Ch 1 · p. 4, Q53", "Basic properties of electric charge", "3M / 1M"),
  ch1PropsExplain: JV("jv_ch1_props_explain", "Jeevith Ch 1 · p. 5, Q57", "Explanation of quantisation, conservation & additivity", "3M / 2M"),
  ch1Quant: JV("jv_ch1_quantisation", "Jeevith Ch 1 · p. 5, Q56", "Quantisation of electric charge (q = ±ne)", "2M / 1M"),
  ch1NetCharge: JV("jv_ch1_net_charge", "Jeevith Ch 1 · p. 6, Q65", "Net charge for n₁ electrons and n₂ protons", "1M"),
  ch1Coulomb: JV("jv_ch1_coulomb_law", "Jeevith Ch 1 · p. 6, Q68", "Coulomb's law statement and derivation", "2M / 3M"),
  ch1CoulombVec: JV("jv_ch1_coulomb_vec", "Jeevith Ch 1 · p. 7, Q71", "Coulomb's law in vector form with terms", "2M / 3M"),
  ch1OneCoulomb: JV("jv_ch1_1coulomb", "Jeevith Ch 1 · p. 7, Q72", "Definition of 1 coulomb (SI unit of charge)", "1M / 3M"),
  ch1ElecField: JV("jv_ch1_elec_field", "Jeevith Ch 1 · p. 9, Q91–Q95", "Electric field, factors & source charge", "2M"),
  ch1FieldLines: JV("jv_ch1_field_lines_diag", "Jeevith Ch 1 · p. 12, Q118–Q120", "Electric field lines: point charge & dipole", "2M"),
  ch1ElecFlux: JV("jv_ch1_elec_flux", "Jeevith Ch 1 · pp. 13–14, Q129–Q131", "Electric flux through an area element & SI unit", "2M / 1M"),
  ch1DipoleDef: JV("jv_ch1_dipole_def", "Jeevith Ch 1 · p. 14, Q138–Q141", "Electric dipole, dipole moment & direction", "3M / 2M"),
  ch1Axial5m: JV("jv_ch1_axial_5m", "Jeevith Ch 1 · pp. 15–16, Q145", "Electric field on the axis of an electric dipole (5M)", "5M"),
  ch1Torque3m: JV("jv_ch1_torque_3m", "Jeevith Ch 1 · p. 18, Q155", "Torque on an electric dipole in uniform E-field", "3M"),
  ch1LinCharge: JV("jv_ch1_lin_charge", "Jeevith Ch 1 · p. 19, Q169", "Linear charge density (λ) & SI unit", "2M / 1M"),
  ch1GaussProof: JV("jv_ch1_gauss_proof", "Jeevith Ch 1 · pp. 20–21, Q173", "Gauss's law in electrostatics & proof for sphere", "3M / 2M / 1M"),
  ch1WireExpr: JV("jv_ch1_wire_expr", "Jeevith Ch 1 · p. 22, Q181", "Electric field due to infinite straight charged wire", "3M"),
  ch1Shell5m: JV("jv_ch1_shell_5m", "Jeevith Ch 1 · pp. 24–25, Q184", "Electric field due to uniformly charged spherical shell", "5M / 1M"),

  // Ch 2
  ch2EquiDef: JV("jv_ch2_equipotential_def", "Jeevith Ch 2 · p. 57, Q31", "Equipotential surface definition & example", "2M / 1M"),
  ch2EquiProps: JV("jv_ch2_equipotential_props", "Jeevith Ch 2 · p. 58, Q33–Q36", "Shape & properties of equipotential surfaces", "2M / 1M"),
  ch2EquiDiag: JV("jv_ch2_equipotential_diag", "Jeevith Ch 2 · p. 58, Q41", "Equipotential surfaces: point charge, dipole & uniform E", "2M"),
  ch2EDvDl: JV("jv_ch2_e_dv_dl", "Jeevith Ch 2 · p. 59, Q42", "Relation between electric field and potential (E = −dV/dl)", "3M"),
  ch2Pe2: JV("jv_ch2_pe_2charges", "Jeevith Ch 2 · p. 60, Q46", "Potential energy of a system of two point charges", "3M / 2M"),
  ch2PeDipole: JV("jv_ch2_pe_dipole", "Jeevith Ch 2 · pp. 61–62, Q52", "Potential energy of an electric dipole in uniform E-field", "3M"),
  ch2CondProps: JV("jv_ch2_conductors_props", "Jeevith Ch 2 · p. 62, Q54", "Electrostatics of conductors — key results", "3M / 1M"),
  ch2Shielding: JV("jv_ch2_shielding", "Jeevith Ch 2 · p. 64, Q61", "Electrostatic shielding & applications", "1M–2M"),
  ch2Polar: JV("jv_ch2_polar_nonpolar", "Jeevith Ch 2 · p. 64, Q64–Q66", "Polar and non-polar molecules with examples", "2M / 1M"),
  ch2CapFactors: JV("jv_ch2_cap_factors", "Jeevith Ch 2 · p. 66, Q85–Q87", "Capacitance definition & factors for parallel plate capacitor", "3M / 2M"),
  ch2PpCapAir: JV("jv_ch2_pp_cap_air", "Jeevith Ch 2 · pp. 66–67, Q92", "Derivation of capacitance of parallel plate capacitor (air)", "5M"),
  ch2PpCapDiel: JV("jv_ch2_pp_cap_diel_formula", "Jeevith Ch 2 · p. 69, Q95", "Capacitance with dielectric medium (C = Kε₀A/d)", "1M–2M"),
  ch2CapSeries: JV("jv_ch2_cap_series", "Jeevith Ch 2 · p. 70, Q104", "Equivalent capacitance of two capacitors in series", "3M"),
  ch2EnergyDensity: JV("jv_ch2_energy_density", "Jeevith Ch 2 · pp. 72–73, Q112–Q113", "Energy density of electric field (u = ½ε₀E²)", "2M / 1M"),

  // Ch 3
  ch3Carriers: JV("jv_ch3_carriers", "Jeevith Ch 3 · p. 96, Q14–Q15", "Current carriers in metals and electrolytic solutions", "2M / 1M"),
  ch3Ohm: JV("jv_ch3_ohm_law", "Jeevith Ch 3 · p. 96, Q19", "Statement and explanation of Ohm's law", "2M"),
  ch3ResFactors: JV("jv_ch3_res_factors", "Jeevith Ch 3 · p. 97, Q22", "Factors on which resistance of a conductor depends", "2M"),
  ch3CurrentJ: JV("jv_ch3_current_j", "Jeevith Ch 3 · p. 97, Q27–Q29", "Current density (j = I/A), SI unit & vector nature", "2M"),
  ch3DriftMob: JV("jv_ch3_drift_mob", "Jeevith Ch 3 · pp. 98–99, Q36 & Q41–Q43", "Drift velocity and electron mobility (μ = eτ/m)", "2M"),
  ch3INeAvd: JV("jv_ch3_i_neavd", "Jeevith Ch 3 · p. 100, Q50", "Derivation of current in terms of drift velocity (I = neAv_d)", "5M"),
  ch3RhoTemp: JV("jv_ch3_rho_temp_graphs", "Jeevith Ch 3 · pp. 102–103, Q65–Q66", "Resistivity vs temperature graphs: metals, alloys & semiconductors", "2M / 1M"),
  ch3CellsSeries: JV("jv_ch3_cells_series", "Jeevith Ch 3 · pp. 106–107, Q90", "Equivalent emf & internal resistance of cells in series", "5M"),
  ch3CellsParallel: JV("jv_ch3_cells_parallel", "Jeevith Ch 3 · pp. 107–108, Q97", "Equivalent emf & internal resistance of cells in parallel", "5M"),
  ch3Kcl: JV("jv_ch3_kcl", "Jeevith Ch 3 · p. 109, Q101–Q102", "Kirchhoff's current law (junction rule) & significance", "2M / 1M"),
  ch3Kvl: JV("jv_ch3_kvl", "Jeevith Ch 3 · p. 109, Q103–Q104", "Kirchhoff's voltage law (loop rule) & significance", "2M"),
  ch3Wheatstone: JV("jv_ch3_wheatstone_diag", "Jeevith Ch 3 · p. 110, Q106–Q107", "Wheatstone bridge circuit diagram & balance condition", "2M"),

  // Ch 4
  ch4ForceCharge: JV("jv_ch4_force_charge_maxmin", "Jeevith Ch 4 · p. 131, Q18", "Maximum & zero magnetic force on moving charge", "2M"),
  ch4ForceCond: JV("jv_ch4_force_cond_maxmin", "Jeevith Ch 4 · pp. 134–135, Q48", "Maximum & minimum force on current-carrying conductor", "2M"),
  ch4Trajectory: JV("jv_ch4_trajectory", "Jeevith Ch 4 · p. 135, Q50", "Trajectory of charged particle at 0°, 90° and θ in B-field", "1M"),
  ch4Radius: JV("jv_ch4_radius_path", "Jeevith Ch 4 · p. 135, Q53", "Radius of circular path of charge in magnetic field", "3M / 1M"),
  ch4AngFreq: JV("jv_ch4_ang_freq", "Jeevith Ch 4 · p. 136, Q55", "Angular frequency ω = qB/m of charged particle in B-field", "1M / 3M"),
  ch4BiotVec: JV("jv_ch4_biot_savart_vec", "Jeevith Ch 4 · p. 139, Q70", "Biot-Savart law in vector form with terms", "2M"),
  ch4AxisLoop: JV("jv_ch4_axis_loop_5m", "Jeevith Ch 4 · pp. 140–141, Q75", "Magnetic field on the axis of a circular current loop (5M)", "5M"),
  ch4AmpereWire: JV("jv_ch4_ampere_wire_5m", "Jeevith Ch 4 · pp. 142–143, Q83–Q84", "Ampere's circuital law & magnetic field of straight wire", "5M / 1M"),
  ch4Solenoid: JV("jv_ch4_solenoid_5m", "Jeevith Ch 4 · pp. 143–144, Q91", "Magnetic field inside a long solenoid using Ampere's law", "5M"),
  ch4ParWires: JV("jv_ch4_parallel_wires_nat", "Jeevith Ch 4 · p. 144, Q96–Q97", "Force between parallel wires carrying same / opposite currents", "2M / 1M"),
  ch4TorqueLoop: JV("jv_ch4_torque_loop_5m", "Jeevith Ch 4 · p. 146, Q104", "Torque on rectangular current loop in uniform B-field", "5M"),
  ch4Mcg: JV("jv_ch4_mcg_5m", "Jeevith Ch 4 · pp. 147–148, Q120", "Moving coil galvanometer: principle, diagram & deflection", "5M"),
  ch4CurrSens: JV("jv_ch4_curr_sens", "Jeevith Ch 4 · pp. 148–149, Q121–Q124", "Current sensitivity of galvanometer & factors", "3M / 2M"),
  ch4GalvAmm: JV("jv_ch4_galv_ammeter", "Jeevith Ch 4 · p. 150, Q138", "Conversion of galvanometer into ammeter with diagram", "3M / 1M"),

  // Ch 5
  ch5FieldLines: JV("jv_ch5_mag_field_lines", "Jeevith Ch 5 · p. 170, Q12", "Properties of magnetic field lines", "3M"),
  ch5MagPe: JV("jv_ch5_mag_pe", "Jeevith Ch 5 · p. 171, Q19–Q20", "Potential energy of magnetic needle in uniform B-field", "3M / 1M"),
  ch5GaussMag: JV("jv_ch5_gauss_mag", "Jeevith Ch 5 · p. 172, Q25–Q26", "Gauss's law in magnetism & significance", "3M / 1M"),
  ch5MagTerms: JV("jv_ch5_mag_intensity", "Jeevith Ch 5 · p. 172, Q27–Q32", "Magnetisation, magnetic intensity & susceptibility", "1M"),
  ch5Para: JV("jv_ch5_paramag", "Jeevith Ch 5 · p. 175, Q58–Q63", "Paramagnetic materials & temperature dependence of χ", "3M / 1M"),
  ch5DiaPara: JV("jv_ch5_dia_para", "Jeevith Ch 5 · p. 175, Q64", "Differences between diamagnetic & paramagnetic materials", "3M / 1M"),
  ch5DiaFerro: JV("jv_ch5_dia_ferro", "Jeevith Ch 5 · p. 175, Q65", "Differences between diamagnetic & ferromagnetic materials", "3M / 1M"),

  // Ch 6
  ch6CoilMag: JV("jv_ch6_coil_magnet", "Jeevith Ch 6 · p. 191, Q2", "Coil and bar magnet experiment for EMI", "3M"),
  ch6FluxDef: JV("jv_ch6_flux_def", "Jeevith Ch 6 · pp. 191–192, Q5–Q7", "Magnetic flux definition, formula, SI unit & max/min", "1M"),
  ch6Faraday: JV("jv_ch6_faraday_law", "Jeevith Ch 6 · p. 192, Q10–Q12", "Faraday's law of electromagnetic induction", "2M / 1M"),
  ch6Lenz: JV("jv_ch6_lenz_law", "Jeevith Ch 6 · p. 193, Q13", "Lenz's law & conservation of energy", "2M / 1M"),
  ch6SelfInd: JV("jv_ch6_self_ind", "Jeevith Ch 6 · p. 195, Q23–Q24", "Self-induction & induced emf e = −L(dI/dt)", "3M / 1M"),
  ch6SolLFactors: JV("jv_ch6_solenoid_l_factors", "Jeevith Ch 6 · p. 196, Q28", "Factors affecting self-inductance of a solenoid", "2M / 1M"),
  ch6Mutual: JV("jv_ch6_mutual_ind", "Jeevith Ch 6 · p. 197, Q38", "Mutual inductance between two coaxial solenoids", "2M"),
  ch6Energy: JV("jv_ch6_energy_inductor", "Jeevith Ch 6 · p. 198, Q40", "Magnetic energy stored in an inductor (U = ½LI²)", "3M / 1M"),
  ch6AcGen: JV("jv_ch6_ac_gen_5m", "Jeevith Ch 6 · pp. 199–200, Q41–Q42", "AC generator: principle, diagram & emf derivation", "3M / 2M / 1M"),

  // Ch 7
  ch7ResPhase: JV("jv_ch7_res_phase", "Jeevith Ch 7 · p. 219, Q15–Q16", "AC applied to pure resistor: waveform & zero phase", "1M"),
  ch7IndPhase: JV("jv_ch7_ind_phase", "Jeevith Ch 7 · p. 221, Q21", "AC applied to pure inductor: current lags voltage by π/2", "1M"),
  ch7CapPhase: JV("jv_ch7_cap_phase", "Jeevith Ch 7 · p. 223, Q27", "AC applied to pure capacitor: current leads voltage by π/2", "1M"),
  ch7Resonance: JV("jv_ch7_resonance", "Jeevith Ch 7 · p. 226, Q37", "Series LCR resonance frequency & properties", "1M"),
  ch7Transformer: JV("jv_ch7_transformer_def", "Jeevith Ch 7 · pp. 228–229, Q52", "Transformer: principle, step-up & step-down relation", "1M"),
  ch7TransLoss: JV("jv_ch7_transformer_losses", "Jeevith Ch 7 · p. 229, Q54", "Energy losses in transformer & remedies", "1M"),

  // Ch 8
  ch8DispCurr: JV("jv_ch8_disp_current", "Jeevith Ch 8 · pp. 249–250, Q6 & Q9", "Displacement current & Ampere-Maxwell law", "2M / 1M"),
  ch8EmSource: JV("jv_ch8_em_source", "Jeevith Ch 8 · p. 251, Q22–Q25", "Production of electromagnetic waves by accelerated charges", "2M / 1M"),
  ch8Radio: JV("jv_ch8_radio", "Jeevith Ch 8 · p. 254, Q54", "Radio waves: production & applications", "2M"),
  ch8IrUv: JV("jv_ch8_ir_uv", "Jeevith Ch 8 · p. 255, Q59–Q61", "Uses of infrared rays and ultraviolet rays (LASIK, purifiers)", "2M / 1M"),
  ch8Xrays: JV("jv_ch8_xrays", "Jeevith Ch 8 · pp. 255–256, Q68–Q70", "X-rays: production & applications", "2M / 1M"),
  ch8Spectrum: JV("jv_ch8_spectrum_table", "Jeevith Ch 8 · pp. 256–257, Q82", "EM spectrum table: wavelength ranges, production & detection", "1M"),

  // Ch 9
  ch9SignConv: JV("jv_ch9_sign_conv", "Jeevith Ch 9 · p. 267, Q9", "Cartesian sign convention for spherical mirrors", "3M"),
  ch9FR2: JV("jv_ch9_f_r2", "Jeevith Ch 9 · pp. 268–269, Q19", "Derivation of focal length f = R/2 for spherical mirror", "3M / 1M"),
  ch9MirrorTbl: JV("jv_ch9_mirror_table", "Jeevith Ch 9 · p. 270, Note (iii)", "Image formation table for concave & convex mirrors", "1M"),
  ch9OptFibre: JV("jv_ch9_optical_fibre", "Jeevith Ch 9 · p. 277, Q67–Q69", "Optical fibre working on total internal reflection", "1M"),
  ch9LensMaker: JV("jv_ch9_lens_maker_5m", "Jeevith Ch 9 · pp. 279–281, Q79", "Derivation of Lens maker's formula (5M)", "5M"),
  ch9Prism: JV("jv_ch9_prism_5m", "Jeevith Ch 9 · pp. 286–287, Q101", "Refractive index of prism in terms of A and D_m (5M)", "5M / 2M / 1M"),
  ch9SimpleMic: JV("jv_ch9_simple_mic", "Jeevith Ch 9 · p. 288, Q106", "Simple microscope ray diagram (image at near point)", "1M"),
  ch9CompMic: JV("jv_ch9_comp_mic", "Jeevith Ch 9 · pp. 290–291, Q112", "Compound microscope ray diagram & magnification", "3M / 2M / 1M"),
  ch9RefrTele: JV("jv_ch9_refract_tele", "Jeevith Ch 9 · pp. 291–292, Q114", "Refracting telescope ray diagram & magnifying power", "3M / 2M / 1M"),
  ch9ReflTele: JV("jv_ch9_reflect_tele", "Jeevith Ch 9 · pp. 292–293, Q121–Q122", "Reflecting (Cassegrain) telescope & advantages", "3M / 2M"),

  // Ch 10
  ch10Wavefront: JV("jv_ch10_wavefront_def", "Jeevith Ch 10 · p. 319, Q11", "Definition of wavefront (surface of constant phase)", "1M"),
  ch10HuyRefl: JV("jv_ch10_huygens_refl", "Jeevith Ch 10 · p. 323, Q24", "Law of reflection using Huygens principle", "3M / 5M"),
  ch10ThinPrism: JV("jv_ch10_thin_prism", "Jeevith Ch 10 · p. 323, Q25", "Refraction of plane wavefront through thin prism", "5M / 1M"),
  ch10Interf: JV("jv_ch10_interference_5m", "Jeevith Ch 10 · pp. 324–325, Q34", "Theory of interference & constructive/destructive conditions", "5M / 1M"),
  ch10IntVsDiff: JV("jv_ch10_int_vs_diff", "Jeevith Ch 10 · p. 332, Q71", "Differences between interference and diffraction", "2M–5M"),
  ch10Malus: JV("jv_ch10_malus", "Jeevith Ch 10 · p. 333, Q77", "Malus's law (I = I₀ cos²θ) & polarisation", "1M"),
  ch10Polaroids: JV("jv_ch10_polaroids_uses", "Jeevith Ch 10 · p. 334, Q84", "Uses of polaroids", "2M / 1M"),

  // Ch 11
  ch11WorkFn: JV("jv_ch11_work_fn", "Jeevith Ch 11 · p. 347, Q11", "Work function of a metal surface", "1M"),
  ch11Emission: JV("jv_ch11_emission_types", "Jeevith Ch 11 · p. 348, Q15–Q18", "Thermionic, photoelectric & field emission", "1M"),
  ch11PeGraphs: JV("jv_ch11_pe_graphs", "Jeevith Ch 11 · p. 350, Q30–Q33", "Photoelectric graphs: current, frequency & stopping potential", "1M"),
  ch11PeResults: JV("jv_ch11_pe_results", "Jeevith Ch 11 · p. 351, Q42", "Experimental results (observations) of photoelectric effect", "3M / 1M"),
  ch11Einstein: JV("jv_ch11_einstein_eq", "Jeevith Ch 11 · pp. 353–354, Q58", "Einstein's photoelectric equation & explanation of results", "3M"),
  ch11Photon: JV("jv_ch11_photon_props", "Jeevith Ch 11 · p. 354, Q61–Q65", "Properties of photon (charge, momentum, conservation)", "3M / 1M"),
  ch11Matter: JV("jv_ch11_matter_waves", "Jeevith Ch 11 · pp. 354–355, Q67 & Q72", "Matter waves & de Broglie hypothesis (λ = h/mv)", "3M / 1M"),

  // Ch 12
  ch12Impact: JV("jv_ch12_impact_param", "Jeevith Ch 12 · pp. 370–371, Q17–Q19", "Impact parameter & scattering angle (min b at θ = 180°)", "2M / 1M"),
  ch12RuthE: JV("jv_ch12_ruth_energy", "Jeevith Ch 12 · pp. 371–372, Q25", "Kinetic, potential & total energy of revolving electron", "1M"),
  ch12RuthLim: JV("jv_ch12_ruth_limits", "Jeevith Ch 12 · p. 372, Q26", "Limitations of Rutherford atomic model", "2M / 1M"),
  ch12BohrR: JV("jv_ch12_bohr_radius", "Jeevith Ch 12 · p. 374, Q46", "Radius of nth Bohr orbit (r_n = r₀ n²)", "1M / 2M"),
  ch12BohrE: JV("jv_ch12_bohr_energy", "Jeevith Ch 12 · p. 375, Q50–Q55", "Total energy of electron in nth Bohr orbit & negative sign", "2M / 1M"),
  ch12BohrLim: JV("jv_ch12_bohr_limits", "Jeevith Ch 12 · p. 376, Q63", "Limitations of Bohr's atomic model", "2M"),
  ch12DeBroglie: JV("jv_ch12_debroglie_bohr", "Jeevith Ch 12 · p. 377, Q67", "de Broglie explanation of Bohr's 2nd postulate", "3M / 1M"),

  // Ch 13
  ch13Iso: JV("jv_ch13_iso_terms", "Jeevith Ch 13 · p. 389, Q8", "Isotopes, isobars, isotones & isomers with examples", "1M"),
  ch13SizeDens: JV("jv_ch13_nuc_size_dens", "Jeevith Ch 13 · pp. 390–391, Q11", "Nuclear size (V ∝ A) & constant nuclear density", "1M"),
  ch13MassDef: JV("jv_ch13_mass_def_be", "Jeevith Ch 13 · p. 392, Q21–Q24", "Mass defect, binding energy & binding energy per nucleon", "3M / 1M"),
  ch13Amu931: JV("jv_ch13_1amu_931", "Jeevith Ch 13 · p. 393, Q34", "Energy equivalent of 1 atomic mass unit (1 u = 931.5 MeV)", "3M"),
  ch13BeCurve: JV("jv_ch13_be_curve", "Jeevith Ch 13 · pp. 393–394, Q36", "Binding energy per nucleon curve & stability", "1M"),
  ch13Radio: JV("jv_ch13_radioactivity", "Jeevith Ch 13 · p. 394, Q37–Q39", "Radioactivity & types of radioactive radiations", "3M / 1M"),
  ch13FissionRxn: JV("jv_ch13_fission_rxn", "Jeevith Ch 13 · p. 395, Q43", "Nuclear fission & U-235 neutron-induced reaction", "3M"),
  ch13FissFus: JV("jv_ch13_fission_fusion", "Jeevith Ch 13 · p. 397, Q57", "Differences between nuclear fission and nuclear fusion", "3M"),

  // Ch 14
  ch14BandOrig: JV("jv_ch14_band_origin", "Jeevith Ch 14 · p. 409, Q5–Q6", "Formation of energy bands & energy gap definition", "5M / 2M"),
  ch14Bands5m: JV("jv_ch14_energy_bands_5m", "Jeevith Ch 14 · p. 410, Q7", "Energy band diagrams: conductors, insulators & semiconductors", "5M / 1M"),
  ch14IntrDef: JV("jv_ch14_intr_extr_def", "Jeevith Ch 14 · p. 411, Q17–Q20", "Intrinsic/extrinsic semiconductors, doping & dopants", "2M / 1M"),
  ch14IntrVsExt: JV("jv_ch14_intr_vs_extr", "Jeevith Ch 14 · p. 411, Q24", "Differences between intrinsic & extrinsic semiconductors", "2M / 3M"),
  ch14Ptype: JV("jv_ch14_ptype_5m", "Jeevith Ch 14 · pp. 412–413, Q28", "Formation of p-type semiconductor by trivalent doping", "5M / 2M"),
  ch14PVsN: JV("jv_ch14_p_vs_n", "Jeevith Ch 14 · p. 413, Q32", "Differences between p-type and n-type semiconductors", "2M / 1M"),
  ch14FwdBias: JV("jeevith_ch14_fwd_bias", "Jeevith Ch 14 · p. 414, Q42", "Forward biasing of a p-n junction diode", "1M / 2M"),
  ch14RevBias: JV("jv_ch14_rev_bias", "Jeevith Ch 14 · p. 415, Q45–Q46", "Reverse biasing of a p-n junction diode & depletion layer", "1M / 2M"),
  ch14Hwr5m: JV("jv_ch14_hwr_5m", "Jeevith Ch 14 · p. 417, Q58–Q59", "Half-wave rectifier: circuit diagram, working & waveforms", "5M / 2M / 1M"),
};

interface MatchResult {
  refs: JeevithRef[];
  partial: boolean;
  extraNotes?: string[];
}

function matchJeevithForQuestion(q: PhysicsQuestion): MatchResult | null {
  const s = q.stem.toLowerCase();
  const c = q.chapter;
  const cat = q.category;

  // ===================== CHAPTER 1 =====================
  if (c === 1) {
    if (cat === "1m-mcq") {
      if (s.includes("gauss")) return { refs: [J.ch1GaussProof], partial: false };
      if (s.includes("enclosing a charged particle")) return { refs: [J.ch1GaussProof, J.ch1ElecFlux], partial: false };
      if (s.includes("n₁") && s.includes("n₂")) return { refs: [J.ch1NetCharge], partial: false };
      if (s.includes("6.25")) return { refs: [J.ch1Quant], partial: false };
      if (s.includes("flux")) return { refs: [J.ch1ElecFlux], partial: true };
      if (s.includes("s.i. unit of electric charge")) return { refs: [J.ch1OneCoulomb], partial: false };
      if (s.includes("surface charge density")) return { refs: [J.ch1LinCharge], partial: true };
      if (s.includes("electrostatic force")) return { refs: [J.ch1Coulomb], partial: false };
      if (s.includes("unlike and like")) return { refs: [J.ch1BasicProps], partial: true };
    }
    if (cat === "1m-fib") return { refs: [J.ch1BasicProps], partial: false };
    if (cat === "2m-sa") {
      if (s.includes("source charge")) return { refs: [J.ch1ElecField], partial: false };
      if (s.includes("field lines")) return { refs: [J.ch1FieldLines], partial: false };
      if (s.includes("electric flux")) return { refs: [J.ch1ElecFlux], partial: false };
      if (s.includes("linear charge density")) return { refs: [J.ch1LinCharge], partial: false };
      if (s.includes("two factors")) return { refs: [J.ch1ElecField], partial: false };
      if (s.includes("quantisation")) return { refs: [J.ch1Quant], partial: false };
      if (s.includes("coulomb")) return { refs: [J.ch1Coulomb, J.ch1CoulombVec], partial: false };
      if (s.includes("gauss")) return { refs: [J.ch1GaussProof], partial: false };
      if (s.includes("additive")) return { refs: [J.ch1PropsExplain], partial: false };
    }
    if (cat === "3m-sa") {
      if (s.includes("torque")) return { refs: [J.ch1Torque3m], partial: false };
      if (s.includes("coulomb")) return { refs: [J.ch1CoulombVec, J.ch1OneCoulomb], partial: false };
      if (s.includes("linear charge density")) return { refs: [J.ch1LinCharge, J.ch1WireExpr], partial: false };
      if (s.includes("flux through the surface of a sphere")) return { refs: [J.ch1GaussProof], partial: false };
      if (s.includes("basic properties")) return { refs: [J.ch1BasicProps, J.ch1PropsExplain], partial: false };
      if (s.includes("electric dipole")) return { refs: [J.ch1DipoleDef], partial: false };
    }
    if (cat === "5m-derivation") {
      if (s.includes("spherical shell")) return { refs: [J.ch1Shell5m], partial: false, extraNotes: ["At the surface (r = R): substitute r = R in E = q/(4πε₀r²) to obtain E_surface = q/(4πε₀R²) = σ/ε₀."] };
      if (s.includes("axis of an electric dipole")) return { refs: [J.ch1Axial5m], partial: false };
    }
  }

  // ===================== CHAPTER 2 =====================
  if (c === 2) {
    if (cat === "1m-mcq") {
      if (s.includes("shell")) return { refs: [J.ch1Shell5m], partial: true };
      if (s.includes("equipotential")) return { refs: [J.ch2EquiProps], partial: false };
      if (s.includes("conductors")) return { refs: [J.ch2CondProps], partial: false };
      if (s.includes("dipole moment per unit volume")) return { refs: [J.ch2Polar], partial: true };
      if (s.includes("capacitor is doubled")) return { refs: [J.ch2EnergyDensity], partial: true };
      if (s.includes("capacitors") && s.includes("parallel")) return { refs: [J.ch2CapSeries], partial: true, extraNotes: ["In a parallel combination of capacitors: potential difference is identical across each capacitor (V = V₁ = V₂), charges add (Q = Q₁ + Q₂), and equivalent capacitance is C = C₁ + C₂. Therefore V = V₁ + V₂ is NOT applicable."] };
    }
    if (cat === "1m-fib") {
      if (s.includes("normal") || s.includes("surface of a charged conductor")) return { refs: [J.ch2CondProps], partial: false };
      if (s.includes("permanent dipole")) return { refs: [J.ch2Polar], partial: false };
    }
    if (cat === "2m-sa") {
      if (s.includes("polar molecules")) return { refs: [J.ch2Polar], partial: false };
      if (s.includes("dipole") && s.includes("equipotential")) return { refs: [J.ch2EquiDef, J.ch2EquiDiag], partial: false };
      if (s.includes("properties of equipotential")) return { refs: [J.ch2EquiProps], partial: false };
      if (s.includes("equipotential")) return { refs: [J.ch2EquiDef, J.ch2EquiProps], partial: false };
      if (s.includes("potential energy")) return { refs: [J.ch2Pe2], partial: true, extraNotes: ["For two like charges (q₁q₂ > 0), U = q₁q₂/(4πε₀r) > 0 (positive) because work is done against mutual repulsion. As r increases, U ∝ 1/r decreases."] };
      if (s.includes("capacitance")) return { refs: [J.ch2CapFactors], partial: false };
    }
    if (cat === "3m-sa") {
      if (s.includes("capacitor")) return { refs: [J.ch2CapFactors], partial: false };
      if (s.includes("electrostatics of conductors")) return { refs: [J.ch2CondProps], partial: false };
      if (s.includes("series")) return { refs: [J.ch2CapSeries], partial: false };
      if (s.includes("potential energy")) return { refs: [J.ch2Pe2], partial: false };
      if (s.includes("relation between electric field and electric potential")) return { refs: [J.ch2EDvDl], partial: false };
      if (s.includes("shielding")) return { refs: [J.ch2Polar, J.ch2Shielding], partial: false };
    }
    if (cat === "5m-derivation") {
      if (s.includes("parallel plate capacitor")) return { refs: [J.ch2PpCapAir, J.ch2PpCapDiel], partial: false };
      if (s.includes("potential energy of an electric dipole")) return { refs: [J.ch2PeDipole, J.ch2EnergyDensity], partial: false };
    }
  }

  // ===================== CHAPTER 3 =====================
  if (c === 3) {
    if (cat === "1m-mcq") {
      if (s.includes("junction rule")) return { refs: [J.ch3Kcl], partial: false };
      if (s.includes("electrolytic")) return { refs: [J.ch3Carriers], partial: false };
      if (s.includes("resistivity") || s.includes("temperature")) return { refs: [J.ch3RhoTemp], partial: false };
      if (s.includes("drift speed")) return { refs: [J.ch3INeAvd, J.ch3DriftMob], partial: true, extraNotes: ["For steady current I = neAv_d, drift speed v_d = I/(neA) is inversely proportional to cross-sectional area A. Since A is narrower than B, drift speed decreases from A to B."] };
      if (s.includes("wrong statement")) return { refs: [J.ch3DriftMob, J.ch3RhoTemp], partial: false };
    }
    if (cat === "2m-sa") {
      if (s.includes("mobile charge carriers")) return { refs: [J.ch3Carriers, J.ch3DriftMob], partial: false };
      if (s.includes("ohm's law")) return { refs: [J.ch3Ohm], partial: false };
      if (s.includes("resistivity with temperature")) return { refs: [J.ch3RhoTemp], partial: false };
      if (s.includes("loop rule")) return { refs: [J.ch3Kvl], partial: false };
      if (s.includes("kirchhoff's current law")) return { refs: [J.ch3Kcl], partial: false };
      if (s.includes("wheatstone")) return { refs: [J.ch3Wheatstone], partial: false };
      if (s.includes("drift velocity")) return { refs: [J.ch3DriftMob], partial: false };
      if (s.includes("current density")) return { refs: [J.ch3CurrentJ], partial: true, extraNotes: ["Difference 1: Current I is scalar (SI unit A); current density J = I/A is vector (SI unit A m⁻²).", "Difference 2: I is a macroscopic property of the whole conductor; J is defined at a point per unit cross-section area normal to flow."] };
      if (s.includes("factors on which the resistance")) return { refs: [J.ch3ResFactors], partial: false };
    }
    if (cat === "5m-derivation") {
      if (s.includes("series")) return { refs: [J.ch3CellsSeries], partial: false };
      if (s.includes("parallel")) return { refs: [J.ch3CellsParallel], partial: false };
      if (s.includes("drift velocity")) return { refs: [J.ch3DriftMob, J.ch3INeAvd], partial: false };
    }
  }

  // ===================== CHAPTER 4 =====================
  if (c === 4) {
    if (cat === "1m-mcq") {
      if (s.includes("voltmeter")) return { refs: [J.ch4GalvAmm], partial: true, extraNotes: ["For a voltmeter, connect a HIGH resistance R in series with the galvanometer (opposite of ammeter shunt)."] };
      if (s.includes("trajectory") || s.includes("path traced") || s.includes("angle θ")) return { refs: [J.ch4Trajectory], partial: false };
      if (s.includes("wrong statement")) return { refs: [J.ch4AngFreq], partial: false };
      if (s.includes("angular frequency")) return { refs: [J.ch4AngFreq], partial: false };
      if (s.includes("straight infinite wire")) return { refs: [J.ch4AmpereWire], partial: false };
      if (s.includes("parallel wires")) return { refs: [J.ch4ParWires], partial: false };
      if (s.includes("listed in column")) return { refs: [J.ch4BiotVec, J.ch5MagTerms], partial: true, extraNotes: ["SI units / dimensions: Magnetic field B → T ([MT⁻²A⁻¹]); Magnetic dipole moment m → A m² ([L²A]); Magnetic permeability μ₀ → T m A⁻¹ ([MLT⁻²A⁻²])."] };
    }
    if (cat === "2m-sa") {
      if (s.includes("parallel conductors")) return { refs: [J.ch4ParWires], partial: false };
      if (s.includes("biot-savart")) return { refs: [J.ch4BiotVec], partial: false };
      if (s.includes("charged particle")) return { refs: [J.ch4ForceCharge], partial: false };
      if (s.includes("current carrying conductor")) return { refs: [J.ch4ForceCond], partial: false };
    }
    if (cat === "3m-sa") {
      if (s.includes("ammeter")) return { refs: [J.ch4CurrSens, J.ch4GalvAmm], partial: false };
      if (s.includes("current sensitivity")) return { refs: [J.ch4CurrSens], partial: false };
    }
    if (cat === "5m-derivation") {
      if (s.includes("axis of a circular")) return { refs: [J.ch4AxisLoop], partial: false };
      if (s.includes("ampere's circuital") && s.includes("wire")) return { refs: [J.ch4AmpereWire], partial: false };
      if (s.includes("solenoid")) return { refs: [J.ch4AmpereWire, J.ch4Solenoid], partial: false };
      if (s.includes("torque")) return { refs: [J.ch4TorqueLoop], partial: false, extraNotes: ["Maximum torque (θ = 90°, plane parallel to B): τ_max = NIAB.", "Zero / minimum torque (θ = 0° or 180°, plane perpendicular to B): τ_min = 0."] };
      if (s.includes("radius of a charged particle")) return { refs: [J.ch4Radius, J.ch4ParWires], partial: false };
      if (s.includes("moving coil galvanometer")) return { refs: [J.ch4Mcg], partial: false };
    }
  }

  // ===================== CHAPTER 5 =====================
  if (c === 5) {
    if (cat === "1m-mcq") {
      if (s.includes("paramagnetism") || s.includes("susceptibilit") || s.includes("μ < μ₀") || s.includes("magnetisation")) return { refs: [J.ch5DiaPara, J.ch5DiaFerro, J.ch5MagTerms], partial: false };
      if (s.includes("flux")) return { refs: [J.ch5GaussMag], partial: false };
      if (s.includes("stable equilibrium")) return { refs: [J.ch5MagPe], partial: false };
      if (s.includes("ferromagnetic material")) return { refs: [J.ch5DiaFerro], partial: false };
      if (s.includes("wrong statement")) return { refs: [J.ch5DiaFerro], partial: true };
    }
    if (cat === "1m-fib") {
      if (s.includes("magnetic flux") || s.includes("closed surface")) return { refs: [J.ch5GaussMag], partial: false };
      if (s.includes("bar magnet")) return { refs: [J.ch4Solenoid], partial: true, extraNotes: ["A current-carrying solenoid produces dipole magnetic field lines identical to a bar magnet."] };
      if (s.includes("negative") || s.includes("domains")) return { refs: [J.ch5DiaFerro], partial: false };
      if (s.includes("dimensionless") || s.includes("unit volume") || s.includes("intensity")) return { refs: [J.ch5MagTerms], partial: false };
    }
    if (cat === "3m-sa") {
      if (s.includes("magnetic field lines")) return { refs: [J.ch5FieldLines], partial: false };
      if (s.includes("gauss's law")) return { refs: [J.ch5GaussMag], partial: false };
      if (s.includes("paramagnetic") && s.includes("diamagnetic")) return { refs: [J.ch5DiaPara], partial: false };
      if (s.includes("ferromagnetic") && s.includes("diamagnetic")) return { refs: [J.ch5DiaFerro], partial: false };
      if (s.includes("paramagnetic")) return { refs: [J.ch5Para], partial: false };
      if (s.includes("potential energy")) return { refs: [J.ch5MagPe], partial: false };
    }
  }

  // ===================== CHAPTER 6 =====================
  if (c === 6) {
    if (cat === "1m-mcq") {
      if (s.includes("magnetic flux")) return { refs: [J.ch6FluxDef], partial: false };
      if (s.includes("energy")) return { refs: [J.ch6Energy], partial: false };
      if (s.includes("induced emf") || s.includes("e.m.f.")) return { refs: [J.ch6Faraday], partial: false };
      if (s.includes("motional emf")) return { refs: [J.ch6Faraday], partial: true, extraNotes: ["Motional emf ε = Bℓv depends on all three quantities: (i) magnetic field B, (ii) speed v, and (iii) length ℓ of the conductor."] };
      if (s.includes("direction of current induced")) return { refs: [J.ch6Lenz], partial: true, extraNotes: ["By right-hand thumb rule, an upward wire current produces inward field (⊗) on the right loop. Increasing current raises inward flux, so Lenz's law induces an anticlockwise current (outward field) to oppose the increase."] };
      if (s.includes("lenz") || s.includes("polarity")) return { refs: [J.ch6Lenz], partial: false };
      if (s.includes("self-inductance") || s.includes("inductance")) return { refs: [J.ch6SelfInd], partial: true };
    }
    if (cat === "1m-fib") {
      if (s.includes("lenz")) return { refs: [J.ch6Lenz], partial: false };
      if (s.includes("mechanical energy")) return { refs: [J.ch6AcGen], partial: false };
      if (s.includes("energy")) return { refs: [J.ch6Energy], partial: false };
      if (s.includes("flux")) return { refs: [J.ch6SelfInd], partial: false };
      if (s.includes("inertia") || s.includes("self inductance")) return { refs: [J.ch6SelfInd], partial: true, extraNotes: ["Self-inductance L opposes any change in current just as mass (inertia) opposes any change in velocity in mechanics."] };
      if (s.includes("electromagnetic induction")) return { refs: [J.ch6AcGen], partial: false };
    }
    if (cat === "2m-sa") {
      if (s.includes("factors on which self-inductance")) return { refs: [J.ch6SolLFactors], partial: false };
      if (s.includes("ac generator")) return { refs: [J.ch6AcGen], partial: false };
      if (s.includes("faraday")) return { refs: [J.ch6Faraday], partial: false };
      if (s.includes("mutual inductance")) return { refs: [J.ch6Mutual], partial: false };
    }
    if (cat === "3m-sa") {
      if (s.includes("coil") && s.includes("magnet")) return { refs: [J.ch6CoilMag], partial: false };
      if (s.includes("magnetic energy")) return { refs: [J.ch6Energy], partial: false };
      if (s.includes("ac generator")) return { refs: [J.ch6AcGen], partial: false };
      if (s.includes("starts changing")) return { refs: [J.ch6SelfInd], partial: false };
    }
  }

  // ===================== CHAPTER 7 =====================
  if (c === 7) {
    if (cat === "1m-mcq") {
      if (s.includes("resonant") || s.includes("resonance")) return { refs: [J.ch7Resonance], partial: false };
      if (s.includes("resistor")) return { refs: [J.ch7ResPhase], partial: false };
      if (s.includes("match ac source")) return { refs: [J.ch7ResPhase, J.ch7IndPhase, J.ch7CapPhase], partial: false };
      if (s.includes("inductive")) return { refs: [J.ch7IndPhase], partial: false };
      if (s.includes("phase difference") && s.includes("60°")) return { refs: [J.ch7Resonance], partial: true, extraNotes: ["Pure resistor has φ = 0°; pure inductor or capacitor has φ = 90°. An intermediate phase difference like φ = 60° occurs in a series LCR (or RL/RC) circuit."] };
      if (s.includes("transformer") || s.includes("winding")) return { refs: [J.ch7Transformer, J.ch7TransLoss], partial: false };
    }
    if (cat === "1m-fib") {
      if (s.includes("resistive") || s.includes("pure resistor")) return { refs: [J.ch7ResPhase], partial: false };
      if (s.includes("resonance")) return { refs: [J.ch7Resonance], partial: false };
      if (s.includes("transformer") || s.includes("varies alternating") || s.includes("alternating voltages can be varied")) return { refs: [J.ch7Transformer], partial: false };
    }
  }

  // ===================== CHAPTER 8 =====================
  if (c === 8) {
    if (cat === "1m-mcq") {
      if (s.includes("produced by") || s.includes("source of")) return { refs: [J.ch8EmSource], partial: false };
      if (s.includes("water purifiers")) return { refs: [J.ch8IrUv], partial: false };
      if (s.includes("displacement") || s.includes("ampere-maxwell")) return { refs: [J.ch8DispCurr], partial: false };
      if (s.includes("highest wavelength") || s.includes("radar")) return { refs: [J.ch8Spectrum], partial: false };
      if (s.includes("heavy metals")) return { refs: [J.ch8Xrays], partial: false };
    }
    if (cat === "2m-sa") {
      if (s.includes("displacement current")) return { refs: [J.ch8DispCurr], partial: false };
      if (s.includes("x-rays")) return { refs: [J.ch8Xrays], partial: false };
      if (s.includes("lasik") || s.includes("ultraviolet") || s.includes("infrared")) return { refs: [J.ch8IrUv], partial: false };
      if (s.includes("radar")) return { refs: [J.ch8IrUv], partial: true, extraNotes: ["Microwaves are used in radar systems for aircraft navigation; TV remotes use infrared (IR) rays."] };
      if (s.includes("accelerated motion")) return { refs: [J.ch8Radio, J.ch8Xrays], partial: false };
    }
  }

  // ===================== CHAPTER 9 =====================
  if (c === 9) {
    if (cat === "1m-mcq") {
      if (s.includes("concave mirror") || s.includes("convex mirror")) return { refs: [J.ch9MirrorTbl], partial: false };
      if (s.includes("prism")) return { refs: [J.ch9Prism], partial: false };
      if (s.includes("simple microscope")) return { refs: [J.ch9SimpleMic], partial: false };
      if (s.includes("compound microscope")) return { refs: [J.ch9CompMic], partial: false };
      if (s.includes("telescope")) return { refs: [J.ch9RefrTele], partial: false };
      if (s.includes("optical fibre") || s.includes("optic fiber")) return { refs: [J.ch9OptFibre], partial: false };
      if (s.includes("critical angle")) return { refs: [J.ch9OptFibre], partial: true, extraNotes: ["When light travels from glass (denser) to air (rarer) at i > i_c (critical angle), it undergoes Total Internal Reflection (TIR)."] };
    }
    if (cat === "1m-fib") {
      if (s.includes("optical fibre")) return { refs: [J.ch9OptFibre], partial: false };
      if (s.includes("critical angle")) return { refs: [J.ch9OptFibre], partial: true, extraNotes: ["At i = i_c, Snell's law gives sin r = 1, so the angle of refraction in the rarer medium is r = 90° (grazing emergence)."] };
      if (s.includes("pole and principal focus")) return { refs: [J.ch9FR2], partial: false };
      if (s.includes("microscope")) return { refs: [J.ch9CompMic], partial: true };
    }
    if (cat === "2m-sa") {
      if (s.includes("prism")) return { refs: [J.ch9Prism], partial: false };
      if (s.includes("compound microscope")) return { refs: [J.ch9CompMic], partial: false };
      if (s.includes("telescope")) return { refs: [J.ch9RefrTele, J.ch9ReflTele], partial: false };
    }
    if (cat === "3m-sa") {
      if (s.includes("compound microscope")) return { refs: [J.ch9CompMic], partial: false };
      if (s.includes("sign convention")) return { refs: [J.ch9SignConv], partial: false };
      if (s.includes("half of its radius") || s.includes("radius of curvature and focal length")) return { refs: [J.ch9FR2], partial: false };
      if (s.includes("reflecting telescopes")) return { refs: [J.ch9ReflTele], partial: false };
      if (s.includes("refracting telescope")) return { refs: [J.ch9RefrTele], partial: false };
      if (s.includes("two types of telescope")) return { refs: [J.ch9RefrTele, J.ch9ReflTele], partial: false };
    }
    if (cat === "5m-derivation") {
      if (s.includes("prism")) return { refs: [J.ch9Prism], partial: false };
      if (s.includes("lens maker")) return { refs: [J.ch9LensMaker], partial: false };
    }
  }

  // ===================== CHAPTER 10 =====================
  if (c === 10) {
    if (cat === "1m-mcq") {
      if (s.includes("maximum intensity") || s.includes("sustained interference")) return { refs: [J.ch10Interf], partial: false };
      if (s.includes("wavefront")) return { refs: [J.ch10Wavefront, J.ch10ThinPrism], partial: false };
      if (s.includes("polaroids") || s.includes("unpolarised")) return { refs: [J.ch10Polaroids, J.ch10Malus], partial: false };
      if (s.includes("identify the correct statement")) return { refs: [J.ch10IntVsDiff, J.ch10Polaroids], partial: false };
      if (s.includes("undergoes refraction")) return { refs: [J.ch10Wavefront], partial: true, extraNotes: ["During refraction between media, frequency remains constant (set by the source), while speed v and wavelength λ change according to v = fλ."] };
      if (s.includes("diffraction") || s.includes("match column")) return { refs: [J.ch10IntVsDiff], partial: false };
    }
    if (cat === "1m-fib") {
      if (s.includes("wavefront")) return { refs: [J.ch10Wavefront], partial: false };
      if (s.includes("transverse") || s.includes("polarisation") || s.includes("light waves are")) return { refs: [J.ch10Polaroids], partial: false };
      if (s.includes("bending") || s.includes("diffraction")) return { refs: [J.ch10IntVsDiff], partial: false };
      if (s.includes("redistribution")) return { refs: [J.ch10Interf], partial: false };
    }
    if (cat === "2m-sa") {
      if (s.includes("polaroids")) return { refs: [J.ch10Polaroids], partial: false };
    }
    if (cat === "3m-sa") {
      if (s.includes("reflection")) return { refs: [J.ch10HuyRefl], partial: false };
    }
    if (cat === "5m-derivation") {
      if (s.includes("resultant displacement")) return { refs: [J.ch10Interf, J.ch10Polaroids], partial: false };
      if (s.includes("reflection")) return { refs: [J.ch10HuyRefl, J.ch10Interf], partial: false };
      if (s.includes("thin prism")) return { refs: [J.ch10Wavefront, J.ch10ThinPrism, J.ch10IntVsDiff], partial: false };
    }
  }

  // ===================== CHAPTER 11 =====================
  if (c === 11) {
    if (cat === "1m-mcq") {
      if (s.includes("graph") || s.includes("frequency")) return { refs: [J.ch11PeGraphs], partial: false };
      if (s.includes("emission")) return { refs: [J.ch11Emission], partial: false };
      if (s.includes("photon")) return { refs: [J.ch11Photon], partial: false };
      if (s.includes("de broglie")) return { refs: [J.ch11Matter], partial: false };
    }
    if (cat === "1m-fib") {
      if (s.includes("minimum energy")) return { refs: [J.ch11WorkFn], partial: false };
      if (s.includes("number of photoelectrons")) return { refs: [J.ch11PeResults], partial: false };
      if (s.includes("de broglie") || s.includes("material particles")) return { refs: [J.ch11Matter], partial: false };
      if (s.includes("photon") || s.includes("packet") || s.includes("deflect") || s.includes("particles of light")) return { refs: [J.ch11Photon], partial: false };
    }
    if (cat === "3m-sa") {
      if (s.includes("matter waves") || s.includes("de broglie")) return { refs: [J.ch11Matter], partial: false };
      if (s.includes("photon")) return { refs: [J.ch11Photon], partial: false };
      if (s.includes("experimental")) return { refs: [J.ch11PeResults], partial: false };
      if (s.includes("einstein")) return { refs: [J.ch11Einstein], partial: false };
    }
  }

  // ===================== CHAPTER 12 =====================
  if (c === 12) {
    if (cat === "1m-mcq") {
      if (s.includes("total energy") || s.includes("least for") || s.includes("free the electron")) return { refs: [J.ch12BohrE], partial: false };
      if (s.includes("kinetic energy") || s.includes("k and u") || s.includes("k > 0") || s.includes("k =")) return { refs: [J.ch12RuthE], partial: false };
      if (s.includes("rutherford")) return { refs: [J.ch12RuthLim], partial: false };
      if (s.includes("radius")) return { refs: [J.ch12BohrR], partial: false };
      if (s.includes("impact parameter")) return { refs: [J.ch12Impact], partial: false };
      if (s.includes("alpha particles")) return { refs: [J.ch12Impact], partial: true, extraNotes: ["Most α-particles pass undeviated because most of the atom is empty space."] };
      if (s.includes("revolving around the nucleus")) return { refs: [J.ch12RuthE], partial: false };
      if (s.includes("standing wave")) return { refs: [J.ch12DeBroglie], partial: false };
    }
    if (cat === "2m-sa") {
      if (s.includes("limitations of bohr")) return { refs: [J.ch12BohrLim], partial: false };
      if (s.includes("impact parameter")) return { refs: [J.ch12Impact], partial: false };
      if (s.includes("rutherford")) return { refs: [J.ch12RuthLim], partial: false };
      if (s.includes("negative sign")) return { refs: [J.ch12BohrE], partial: false };
    }
    if (cat === "3m-sa") {
      if (s.includes("de broglie")) return { refs: [J.ch12DeBroglie], partial: false };
    }
  }

  // ===================== CHAPTER 13 =====================
  if (c === 13) {
    if (cat === "1m-mcq") {
      if (s.includes("isobar") || s.includes("isotone") || s.includes("isotope") || s.includes("same atomic") || s.includes("same number of neutrons") || s.includes("pairs of nuclei")) return { refs: [J.ch13Iso], partial: false };
      if (s.includes("binding energy")) return { refs: [J.ch13BeCurve], partial: false };
      if (s.includes("volume") || s.includes("densities")) return { refs: [J.ch13SizeDens], partial: false };
      if (s.includes("decay") || s.includes("helium nucleus")) return { refs: [J.ch13Radio], partial: false };
    }
    if (cat === "3m-sa") {
      if (s.includes("differentiate")) return { refs: [J.ch13FissFus], partial: false };
      if (s.includes("nuclear fission and fusion")) return { refs: [J.ch13FissFus, J.ch13FissionRxn], partial: false };
      if (s.includes("one atomic mass unit") || s.includes("1 u")) return { refs: [J.ch13Amu931], partial: false };
      if (s.includes("radioactive decay")) return { refs: [J.ch13Radio], partial: false };
      if (s.includes("binding energy") && s.includes("mass defect")) return { refs: [J.ch13MassDef], partial: false };
    }
  }

  // ===================== CHAPTER 14 =====================
  if (c === 14) {
    if (cat === "1m-mcq") {
      if (s.includes("reverse bias")) return { refs: [J.ch14RevBias], partial: false };
      if (s.includes("forward bias") || s.includes("cut-in voltage")) return { refs: [J.ch14FwdBias], partial: false };
      if (s.includes("energy gap") || s.includes("energy band")) return { refs: [J.ch14Bands5m], partial: false };
      if (s.includes("intrinsic") || s.includes("doping") || s.includes("adding impurity")) return { refs: [J.ch14IntrDef], partial: false };
      if (s.includes("half of the input ac")) return { refs: [J.ch14Hwr5m], partial: false };
    }
    if (cat === "2m-sa") {
      if (s.includes("p-type and n-type")) return { refs: [J.ch14PVsN], partial: false };
      if (s.includes("intrinsic and extrinsic")) return { refs: [J.ch14IntrVsExt], partial: false };
      if (s.includes("dopants")) return { refs: [J.ch14IntrDef, J.ch14Ptype], partial: false };
      if (s.includes("energy gap")) return { refs: [J.ch14BandOrig, J.ch14Bands5m], partial: false };
      if (s.includes("majority")) return { refs: [J.ch14PVsN], partial: false };
      if (s.includes("forward bias")) return { refs: [J.ch14FwdBias], partial: false };
      if (s.includes("half wave") && s.includes("full wave")) return { refs: [J.ch14Hwr5m], partial: true, extraNotes: ["Half-wave rectifier uses 1 diode and rectifies only one half-cycle (output ripple frequency = f).", "Full-wave rectifier uses 2 diodes (centre-tap) and rectifies both half-cycles (output ripple frequency = 2f, higher efficiency ~81.2% vs ~40.6%)."] };
    }
    if (cat === "5m-derivation") {
      if (s.includes("half-wave rectifier")) return { refs: [J.ch14Hwr5m], partial: false };
      if (s.includes("energy bands")) return { refs: [J.ch14BandOrig, J.ch14Bands5m], partial: false };
      if (s.includes("p-type semiconductor")) return { refs: [J.ch14Ptype, J.ch14RevBias], partial: false, extraNotes: ["(a) Forward bias decreases the width of the depletion layer.", "(b) Reverse bias increases the width of the depletion layer."] };
      if (s.includes("intrinsic semiconductor and extrinsic")) return { refs: [J.ch14IntrVsExt], partial: true, extraNotes: ["Draw n-type energy band diagram (donor level E_D just below C.B.) and p-type energy band diagram (acceptor level E_A just above V.B.) as shown in the SVG diagram below."] };
    }
  }

  return null;
}

// Normalize a stem prefix + numbers so exact repeat twins inherit fuller step-by-step derivations
function twinKey(q: PhysicsQuestion): string {
  const stemNorm = q.stem
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, " ")
    .trim()
    .slice(0, 64);
  const nums = (q.stem.match(/\d+(?:\.\d+)?/g) || []).join(",");
  return `${q.chapter}|${q.category}|${stemNorm}|${nums}`;
}

// Split semicolon-packed calculations into clear step-by-step lines and add KSEEB exam-scoring detail
function expandSteps(
  q: PhysicsQuestion,
  base: PhysicsAnswer,
  richestSteps: string[]
): string[] {
  const sourceSteps =
    richestSteps.length > base.steps.length ? richestSteps : base.steps;

  // Split dense "; " packed lines into readable individual calculation steps
  const expanded: string[] = [];
  for (const raw of sourceSteps) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    // Keep definitions/prose intact unless clearly packed with multiple equations
    if (trimmed.includes("; ") && trimmed.includes("=")) {
      const parts = trimmed
        .split(/;\s+/)
        .map((p) => p.trim())
        .filter(Boolean);
      if (parts.length >= 2) {
        for (const p of parts) {
          expanded.push(p.endsWith(".") || p.endsWith(")") ? p : `${p}.`);
        }
        continue;
      }
    }
    expanded.push(trimmed);
  }

  const finalAns = (base.finalAnswer || "").trim();
  const alreadyMentionsFinal =
    finalAns.length > 0 &&
    expanded.some((st) => st.toLowerCase().includes(finalAns.toLowerCase().slice(0, 20)));

  if (q.category === "1m-mcq" && expanded.length < 2 && finalAns) {
    expanded.push(`Correct option (${q.sourceTag}): ${finalAns}.`);
  } else if (q.category === "1m-fib" && expanded.length < 2 && finalAns) {
    expanded.push(`Exact term to fill in the blank: "${finalAns}" (1 mark).`);
  } else if (q.category === "2m-sa" && expanded.length < 3) {
    if (finalAns && !alreadyMentionsFinal) {
      expanded.push(`Key Result / Definition Summary: ${finalAns}.`);
    }
    expanded.push(
      `KSEEB Marking Tip (2M): State the exact definition/law (1 mark) and write the corresponding SI unit, formula, or labelled diagram/second point clearly (1 mark).`
    );
  } else if (q.category === "3m-sa" && expanded.length < 3) {
    if (finalAns && !alreadyMentionsFinal) {
      expanded.push(`Final Expression / Result: ${finalAns}.`);
    }
    expanded.push(
      `KSEEB Marking Tip (3M): Show the governing formula/diagram (1 mark), intermediate derivation or 3 distinct points (1 mark), and final expression with SI unit/symbols explained (1 mark).`
    );
  } else if (q.category === "5m-derivation" && expanded.length < 4) {
    if (finalAns && !alreadyMentionsFinal) {
      expanded.push(`Final Derived Expression: ${finalAns}.`);
    }
    expanded.push(
      `KSEEB Marking Split (5M): Neat labelled diagram & statement (1 mark) · Logical derivation steps (3 marks) · Final result with symbols defined and special/limiting case (1 mark).`
    );
  } else if (q.category === "5m-numerical" && expanded.length < 4) {
    if (finalAns && !alreadyMentionsFinal) {
      expanded.push(`Final Answer with SI Unit: ${finalAns}.`);
    }
    expanded.push(
      `KSEEB Numerical Scheme (5M): Write standard formula (1 mark) · Correct SI unit conversions & substitution (2 marks) · Arithmetic simplification & final answer with proper unit (2 marks).`
    );
  }

  return expanded;
}

export function applyJeevithOverlay(
  questions: PhysicsQuestion[],
  baseAnswers: Record<string, PhysicsAnswer>
): Record<string, PhysicsAnswer> {
  // Pre-index richest written steps across exact repeat twins so repeat papers stay equally thorough
  const richestByTwin: Record<string, string[]> = {};
  for (const q of questions) {
    const a = baseAnswers[q.id];
    if (!a || !a.steps?.length) continue;
    const key = twinKey(q);
    if (!richestByTwin[key] || a.steps.length > richestByTwin[key].length) {
      richestByTwin[key] = a.steps;
    }
  }

  const out: Record<string, PhysicsAnswer> = { ...baseAnswers };

  for (const q of questions) {
    const base = baseAnswers[q.id];
    if (!base) continue;

    const twinSteps = richestByTwin[twinKey(q)] ?? base.steps;
    const expandedSteps = expandSteps(q, base, twinSteps);

    // Priority #1: keep ALL Topper booklet answers untouched (just expand concise steps alongside scan)
    if (base.sourceType === "topper" || base.sourceType === "topper-plus-kseeb") {
      out[q.id] = { ...base, steps: expandedSteps };
      continue;
    }

    // Keep any already-curated Jeevith answer untouched (with expanded written steps)
    if (base.sourceType === "jeevith" || base.sourceType === "jeevith-plus-kseeb") {
      out[q.id] = { ...base, steps: expandedSteps };
      continue;
    }

    // Priority #2: upgrade kseeb-expert answers with real cropped Jeevith Publications scans + expanded KSEEB steps
    const hit = matchJeevithForQuestion(q);
    if (!hit) {
      out[q.id] = { ...base, steps: expandedSteps };
      continue;
    }

    const croppedImages: CroppedAnswerImage[] = hit.refs.map((r) => ({
      src: r.img,
      caption: `${r.caption} (${r.pageRef})`,
      marksCovered: r.marksCovered,
    }));
    const sourceRef = [...new Set(hit.refs.map((r) => r.pageRef))].join(" + ");

    out[q.id] = {
      ...base,
      sourceType: hit.partial ? "jeevith-plus-kseeb" : "jeevith",
      sourceRef: hit.partial
        ? `${sourceRef} · + KSEEB Scheme Completion`
        : sourceRef,
      croppedImages,
      steps: expandedSteps,
      ...(hit.extraNotes
        ? {
            additionalLabel: "Additional Point (KSEEB Scheme)",
            additionalPoints: [
              ...(base.additionalPoints ?? []),
              ...hit.extraNotes,
            ],
          }
        : {}),
    };
  }

  return out;
}
