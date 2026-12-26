import type { ReactNode } from "react";

interface PhysicsDiagramProps {
  diagramKey: string;
  caption?: string;
}

const STROKE = "#e2e8f0";
const ACCENT = "#22d3ee";
const ACCENT2 = "#fbbf24";
const ACCENT3 = "#34d399";
const MUTED = "#94a3b8";
const ROSE = "#fb7185";

function DiagramShell({
  title,
  viewBox = "0 0 420 200",
  children,
}: {
  title: string;
  viewBox?: string;
  children: ReactNode;
}) {
  return (
    <figure className="physics-diagram my-3 overflow-hidden rounded-xl border border-white/10 bg-[#0b1120]/90 p-3">
      <svg
        viewBox={viewBox}
        className="mx-auto block h-auto w-full max-w-[460px]"
        role="img"
        aria-label={title}
      >
        <defs>
          <marker id="arr-c" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 z" fill={ACCENT} />
          </marker>
          <marker id="arr-w" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 z" fill={STROKE} />
          </marker>
          <marker id="arr-a" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 z" fill={ACCENT2} />
          </marker>
          <marker id="arr-r" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
            <path d="M0,0 L7,3.5 L0,7 z" fill={ROSE} />
          </marker>
        </defs>
        {children}
      </svg>
      <figcaption className="mt-2 text-center text-[11px] font-medium text-slate-400">
        {title}
      </figcaption>
    </figure>
  );
}

export function PhysicsDiagram({ diagramKey, caption }: PhysicsDiagramProps) {
  switch (diagramKey) {
    case "ch1-field-lines":
      return (
        <DiagramShell title={caption ?? "Electric field lines: (a) positive point charge (b) electric dipole"} viewBox="0 0 440 190">
          {/* (a) positive charge */}
          <text x="105" y="18" fill={MUTED} fontSize="11" textAnchor="middle">(a) Positive point charge (+q)</text>
          <circle cx="105" cy="100" r="14" fill="rgba(34,211,238,0.18)" stroke={ACCENT} strokeWidth="1.5" />
          <text x="105" y="105" fill={STROKE} fontSize="13" fontWeight="bold" textAnchor="middle">+</text>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1={105 + Math.cos(rad) * 18}
                y1={100 + Math.sin(rad) * 18}
                x2={105 + Math.cos(rad) * 62}
                y2={100 + Math.sin(rad) * 62}
                stroke={ACCENT}
                strokeWidth="1.4"
                markerEnd="url(#arr-c)"
              />
            );
          })}
          {/* Divider */}
          <line x1="215" y1="22" x2="215" y2="178" stroke="rgba(255,255,255,0.12)" strokeDasharray="4 4" />
          {/* (b) dipole */}
          <text x="330" y="18" fill={MUTED} fontSize="11" textAnchor="middle">(b) Electric dipole (+q, −q)</text>
          <line x1="292" y1="100" x2="364" y2="100" stroke={ACCENT} strokeWidth="1.4" markerEnd="url(#arr-c)" />
          <path d="M286,90 C305,40 355,40 374,90" fill="none" stroke={ACCENT} strokeWidth="1.4" markerMid="url(#arr-c)" />
          <path d="M282,94 C290,15 370,15 378,94" fill="none" stroke={ACCENT} strokeWidth="1.3" />
          <path d="M286,110 C305,160 355,160 374,110" fill="none" stroke={ACCENT} strokeWidth="1.4" />
          <path d="M282,106 C290,185 370,185 378,106" fill="none" stroke={ACCENT} strokeWidth="1.3" />
          <line x1="242" y1="100" x2="266" y2="100" stroke={ACCENT} strokeWidth="1.2" markerStart="url(#arr-c)" />
          <line x1="394" y1="100" x2="418" y2="100" stroke={ACCENT} strokeWidth="1.2" markerStart="url(#arr-c)" />
          <circle cx="280" cy="100" r="12" fill="rgba(34,211,238,0.18)" stroke={ACCENT} strokeWidth="1.5" />
          <text x="280" y="105" fill={STROKE} fontSize="13" fontWeight="bold" textAnchor="middle">+</text>
          <circle cx="380" cy="100" r="12" fill="rgba(251,113,133,0.18)" stroke={ROSE} strokeWidth="1.5" />
          <text x="380" y="105" fill={STROKE} fontSize="14" fontWeight="bold" textAnchor="middle">−</text>
        </DiagramShell>
      );

    case "ch1-dipole-axial":
      return (
        <DiagramShell title={caption ?? "Electric field at axial point P due to an electric dipole"} viewBox="0 0 430 140">
          <line x1="40" y1="75" x2="395" y2="75" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="95" cy="75" r="10" fill="rgba(251,113,133,0.2)" stroke={ROSE} strokeWidth="1.5" />
          <text x="95" y="79" fill={STROKE} fontSize="11" textAnchor="middle">−q</text>
          <text x="95" y="100" fill={MUTED} fontSize="10" textAnchor="middle">A</text>
          <circle cx="155" cy="75" r="2.5" fill={STROKE} />
          <text x="155" y="96" fill={MUTED} fontSize="10" textAnchor="middle">O</text>
          <circle cx="215" cy="75" r="10" fill="rgba(34,211,238,0.2)" stroke={ACCENT} strokeWidth="1.5" />
          <text x="215" y="79" fill={STROKE} fontSize="11" textAnchor="middle">+q</text>
          <text x="215" y="100" fill={MUTED} fontSize="10" textAnchor="middle">B</text>
          <circle cx="330" cy="75" r="3.5" fill={ACCENT2} />
          <text x="330" y="96" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">P</text>
          <line x1="330" y1="75" x2="275" y2="75" stroke={ROSE} strokeWidth="1.8" markerEnd="url(#arr-r)" />
          <text x="292" y="64" fill={ROSE} fontSize="10" textAnchor="middle">E(−q)</text>
          <line x1="330" y1="75" x2="405" y2="75" stroke={ACCENT} strokeWidth="2" markerEnd="url(#arr-c)" />
          <text x="372" y="64" fill={ACCENT} fontSize="10" textAnchor="middle">E(+q)</text>
          <line x1="95" y1="114" x2="215" y2="114" stroke={MUTED} strokeWidth="1" />
          <text x="155" y="128" fill={STROKE} fontSize="10" textAnchor="middle">2a</text>
          <line x1="155" y1="42" x2="330" y2="42" stroke={ACCENT2} strokeWidth="1" markerEnd="url(#arr-a)" />
          <text x="242" y="34" fill={ACCENT2} fontSize="10" textAnchor="middle">r</text>
        </DiagramShell>
      );

    case "ch2-equipotential-dipole":
      return (
        <DiagramShell title={caption ?? "Equipotential surfaces (dashed) for an electric dipole"} viewBox="0 0 420 190">
          <ellipse cx="145" cy="95" rx="26" ry="28" fill="none" stroke={ACCENT2} strokeWidth="1.2" strokeDasharray="4 3" />
          <ellipse cx="132" cy="95" rx="46" ry="50" fill="none" stroke={ACCENT2} strokeWidth="1.2" strokeDasharray="4 3" />
          <ellipse cx="275" cy="95" rx="26" ry="28" fill="none" stroke={ACCENT2} strokeWidth="1.2" strokeDasharray="4 3" />
          <ellipse cx="288" cy="95" rx="46" ry="50" fill="none" stroke={ACCENT2} strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="210" y1="16" x2="210" y2="174" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="5 3" />
          <text x="218" y="28" fill={ACCENT} fontSize="10">V = 0</text>
          <circle cx="152" cy="95" r="11" fill="rgba(34,211,238,0.22)" stroke={ACCENT} strokeWidth="1.5" />
          <text x="152" y="99" fill={STROKE} fontSize="12" fontWeight="bold" textAnchor="middle">+</text>
          <circle cx="268" cy="95" r="11" fill="rgba(251,113,133,0.22)" stroke={ROSE} strokeWidth="1.5" />
          <text x="268" y="99" fill={STROKE} fontSize="13" fontWeight="bold" textAnchor="middle">−</text>
          <text x="210" y="185" fill={MUTED} fontSize="10" textAnchor="middle">Closer surfaces between charges indicate stronger E-field</text>
        </DiagramShell>
      );

    case "ch3-nonuniform-wire":
      return (
        <DiagramShell title={caption ?? "Question Figure [24-M3 Q4]: Non-uniform conductor carrying steady current I"} viewBox="0 0 420 130">
          <polygon points="75,56 335,34 335,96 75,74" fill="rgba(34,211,238,0.12)" stroke={STROKE} strokeWidth="1.8" />
          <ellipse cx="75" cy="65" rx="5" ry="9" fill="rgba(34,211,238,0.25)" stroke={STROKE} strokeWidth="1.4" />
          <ellipse cx="335" cy="65" rx="9" ry="31" fill="rgba(34,211,238,0.16)" stroke={STROKE} strokeWidth="1.4" />
          <line x1="25" y1="65" x2="72" y2="65" stroke={ACCENT} strokeWidth="2" markerEnd="url(#arr-c)" />
          <line x1="335" y1="65" x2="395" y2="65" stroke={ACCENT} strokeWidth="2" markerEnd="url(#arr-c)" />
          <text x="48" y="55" fill={ACCENT} fontSize="12" fontWeight="bold" textAnchor="middle">I</text>
          <text x="368" y="55" fill={ACCENT} fontSize="12" fontWeight="bold" textAnchor="middle">I</text>
          <text x="75" y="102" fill={ACCENT2} fontSize="12" fontWeight="bold" textAnchor="middle">A (narrow)</text>
          <text x="335" y="118" fill={ACCENT2} fontSize="12" fontWeight="bold" textAnchor="middle">B (wider)</text>
        </DiagramShell>
      );

    case "ch3-resistivity-temp":
      return (
        <DiagramShell title={caption ?? "Variation of resistivity (ρ) with temperature (T)"} viewBox="0 0 440 165">
          {/* (a) conductor */}
          <line x1="45" y1="130" x2="185" y2="130" stroke={STROKE} strokeWidth="1.4" markerEnd="url(#arr-w)" />
          <line x1="45" y1="130" x2="45" y2="25" stroke={STROKE} strokeWidth="1.4" markerEnd="url(#arr-w)" />
          <path d="M45,108 Q115,104 170,38" fill="none" stroke={ACCENT} strokeWidth="2.2" />
          <text x="115" y="150" fill={MUTED} fontSize="11" textAnchor="middle">(a) Metal / Conductor (T →)</text>
          <text x="28" y="34" fill={STROKE} fontSize="11">ρ</text>
          {/* (b) semiconductor */}
          <line x1="255" y1="130" x2="405" y2="130" stroke={STROKE} strokeWidth="1.4" markerEnd="url(#arr-w)" />
          <line x1="255" y1="130" x2="255" y2="25" stroke={STROKE} strokeWidth="1.4" markerEnd="url(#arr-w)" />
          <path d="M265,36 Q295,105 395,120" fill="none" stroke={ACCENT2} strokeWidth="2.2" />
          <text x="330" y="150" fill={MUTED} fontSize="11" textAnchor="middle">(b) Semiconductor (T →)</text>
          <text x="238" y="34" fill={STROKE} fontSize="11">ρ</text>
        </DiagramShell>
      );

    case "ch3-num-parallel-cells":
      return (
        <DiagramShell title={caption ?? "Question Figure [26-M3 / 25-M3 Q43]: Cells in parallel across 10 Ω"} viewBox="0 0 420 185">
          {/* Top branch: 2V, 1Ω */}
          <line x1="90" y1="35" x2="175" y2="35" stroke={STROKE} strokeWidth="1.6" />
          <line x1="175" y1="22" x2="175" y2="48" stroke={ACCENT} strokeWidth="2.2" />
          <line x1="185" y1="28" x2="185" y2="42" stroke={ACCENT} strokeWidth="2.2" />
          <line x1="185" y1="35" x2="215" y2="35" stroke={STROKE} strokeWidth="1.6" />
          <rect x="215" y="25" width="44" height="20" fill="none" stroke={ACCENT2} strokeWidth="1.6" />
          <text x="237" y="39" fill={STROKE} fontSize="10" textAnchor="middle">1 Ω</text>
          <text x="180" y="16" fill={ACCENT} fontSize="11" textAnchor="middle">2 V</text>
          <line x1="259" y1="35" x2="330" y2="35" stroke={STROKE} strokeWidth="1.6" />
          {/* Middle branch: 4V, 2Ω */}
          <line x1="90" y1="90" x2="175" y2="90" stroke={STROKE} strokeWidth="1.6" />
          <line x1="175" y1="77" x2="175" y2="103" stroke={ACCENT} strokeWidth="2.2" />
          <line x1="185" y1="83" x2="185" y2="97" stroke={ACCENT} strokeWidth="2.2" />
          <line x1="185" y1="90" x2="215" y2="90" stroke={STROKE} strokeWidth="1.6" />
          <rect x="215" y="80" width="44" height="20" fill="none" stroke={ACCENT2} strokeWidth="1.6" />
          <text x="237" y="94" fill={STROKE} fontSize="10" textAnchor="middle">2 Ω</text>
          <text x="180" y="71" fill={ACCENT} fontSize="11" textAnchor="middle">4 V</text>
          <line x1="259" y1="90" x2="330" y2="90" stroke={STROKE} strokeWidth="1.6" />
          {/* Bottom branch: 10Ω */}
          <line x1="90" y1="145" x2="175" y2="145" stroke={STROKE} strokeWidth="1.6" />
          <rect x="175" y="133" width="76" height="24" fill="rgba(52,211,153,0.1)" stroke={ACCENT3} strokeWidth="1.8" />
          <text x="213" y="149" fill={ACCENT3} fontSize="12" fontWeight="bold" textAnchor="middle">10 Ω</text>
          <line x1="251" y1="145" x2="330" y2="145" stroke={STROKE} strokeWidth="1.6" />
          {/* Vertical rails */}
          <line x1="90" y1="35" x2="90" y2="145" stroke={STROKE} strokeWidth="1.6" />
          <line x1="330" y1="35" x2="330" y2="145" stroke={STROKE} strokeWidth="1.6" />
        </DiagramShell>
      );

    case "ch3-num-wheatstone-10-5":
    case "ch3-num-wheatstone-10-20": {
      const is10_5 = diagramKey === "ch3-num-wheatstone-10-5";
      const ab = is10_5 ? "10 Ω" : "10 Ω";
      const bc = is10_5 ? "5 Ω" : "10 Ω";
      const ad = is10_5 ? "5 Ω" : "20 Ω";
      const dc = is10_5 ? "10 Ω" : "5 Ω";
      const mid = is10_5 ? "G = 5 Ω" : "5 Ω (I₃)";
      const src = is10_5 ? "10 V" : "Total I = 1 A";
      return (
        <DiagramShell title={caption ?? `Question Figure: Unbalanced Wheatstone bridge (${src})`} viewBox="0 0 420 205">
          <polygon points="100,90 210,25 320,90 210,155" fill="none" stroke={STROKE} strokeWidth="1.7" />
          <line x1="210" y1="25" x2="210" y2="155" stroke={ACCENT} strokeWidth="1.7" />
          <circle cx="210" cy="90" r="18" fill="#0b1120" stroke={ACCENT} strokeWidth="1.6" />
          <text x="210" y="94" fill={ACCENT} fontSize="10" fontWeight="bold" textAnchor="middle">{mid}</text>
          <text x="145" y="48" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">{ab}</text>
          <text x="275" y="48" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">{bc}</text>
          <text x="145" y="138" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">{ad}</text>
          <text x="275" y="138" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">{dc}</text>
          <text x="88" y="94" fill={STROKE} fontSize="11" fontWeight="bold" textAnchor="end">A</text>
          <text x="210" y="16" fill={STROKE} fontSize="11" fontWeight="bold" textAnchor="middle">B</text>
          <text x="332" y="94" fill={STROKE} fontSize="11" fontWeight="bold">C</text>
          <text x="210" y="170" fill={STROKE} fontSize="11" fontWeight="bold" textAnchor="middle">D</text>
          <polyline points="100,90 60,90 60,185 360,185 360,90 320,90" fill="none" stroke={STROKE} strokeWidth="1.4" />
          <rect x="172" y="174" width="76" height="22" fill="#0b1120" stroke={ACCENT3} strokeWidth="1.4" rx="4" />
          <text x="210" y="189" fill={ACCENT3} fontSize="10" fontWeight="bold" textAnchor="middle">{src}</text>
        </DiagramShell>
      );
    }

    case "ch3-num-network-24m2":
      return (
        <DiagramShell title={caption ?? "Question Figure [24-M2 Q43]: Multi-loop network (4V/2Ω, 2V/1Ω, central 10Ω)"} viewBox="0 0 430 190">
          <rect x="75" y="28" width="280" height="125" fill="none" stroke={STROKE} strokeWidth="1.6" />
          <line x1="215" y1="28" x2="215" y2="153" stroke={ACCENT} strokeWidth="1.6" />
          <rect x="115" y="18" width="46" height="20" fill="#0b1120" stroke={ACCENT2} strokeWidth="1.4" />
          <text x="138" y="32" fill={STROKE} fontSize="10" textAnchor="middle">6 Ω</text>
          <rect x="265" y="18" width="46" height="20" fill="#0b1120" stroke={ACCENT2} strokeWidth="1.4" />
          <text x="288" y="32" fill={STROKE} fontSize="10" textAnchor="middle">6 Ω</text>
          <rect x="115" y="143" width="46" height="20" fill="#0b1120" stroke={ACCENT2} strokeWidth="1.4" />
          <text x="138" y="157" fill={STROKE} fontSize="10" textAnchor="middle">4 Ω</text>
          <rect x="265" y="143" width="46" height="20" fill="#0b1120" stroke={ACCENT2} strokeWidth="1.4" />
          <text x="288" y="157" fill={STROKE} fontSize="10" textAnchor="middle">4 Ω</text>
          <rect x="191" y="75" width="48" height="28" fill="#0b1120" stroke={ACCENT} strokeWidth="1.6" />
          <text x="215" y="93" fill={ACCENT} fontSize="11" fontWeight="bold" textAnchor="middle">10 Ω</text>
          <text x="64" y="94" fill={ACCENT3} fontSize="10" textAnchor="end">4V, 2Ω</text>
          <text x="366" y="94" fill={ACCENT3} fontSize="10">2V, 1Ω</text>
        </DiagramShell>
      );

    case "ch4-galv-ammeter":
      return (
        <DiagramShell title={caption ?? "Conversion of galvanometer into an ammeter (low shunt S in parallel)"} viewBox="0 0 420 150">
          <line x1="40" y1="55" x2="380" y2="55" stroke={STROKE} strokeWidth="1.6" markerEnd="url(#arr-w)" />
          <circle cx="210" cy="55" r="20" fill="#0b1120" stroke={ACCENT} strokeWidth="1.8" />
          <text x="210" y="60" fill={ACCENT} fontSize="14" fontWeight="bold" textAnchor="middle">G</text>
          <polyline points="125,55 125,112 295,112 295,55" fill="none" stroke={STROKE} strokeWidth="1.6" />
          <rect x="175" y="100" width="70" height="24" fill="#0b1120" stroke={ACCENT2} strokeWidth="1.7" />
          <text x="210" y="116" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">Shunt S</text>
          <text x="78" y="45" fill={STROKE} fontSize="11" textAnchor="middle">I</text>
          <text x="160" y="45" fill={ACCENT} fontSize="11" textAnchor="middle">I_g</text>
          <text x="210" y="140" fill={MUTED} fontSize="10" textAnchor="middle">S = I_g · G / (I − I_g)  (I − I_g flows through S)</text>
        </DiagramShell>
      );

    case "ch4-parallel-wires":
      return (
        <DiagramShell title={caption ?? "Two parallel wires carrying currents I₁ & I₂ (magnetic field B & attractive force F)"} viewBox="0 0 420 175">
          <line x1="145" y1="20" x2="145" y2="155" stroke={ACCENT} strokeWidth="2.4" markerMid="url(#arr-c)" />
          <line x1="275" y1="20" x2="275" y2="155" stroke={ACCENT} strokeWidth="2.4" markerMid="url(#arr-c)" />
          <text x="132" y="46" fill={ACCENT} fontSize="12" fontWeight="bold" textAnchor="end">I₁</text>
          <text x="288" y="46" fill={ACCENT} fontSize="12" fontWeight="bold">I₂</text>
          <line x1="145" y1="90" x2="195" y2="90" stroke={ACCENT3} strokeWidth="2" markerEnd="url(#arr-w)" />
          <text x="172" y="80" fill={ACCENT3} fontSize="10" textAnchor="middle">F₁₂</text>
          <line x1="275" y1="90" x2="225" y2="90" stroke={ACCENT3} strokeWidth="2" markerEnd="url(#arr-w)" />
          <text x="248" y="80" fill={ACCENT3} fontSize="10" textAnchor="middle">F₂₁</text>
          <text x="275" y="128" fill={ROSE} fontSize="12" fontWeight="bold" textAnchor="middle">⊗ B₁</text>
          <text x="145" y="128" fill={ACCENT2} fontSize="12" fontWeight="bold" textAnchor="middle">⊙ B₂</text>
          <line x1="145" y1="158" x2="275" y2="158" stroke={MUTED} strokeWidth="1" />
          <text x="210" y="170" fill={MUTED} fontSize="10" textAnchor="middle">separation d · B₁ = μ₀I₁/(2πd) into page</text>
        </DiagramShell>
      );

    case "ch6-induced-loop":
      return (
        <DiagramShell title={caption ?? "Question Figure [24-M1 Q7]: Loop 'abc' beside wire carrying upward current I"} viewBox="0 0 420 155">
          <line x1="145" y1="140" x2="145" y2="20" stroke={ACCENT} strokeWidth="2.5" markerEnd="url(#arr-c)" />
          <text x="130" y="80" fill={ACCENT} fontSize="13" fontWeight="bold" textAnchor="end">I ↑</text>
          <polygon points="210,45 210,115 290,80" fill="rgba(251,191,36,0.12)" stroke={ACCENT2} strokeWidth="2" />
          <text x="200" y="42" fill={STROKE} fontSize="11">a</text>
          <text x="300" y="84" fill={STROKE} fontSize="11">b</text>
          <text x="200" y="125" fill={STROKE} fontSize="11">c</text>
          <text x="255" y="142" fill={MUTED} fontSize="10" textAnchor="middle">B inside loop is ⊗ (into plane); by Lenz's law I increasing → anticlockwise ('acb')</text>
        </DiagramShell>
      );

    case "ch6-ac-generator":
      return (
        <DiagramShell title={caption ?? "AC generator schematic and induced sinusoidal emf: e = e₀ sin ωt"} viewBox="0 0 440 165">
          <rect x="30" y="38" width="38" height="75" fill="rgba(251,113,133,0.18)" stroke={ROSE} strokeWidth="1.5" />
          <text x="49" y="80" fill={ROSE} fontSize="14" fontWeight="bold" textAnchor="middle">N</text>
          <rect x="162" y="38" width="38" height="75" fill="rgba(34,211,238,0.18)" stroke={ACCENT} strokeWidth="1.5" />
          <text x="181" y="80" fill={ACCENT} fontSize="14" fontWeight="bold" textAnchor="middle">S</text>
          <rect x="86" y="54" width="58" height="44" fill="none" stroke={ACCENT2} strokeWidth="2" />
          <text x="115" y="79" fill={ACCENT2} fontSize="10" textAnchor="middle">Coil (N, A)</text>
          <line x1="115" y1="30" x2="115" y2="122" stroke={MUTED} strokeWidth="1" strokeDasharray="3 3" />
          <text x="115" y="138" fill={MUTED} fontSize="10" textAnchor="middle">ω rotation</text>
          {/* Sine wave */}
          <line x1="238" y1="80" x2="418" y2="80" stroke={STROKE} strokeWidth="1.2" markerEnd="url(#arr-w)" />
          <line x1="250" y1="135" x2="250" y2="25" stroke={STROKE} strokeWidth="1.2" markerEnd="url(#arr-w)" />
          <path d="M250,80 C272,22 292,22 315,80 C338,138 358,138 380,80 C395,42 405,36 410,48" fill="none" stroke={ACCENT} strokeWidth="2.2" />
          <text x="330" y="148" fill={MUTED} fontSize="10" textAnchor="middle">e = NBAω sin ωt</text>
        </DiagramShell>
      );

    case "ch9-prism":
      return (
        <DiagramShell title={caption ?? "Refraction through a triangular glass prism at minimum deviation"} viewBox="0 0 420 175">
          <polygon points="120,145 210,25 300,145" fill="rgba(34,211,238,0.08)" stroke={STROKE} strokeWidth="1.8" />
          <text x="210" y="45" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">A</text>
          <polyline points="62,115 162,88 258,88 358,115" fill="none" stroke={ACCENT} strokeWidth="2" markerEnd="url(#arr-c)" />
          <line x1="162" y1="88" x2="255" y2="62" stroke={MUTED} strokeWidth="1" strokeDasharray="4 3" />
          <text x="112" y="92" fill={ACCENT} fontSize="10">i</text>
          <text x="308" y="92" fill={ACCENT} fontSize="10">e</text>
          <text x="210" y="81" fill={ACCENT3} fontSize="10" textAnchor="middle">parallel to base</text>
          <text x="210" y="164" fill={MUTED} fontSize="10" textAnchor="middle">At δ = D_m: i = e, r₁ = r₂ = A/2, n = sin((A+D_m)/2) / sin(A/2)</text>
        </DiagramShell>
      );

    case "ch9-compound-microscope":
      return (
        <DiagramShell title={caption ?? "Compound microscope ray diagram (image at near point D)"} viewBox="0 0 440 165">
          <line x1="20" y1="90" x2="420" y2="90" stroke={MUTED} strokeWidth="1.1" strokeDasharray="4 4" />
          {/* Objective lens */}
          <ellipse cx="120" cy="90" rx="6" ry="30" fill="rgba(34,211,238,0.16)" stroke={ACCENT} strokeWidth="1.6" />
          <text x="120" y="135" fill={ACCENT} fontSize="10" textAnchor="middle">Objective</text>
          {/* Eyepiece */}
          <ellipse cx="305" cy="90" rx="8" ry="44" fill="rgba(251,191,36,0.14)" stroke={ACCENT2} strokeWidth="1.6" />
          <text x="305" y="149" fill={ACCENT2} fontSize="10" textAnchor="middle">Eyepiece</text>
          {/* Object AB */}
          <line x1="72" y1="90" x2="72" y2="70" stroke={ACCENT3} strokeWidth="2.2" markerEnd="url(#arr-w)" />
          <text x="64" y="68" fill={ACCENT3} fontSize="10">AB</text>
          {/* Real image A'B' */}
          <line x1="230" y1="90" x2="230" y2="122" stroke={ROSE} strokeWidth="2" />
          <text x="230" y="136" fill={ROSE} fontSize="9" textAnchor="middle">A'B'</text>
          {/* Rays */}
          <polyline points="72,70 120,70 230,122 305,140" fill="none" stroke={ACCENT} strokeWidth="1.2" />
          <polyline points="72,70 230,122" fill="none" stroke={ACCENT} strokeWidth="1.2" />
          <text x="210" y="18" fill={MUTED} fontSize="10" textAnchor="middle">m = m₀ · mₑ ≈ (L / f₀)(1 + D / fₑ)</text>
        </DiagramShell>
      );

    case "ch10-huygens-reflection":
      return (
        <DiagramShell title={caption ?? "Huygens principle: plane wavefront reflection (∠i = ∠r)"} viewBox="0 0 420 165">
          <line x1="40" y1="125" x2="380" y2="125" stroke={STROKE} strokeWidth="2.2" />
          <line x1="125" y1="125" x2="235" y2="60" stroke={ACCENT} strokeWidth="2" />
          <line x1="125" y1="125" x2="235" y2="125" stroke="none" />
          <line x1="235" y1="60" x2="235" y2="125" stroke={MUTED} strokeWidth="1.3" strokeDasharray="3 3" />
          <line x1="125" y1="125" x2="125" y2="60" stroke={MUTED} strokeWidth="1.3" strokeDasharray="3 3" />
          <line x1="125" y1="60" x2="235" y2="125" stroke={ACCENT2} strokeWidth="2" />
          <path d="M125,125 A65,65 0 0,1 168,76" fill="none" stroke={ACCENT2} strokeWidth="1" strokeDasharray="3 3" />
          <text x="176" y="82" fill={ACCENT} fontSize="10">AB (incident)</text>
          <text x="195" y="114" fill={ACCENT2} fontSize="10">CD (reflected)</text>
          <text x="210" y="148" fill={MUTED} fontSize="10" textAnchor="middle">△ABC ≅ △ADC ⇒ sin i = sin r ⇒ ∠i = ∠r</text>
        </DiagramShell>
      );

    case "ch11-photoelectric-graphs":
      return (
        <DiagramShell title={caption ?? "Photoelectric graphs: (a) V₀ vs ν (slope = h/e)  (b) I vs intensity"} viewBox="0 0 440 165">
          {/* V0 vs v */}
          <line x1="45" y1="130" x2="185" y2="130" stroke={STROKE} strokeWidth="1.4" markerEnd="url(#arr-w)" />
          <line x1="45" y1="130" x2="45" y2="25" stroke={STROKE} strokeWidth="1.4" markerEnd="url(#arr-w)" />
          <line x1="88" y1="130" x2="170" y2="38" stroke={ACCENT} strokeWidth="2.2" />
          <text x="88" y="143" fill={ACCENT2} fontSize="10" textAnchor="middle">ν₀</text>
          <text x="24" y="34" fill={STROKE} fontSize="10">V₀</text>
          <text x="115" y="156" fill={MUTED} fontSize="10" textAnchor="middle">slope = h/e</text>
          {/* I vs intensity */}
          <line x1="255" y1="130" x2="405" y2="130" stroke={STROKE} strokeWidth="1.4" markerEnd="url(#arr-w)" />
          <line x1="255" y1="130" x2="255" y2="25" stroke={STROKE} strokeWidth="1.4" markerEnd="url(#arr-w)" />
          <line x1="255" y1="130" x2="385" y2="36" stroke={ACCENT3} strokeWidth="2.2" />
          <text x="234" y="34" fill={STROKE} fontSize="10">I</text>
          <text x="330" y="156" fill={MUTED} fontSize="10" textAnchor="middle">Photocurrent ∝ Intensity</text>
        </DiagramShell>
      );

    case "ch12-bohr-standing-wave":
      return (
        <DiagramShell title={caption ?? "Question Figure [24-M2 Q13]: de Broglie standing wave (n = 4 complete wavelengths)"} viewBox="0 0 360 205">
          <circle cx="180" cy="100" r="64" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="4 4" />
          <path
            d={(() => {
              const pts: string[] = [];
              for (let i = 0; i <= 180; i++) {
                const theta = (i / 180) * Math.PI * 2;
                const r = 64 + 11 * Math.sin(4 * theta);
                const x = 180 + r * Math.cos(theta);
                const y = 100 + r * Math.sin(theta);
                pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
              }
              return pts.join(" ") + " Z";
            })()}
            fill="none"
            stroke={ACCENT}
            strokeWidth="2.2"
          />
          <circle cx="180" cy="100" r="5" fill={ACCENT2} />
          <text x="180" y="190" fill={MUTED} fontSize="10" textAnchor="middle">2πrₙ = 4λ ⇒ n = 4, r₄ = 2λ/π</text>
        </DiagramShell>
      );

    case "ch14-hwr":
      return (
        <DiagramShell title={caption ?? "Half-wave rectifier circuit & input/output waveforms"} viewBox="0 0 440 165">
          <rect x="24" y="45" width="44" height="58" fill="none" stroke={MUTED} strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="46" y="77" fill={STROKE} fontSize="9" textAnchor="middle">AC</text>
          <line x1="68" y1="56" x2="112" y2="56" stroke={STROKE} strokeWidth="1.5" />
          <polygon points="112,44 112,68 134,56" fill="rgba(34,211,238,0.22)" stroke={ACCENT} strokeWidth="1.6" />
          <line x1="134" y1="44" x2="134" y2="68" stroke={ACCENT} strokeWidth="2" />
          <line x1="134" y1="56" x2="180" y2="56" stroke={STROKE} strokeWidth="1.5" />
          <rect x="168" y="64" width="24" height="32" fill="none" stroke={ACCENT2} strokeWidth="1.6" />
          <text x="200" y="84" fill={ACCENT2} fontSize="10">R_L</text>
          <line x1="180" y1="56" x2="180" y2="64" stroke={STROKE} strokeWidth="1.5" />
          <polyline points="180,96 180,104 68,104" fill="none" stroke={STROKE} strokeWidth="1.5" />
          {/* Waveforms */}
          <line x1="238" y1="58" x2="418" y2="58" stroke={MUTED} strokeWidth="1" />
          <path d="M242,58 C258,28 274,28 288,58 C302,88 318,88 334,58 C350,28 366,28 380,58 C394,88 408,88 416,58" fill="none" stroke={ACCENT2} strokeWidth="1.7" />
          <text x="236" y="34" fill={ACCENT2} fontSize="9" textAnchor="end">In</text>
          <line x1="238" y1="128" x2="418" y2="128" stroke={MUTED} strokeWidth="1" />
          <path d="M242,128 C258,98 274,98 288,128 L334,128 C350,98 366,98 380,128 L416,128" fill="none" stroke={ACCENT3} strokeWidth="2" />
          <text x="236" y="106" fill={ACCENT3} fontSize="9" textAnchor="end">Out</text>
        </DiagramShell>
      );

    case "ch14-energy-bands":
      return (
        <DiagramShell title={caption ?? "Energy band diagrams: (a) Conductor (b) Semiconductor (c) Insulator"} viewBox="0 0 440 165">
          {/* Conductor */}
          <rect x="28" y="45" width="90" height="42" fill="rgba(34,211,238,0.16)" stroke={ACCENT} strokeWidth="1.3" />
          <rect x="28" y="72" width="90" height="46" fill="rgba(251,191,36,0.16)" stroke={ACCENT2} strokeWidth="1.3" />
          <text x="73" y="62" fill={ACCENT} fontSize="9" textAnchor="middle">CB</text>
          <text x="73" y="108" fill={ACCENT2} fontSize="9" textAnchor="middle">VB</text>
          <text x="73" y="142" fill={MUTED} fontSize="10" textAnchor="middle">Conductor (E_g ≈ 0)</text>
          {/* Semiconductor */}
          <rect x="175" y="30" width="90" height="36" fill="rgba(34,211,238,0.16)" stroke={ACCENT} strokeWidth="1.3" />
          <rect x="175" y="92" width="90" height="36" fill="rgba(251,191,36,0.16)" stroke={ACCENT2} strokeWidth="1.3" />
          <text x="220" y="83" fill={STROKE} fontSize="9" textAnchor="middle">E_g &lt; 3 eV</text>
          <text x="220" y="142" fill={MUTED} fontSize="10" textAnchor="middle">Semiconductor</text>
          {/* Insulator */}
          <rect x="322" y="18" width="90" height="30" fill="rgba(34,211,238,0.16)" stroke={ACCENT} strokeWidth="1.3" />
          <rect x="322" y="102" width="90" height="28" fill="rgba(251,191,36,0.16)" stroke={ACCENT2} strokeWidth="1.3" />
          <text x="367" y="80" fill={ROSE} fontSize="9" textAnchor="middle">E_g &gt; 3 eV</text>
          <text x="367" y="142" fill={MUTED} fontSize="10" textAnchor="middle">Insulator</text>
        </DiagramShell>
      );

    case "ch14-impurity-bands":
      return (
        <DiagramShell title={caption ?? "Energy band diagrams at T > 0 K: (i) n-type  (ii) p-type semiconductor"} viewBox="0 0 440 160">
          {/* n-type */}
          <rect x="35" y="25" width="150" height="30" fill="rgba(34,211,238,0.15)" stroke={ACCENT} strokeWidth="1.3" />
          <text x="110" y="44" fill={ACCENT} fontSize="10" textAnchor="middle">CB (• • • electrons)</text>
          <line x1="35" y1="68" x2="185" y2="68" stroke={ACCENT3} strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="110" y="81" fill={ACCENT3} fontSize="9" textAnchor="middle">Donor level E_D (≈0.01–0.05 eV below CB)</text>
          <rect x="35" y="102" width="150" height="26" fill="rgba(251,191,36,0.15)" stroke={ACCENT2} strokeWidth="1.3" />
          <text x="110" y="119" fill={ACCENT2} fontSize="10" textAnchor="middle">VB</text>
          <text x="110" y="148" fill={MUTED} fontSize="10" textAnchor="middle">(i) n-type (T &gt; 0 K)</text>
          {/* p-type */}
          <rect x="255" y="25" width="150" height="30" fill="rgba(34,211,238,0.15)" stroke={ACCENT} strokeWidth="1.3" />
          <text x="330" y="44" fill={ACCENT} fontSize="10" textAnchor="middle">CB</text>
          <line x1="255" y1="88" x2="405" y2="88" stroke={ROSE} strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="330" y="81" fill={ROSE} fontSize="9" textAnchor="middle">Acceptor level E_A (≈0.01–0.05 eV above VB)</text>
          <rect x="255" y="102" width="150" height="26" fill="rgba(251,191,36,0.15)" stroke={ACCENT2} strokeWidth="1.3" />
          <text x="330" y="119" fill={ACCENT2} fontSize="10" textAnchor="middle">VB (○ ○ ○ holes)</text>
          <text x="330" y="148" fill={MUTED} fontSize="10" textAnchor="middle">(ii) p-type (T &gt; 0 K)</text>
        </DiagramShell>
      );

    case "lx25-q7-loop":
      return (
        <DiagramShell title={caption ?? "Question Figure [LX-2025 Q7]: Rectangular loop moving out of uniform B-field"} viewBox="0 0 420 170">
          <rect x="48" y="20" width="185" height="130" fill="rgba(34,211,238,0.06)" stroke="rgba(34,211,238,0.28)" strokeDasharray="4 3" />
          {[35, 62, 89, 116, 142].map((y) =>
            [70, 105, 140, 175, 210].map((x) => (
              <text key={`${x}-${y}`} x={x} y={y} fill={ACCENT} fontSize="13" textAnchor="middle">×</text>
            ))
          )}
          <rect x="145" y="48" width="135" height="72" fill="none" stroke={ACCENT2} strokeWidth="2.2" />
          <line x1="280" y1="84" x2="352" y2="84" stroke={STROKE} strokeWidth="2" markerEnd="url(#arr-w)" />
          <text x="364" y="88" fill={STROKE} fontSize="12" fontWeight="bold">v⃗</text>
          <text x="140" y="164" fill={MUTED} fontSize="10" textAnchor="middle">Uniform magnetic field (⊗)</text>
          <text x="320" y="164" fill={MUTED} fontSize="10" textAnchor="middle">Field-free region</text>
        </DiagramShell>
      );

    case "h25-q6-wire-ring":
      return (
        <DiagramShell title={caption ?? "Question Figure [H2-2025 Q6]: Straight wire with increasing current i along axis of metal ring"} viewBox="0 0 360 175">
          <ellipse cx="180" cy="112" rx="82" ry="26" fill="rgba(34,211,238,0.08)" stroke={STROKE} strokeWidth="2" />
          <circle cx="180" cy="112" r="2.8" fill={ACCENT2} />
          <line x1="180" y1="158" x2="180" y2="122" stroke={ACCENT} strokeWidth="2" />
          <line x1="180" y1="112" x2="180" y2="26" stroke={ACCENT} strokeWidth="2.2" markerEnd="url(#arr-c)" />
          <text x="194" y="46" fill={ACCENT} fontSize="13" fontWeight="bold">i ↑ (increasing)</text>
          <text x="180" y="168" fill={MUTED} fontSize="10" textAnchor="middle">Circular conducting ring (viewed from above)</text>
        </DiagramShell>
      );

    case "h25-q42-cap-square":
      return (
        <DiagramShell title={caption ?? "Question Figure [H2-2025 Q42]: Network of four 9 μF capacitors connected to 300 V"} viewBox="0 0 400 185">
          {/* Top B-C capacitor */}
          <line x1="110" y1="38" x2="188" y2="38" stroke={STROKE} strokeWidth="1.7" />
          <line x1="188" y1="24" x2="188" y2="52" stroke={ACCENT} strokeWidth="2.4" />
          <line x1="202" y1="24" x2="202" y2="52" stroke={ACCENT} strokeWidth="2.4" />
          <line x1="202" y1="38" x2="290" y2="38" stroke={STROKE} strokeWidth="1.7" />
          {/* Left A-B capacitor */}
          <line x1="110" y1="38" x2="110" y2="80" stroke={STROKE} strokeWidth="1.7" />
          <line x1="96" y1="80" x2="124" y2="80" stroke={ACCENT} strokeWidth="2.4" />
          <line x1="96" y1="94" x2="124" y2="94" stroke={ACCENT} strokeWidth="2.4" />
          <line x1="110" y1="94" x2="110" y2="136" stroke={STROKE} strokeWidth="1.7" />
          {/* Right C-D capacitor */}
          <line x1="290" y1="38" x2="290" y2="80" stroke={STROKE} strokeWidth="1.7" />
          <line x1="276" y1="80" x2="304" y2="80" stroke={ACCENT} strokeWidth="2.4" />
          <line x1="276" y1="94" x2="304" y2="94" stroke={ACCENT} strokeWidth="2.4" />
          <line x1="290" y1="94" x2="290" y2="136" stroke={STROKE} strokeWidth="1.7" />
          {/* Bottom A-D capacitor */}
          <line x1="110" y1="136" x2="188" y2="136" stroke={STROKE} strokeWidth="1.7" />
          <line x1="188" y1="122" x2="188" y2="150" stroke={ACCENT} strokeWidth="2.4" />
          <line x1="202" y1="122" x2="202" y2="150" stroke={ACCENT} strokeWidth="2.4" />
          <line x1="202" y1="136" x2="290" y2="136" stroke={STROKE} strokeWidth="1.7" />
          {/* Supply 300V across A-D */}
          <polyline points="110,136 110,170 172,170" fill="none" stroke={ACCENT2} strokeWidth="1.5" />
          <polyline points="290,136 290,170 228,170" fill="none" stroke={ACCENT2} strokeWidth="1.5" />
          <text x="200" y="174" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">300 V</text>
          <text x="96" y="42" fill={STROKE} fontSize="11" fontWeight="bold" textAnchor="end">B</text>
          <text x="304" y="42" fill={STROKE} fontSize="11" fontWeight="bold">C</text>
          <text x="96" y="140" fill={STROKE} fontSize="11" fontWeight="bold" textAnchor="end">A</text>
          <text x="304" y="140" fill={STROKE} fontSize="11" fontWeight="bold">D</text>
          <text x="195" y="18" fill={ACCENT} fontSize="10" textAnchor="middle">Each capacitor = 9 μF</text>
        </DiagramShell>
      );

    case "x125-q7-vi-wave":
      return (
        <DiagramShell title={caption ?? "Question Figure [X1-2025 Q7]: Voltage v and current i vs ωt in an AC circuit"} viewBox="0 0 420 165">
          <line x1="40" y1="88" x2="395" y2="88" stroke={STROKE} strokeWidth="1.3" markerEnd="url(#arr-w)" />
          <line x1="48" y1="145" x2="48" y2="20" stroke={STROKE} strokeWidth="1.3" markerEnd="url(#arr-w)" />
          <path d="M48,88 C92,20 132,20 176,88 C220,156 260,156 304,88 C332,45 352,35 370,45" fill="none" stroke={ACCENT} strokeWidth="2.2" />
          <path d="M48,88 C92,46 132,46 176,88 C220,130 260,130 304,88 C332,62 352,56 370,62" fill="none" stroke={ACCENT2} strokeWidth="2" />
          <text x="32" y="34" fill={ACCENT} fontSize="10">v₀</text>
          <text x="32" y="56" fill={ACCENT2} fontSize="10">i₀</text>
          <text x="64" y="24" fill={MUTED} fontSize="10">v or i</text>
          <text x="404" y="92" fill={MUTED} fontSize="10">ωt</text>
          <text x="275" y="28" fill={ACCENT} fontSize="10">Voltage (v)</text>
          <text x="275" y="42" fill={ACCENT2} fontSize="10">Current (i)</text>
        </DiagramShell>
      );

    case "26e204-q9-prism-graph":
      return (
        <DiagramShell title={caption ?? "Question Figure [26E204 Q9]: Angle of deviation (δ) vs angle of incidence (i)"} viewBox="0 0 400 175">
          <line x1="65" y1="145" x2="360" y2="145" stroke={STROKE} strokeWidth="1.4" markerEnd="url(#arr-w)" />
          <line x1="65" y1="145" x2="65" y2="20" stroke={STROKE} strokeWidth="1.4" markerEnd="url(#arr-w)" />
          <path d="M135,52 Q212,118 320,62" fill="none" stroke={ACCENT} strokeWidth="2.2" />
          <line x1="65" y1="52" x2="135" y2="52" stroke={MUTED} strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="135" y1="52" x2="135" y2="145" stroke={MUTED} strokeWidth="1.1" strokeDasharray="3 3" />
          <line x1="65" y1="88" x2="215" y2="88" stroke={ACCENT2} strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="215" y1="88" x2="215" y2="145" stroke={ACCENT2} strokeWidth="1.2" strokeDasharray="4 3" />
          <text x="55" y="56" fill={STROKE} fontSize="10" textAnchor="end">42°</text>
          <text x="55" y="92" fill={ACCENT2} fontSize="10" fontWeight="bold" textAnchor="end">38°</text>
          <text x="135" y="159" fill={STROKE} fontSize="10" textAnchor="middle">30°</text>
          <text x="215" y="159" fill={ACCENT2} fontSize="10" fontWeight="bold" textAnchor="middle">45°</text>
          <text x="22" y="82" fill={MUTED} fontSize="10" transform="rotate(-90 22,82)" textAnchor="middle">Angle of deviation</text>
          <text x="285" y="164" fill={MUTED} fontSize="10">Angle of incidence →</text>
        </DiagramShell>
      );

    case "a124-q46-wheatstone":
      return (
        <DiagramShell title={caption ?? "Question Figure [A1-2024 Q46]: Wheatstone bridge ABCD (AB=10Ω, BC=20Ω, CD=15Ω, DA=5Ω, G=10Ω, 10V)"} viewBox="0 0 420 205">
          <polygon points="100,90 210,25 320,90 210,155" fill="none" stroke={STROKE} strokeWidth="1.7" />
          <line x1="210" y1="25" x2="210" y2="155" stroke={ACCENT} strokeWidth="1.7" />
          <circle cx="210" cy="90" r="18" fill="#0b1120" stroke={ACCENT} strokeWidth="1.6" />
          <text x="210" y="94" fill={ACCENT} fontSize="10" fontWeight="bold" textAnchor="middle">G = 10 Ω</text>
          <text x="145" y="48" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">10 Ω</text>
          <text x="275" y="48" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">20 Ω</text>
          <text x="145" y="138" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">5 Ω</text>
          <text x="275" y="138" fill={ACCENT2} fontSize="11" fontWeight="bold" textAnchor="middle">15 Ω</text>
          <text x="88" y="94" fill={STROKE} fontSize="11" fontWeight="bold" textAnchor="end">A</text>
          <text x="210" y="16" fill={STROKE} fontSize="11" fontWeight="bold" textAnchor="middle">B</text>
          <text x="332" y="94" fill={STROKE} fontSize="11" fontWeight="bold">C</text>
          <text x="210" y="170" fill={STROKE} fontSize="11" fontWeight="bold" textAnchor="middle">D</text>
          <polyline points="100,90 60,90 60,185 360,185 360,90 320,90" fill="none" stroke={STROKE} strokeWidth="1.4" />
          <rect x="176" y="174" width="68" height="22" fill="#0b1120" stroke={ACCENT3} strokeWidth="1.4" rx="4" />
          <text x="210" y="189" fill={ACCENT3} fontSize="10" fontWeight="bold" textAnchor="middle">10 V (E)</text>
        </DiagramShell>
      );

    case "ch1-shell-gauss":
      return (
        <DiagramShell title={caption ?? "Gaussian spherical surface (radius r > R) enclosing uniformly charged thin spherical shell (radius R)"} viewBox="0 0 380 185">
          <circle cx="190" cy="92" r="42" fill="rgba(251,191,36,0.12)" stroke={ACCENT2} strokeWidth="2.2" />
          <circle cx="190" cy="92" r="76" fill="none" stroke={ACCENT} strokeWidth="1.5" strokeDasharray="5 4" />
          <circle cx="190" cy="92" r="2.5" fill={STROKE} />
          <text x="196" y="102" fill={STROKE} fontSize="10">O</text>
          <line x1="190" y1="92" x2="220" y2="62" stroke={ACCENT2} strokeWidth="1.3" />
          <text x="210" y="72" fill={ACCENT2} fontSize="10">R</text>
          <line x1="190" y1="92" x2="266" y2="92" stroke={ACCENT} strokeWidth="1.4" />
          <text x="242" y="105" fill={ACCENT} fontSize="10">r</text>
          <line x1="266" y1="92" x2="314" y2="92" stroke={ACCENT3} strokeWidth="2" markerEnd="url(#arr-w)" />
          <text x="298" y="83" fill={ACCENT3} fontSize="10">E⃗, dS⃗</text>
          <text x="190" y="180" fill={MUTED} fontSize="10" textAnchor="middle">Outside: E = q/(4πε₀r²) · Inside shell (r &lt; R): q_enc = 0 ⇒ E = 0</text>
        </DiagramShell>
      );

    case "ch7-ac-resistor":
      return (
        <DiagramShell title={caption ?? "Purely resistive AC circuit: voltage and current in phase (φ = 0, P_avg = V_rms I_rms)"} viewBox="0 0 420 155">
          <circle cx="72" cy="78" r="18" fill="none" stroke={ACCENT} strokeWidth="1.6" />
          <path d="M62,78 Q67,68 72,78 T82,78" fill="none" stroke={ACCENT} strokeWidth="1.6" />
          <polyline points="72,60 72,34 176,34 176,120 72,120 72,96" fill="none" stroke={STROKE} strokeWidth="1.5" />
          <rect x="158" y="56" width="36" height="42" fill="#0b1120" stroke={ACCENT2} strokeWidth="1.8" />
          <text x="176" y="81" fill={ACCENT2} fontSize="12" fontWeight="bold" textAnchor="middle">R</text>
          {/* In-phase waveforms */}
          <line x1="230" y1="78" x2="395" y2="78" stroke={STROKE} strokeWidth="1.2" markerEnd="url(#arr-w)" />
          <line x1="240" y1="132" x2="240" y2="24" stroke={STROKE} strokeWidth="1.2" markerEnd="url(#arr-w)" />
          <path d="M240,78 C268,26 294,26 320,78 C346,130 372,130 390,78" fill="none" stroke={ACCENT} strokeWidth="2" />
          <path d="M240,78 C268,45 294,45 320,78 C346,111 372,111 390,78" fill="none" stroke={ACCENT2} strokeWidth="1.8" strokeDasharray="4 2" />
          <text x="315" y="146" fill={MUTED} fontSize="10" textAnchor="middle">φ = 0° · cos φ = 1 (v &amp; i in phase)</text>
        </DiagramShell>
      );

    case "ch9-concave-mirror":
      return (
        <DiagramShell title={caption ?? "Mirror equation ray diagram for concave mirror: 1/v + 1/u = 1/f"} viewBox="0 0 430 175">
          <line x1="25" y1="92" x2="385" y2="92" stroke={MUTED} strokeWidth="1.2" strokeDasharray="4 3" />
          <path d="M335,28 A115,115 0 0,1 335,156" fill="none" stroke={STROKE} strokeWidth="2.4" />
          <circle cx="245" cy="92" r="2.5" fill={ACCENT2} />
          <text x="245" y="84" fill={ACCENT2} fontSize="10" textAnchor="middle">F</text>
          <circle cx="155" cy="92" r="2.5" fill={ACCENT2} />
          <text x="155" y="84" fill={ACCENT2} fontSize="10" textAnchor="middle">C</text>
          <text x="358" y="96" fill={STROKE} fontSize="10">P</text>
          {/* Object AB */}
          <line x1="92" y1="92" x2="92" y2="48" stroke={ACCENT3} strokeWidth="2.2" markerEnd="url(#arr-w)" />
          <text x="84" y="45" fill={ACCENT3} fontSize="10">A</text>
          <text x="84" y="105" fill={ACCENT3} fontSize="10">B</text>
          {/* Image A'B' */}
          <line x1="192" y1="92" x2="192" y2="119" stroke={ROSE} strokeWidth="2" />
          <text x="192" y="132" fill={ROSE} fontSize="10" textAnchor="middle">A'B'</text>
          {/* Rays */}
          <polyline points="92,48 343,48 192,119" fill="none" stroke={ACCENT} strokeWidth="1.3" />
          <polyline points="92,48 348,92 192,119" fill="none" stroke={ACCENT2} strokeWidth="1.2" />
          <text x="210" y="164" fill={MUTED} fontSize="10" textAnchor="middle">Similar △s A'B'F &amp; MPF and A'B'P &amp; ABP ⇒ 1/v + 1/u = 1/f</text>
        </DiagramShell>
      );

    case "ch9-tir-cone":
      return (
        <DiagramShell title={caption ?? "TIR circular illuminated patch at water surface: R = h tan i_c"} viewBox="0 0 380 175">
          <rect x="45" y="54" width="290" height="95" fill="rgba(34,211,238,0.08)" />
          <line x1="45" y1="54" x2="335" y2="54" stroke={ACCENT} strokeWidth="2" />
          <circle cx="190" cy="134" r="5" fill={ACCENT2} />
          <text x="206" y="140" fill={ACCENT2} fontSize="10">Bulb (h = 80 cm)</text>
          <line x1="190" y1="134" x2="190" y2="54" stroke={MUTED} strokeWidth="1.1" strokeDasharray="3 3" />
          <polyline points="190,134 102,54 48,54" fill="none" stroke={ACCENT2} strokeWidth="1.7" />
          <polyline points="190,134 278,54 332,54" fill="none" stroke={ACCENT2} strokeWidth="1.7" />
          <text x="190" y="42" fill={ACCENT3} fontSize="10" textAnchor="middle">Radius R = h / √(n² − 1)</text>
          <text x="155" y="88" fill={STROKE} fontSize="10">i_c</text>
          <text x="190" y="166" fill={MUTED} fontSize="10" textAnchor="middle">sin i_c = 1/n (water n = 1.33)</text>
        </DiagramShell>
      );

    case "ch9-prism-dev-graph":
      return (
        <DiagramShell title={caption ?? "Variation of angle of deviation (δ) with angle of incidence (i) in a prism"} viewBox="0 0 390 165">
          <line x1="55" y1="132" x2="345" y2="132" stroke={STROKE} strokeWidth="1.3" markerEnd="url(#arr-w)" />
          <line x1="55" y1="132" x2="55" y2="20" stroke={STROKE} strokeWidth="1.3" markerEnd="url(#arr-w)" />
          <path d="M98,42 C145,108 188,108 295,46" fill="none" stroke={ACCENT} strokeWidth="2.2" />
          <circle cx="176" cy="91" r="3.5" fill={ACCENT2} />
          <line x1="55" y1="91" x2="176" y2="91" stroke={ACCENT2} strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="176" y1="91" x2="176" y2="132" stroke={ACCENT2} strokeWidth="1.2" strokeDasharray="3 3" />
          <text x="48" y="95" fill={ACCENT2} fontSize="10" textAnchor="end">D_m</text>
          <text x="176" y="146" fill={ACCENT2} fontSize="10" textAnchor="middle">i = e</text>
          <text x="200" y="158" fill={MUTED} fontSize="10" textAnchor="middle">n = sin[(A + D_m)/2] / sin(A/2)</text>
        </DiagramShell>
      );

    case "ch12-bohr-orbits":
      return (
        <DiagramShell title={caption ?? "Bohr stationary orbits & quantized energy levels: ΔE = hν = E_i − E_f"} viewBox="0 0 420 175">
          <circle cx="105" cy="90" r="18" fill="none" stroke={ACCENT} strokeWidth="1.3" />
          <circle cx="105" cy="90" r="36" fill="none" stroke={ACCENT2} strokeWidth="1.3" />
          <circle cx="105" cy="90" r="56" fill="none" stroke={ACCENT3} strokeWidth="1.3" />
          <circle cx="105" cy="90" r="4" fill={ROSE} />
          <text x="105" y="162" fill={MUTED} fontSize="10" textAnchor="middle">r_n = n² r₁ (mvr = nh/2π)</text>
          {/* Energy levels */}
          <line x1="215" y1="42" x2="365" y2="42" stroke={ACCENT3} strokeWidth="1.6" />
          <text x="372" y="45" fill={ACCENT3} fontSize="10">E₃ = −1.51 eV</text>
          <line x1="215" y1="78" x2="365" y2="78" stroke={ACCENT2} strokeWidth="1.6" />
          <text x="372" y="81" fill={ACCENT2} fontSize="10">E₂ = −3.40 eV</text>
          <line x1="215" y1="138" x2="365" y2="138" stroke={ACCENT} strokeWidth="1.8" />
          <text x="372" y="141" fill={ACCENT} fontSize="10">E₁ = −13.6 eV</text>
          <line x1="285" y1="42" x2="285" y2="134" stroke={ROSE} strokeWidth="1.8" markerEnd="url(#arr-r)" />
          <text x="294" y="96" fill={ROSE} fontSize="10">hν = E_i − E_f</text>
        </DiagramShell>
      );

    case "ch14-fwr":
      return (
        <DiagramShell title={caption ?? "Full-wave rectifier circuit (D₁, D₂ + centre-tap transformer) and input/output waveforms"} viewBox="0 0 440 175">
          {/* Top D1 */}
          <line x1="60" y1="44" x2="110" y2="44" stroke={STROKE} strokeWidth="1.5" />
          <polygon points="110,34 110,54 130,44" fill="rgba(34,211,238,0.22)" stroke={ACCENT} strokeWidth="1.5" />
          <line x1="130" y1="34" x2="130" y2="54" stroke={ACCENT} strokeWidth="2" />
          <polyline points="130,44 164,44 164,84" fill="none" stroke={STROKE} strokeWidth="1.5" />
          {/* Bottom D2 */}
          <line x1="60" y1="124" x2="110" y2="124" stroke={STROKE} strokeWidth="1.5" />
          <polygon points="110,114 110,134 130,124" fill="rgba(34,211,238,0.22)" stroke={ACCENT} strokeWidth="1.5" />
          <line x1="130" y1="114" x2="130" y2="134" stroke={ACCENT} strokeWidth="2" />
          <polyline points="130,124 164,124 164,84" fill="none" stroke={STROKE} strokeWidth="1.5" />
          {/* Centre tap & RL */}
          <line x1="60" y1="84" x2="195" y2="84" stroke={MUTED} strokeWidth="1.4" />
          <rect x="195" y="72" width="24" height="24" fill="#0b1120" stroke={ACCENT2} strokeWidth="1.5" />
          <text x="207" y="109" fill={ACCENT2} fontSize="10" textAnchor="middle">R_L</text>
          <text x="120" y="27" fill={ACCENT} fontSize="10" textAnchor="middle">D₁</text>
          <text x="120" y="148" fill={ACCENT} fontSize="10" textAnchor="middle">D₂</text>
          <text x="48" y="88" fill={MUTED} fontSize="9" textAnchor="end">Tap</text>
          {/* Waveforms */}
          <line x1="252" y1="54" x2="420" y2="54" stroke={MUTED} strokeWidth="1" />
          <path d="M254,54 C270,26 286,26 300,54 C314,82 330,82 346,54 C362,26 378,26 392,54 C406,82 414,82 420,54" fill="none" stroke={ACCENT2} strokeWidth="1.6" />
          <text x="248" y="34" fill={ACCENT2} fontSize="9" textAnchor="end">In</text>
          <line x1="252" y1="132" x2="420" y2="132" stroke={MUTED} strokeWidth="1" />
          <path d="M254,132 C270,104 286,104 300,132 C314,104 330,104 346,132 C362,104 378,104 392,132 C406,104 414,104 420,132" fill="none" stroke={ACCENT3} strokeWidth="2" />
          <text x="248" y="112" fill={ACCENT3} fontSize="9" textAnchor="end">Out</text>
        </DiagramShell>
      );

    default:
      return null;
  }
}
