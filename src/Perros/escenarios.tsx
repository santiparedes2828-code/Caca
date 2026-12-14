import React from "react";
import { K, L, clamp } from "./base";

// Escenarios pastel (coordenadas del mundo: lienzo 1080x1920, el suelo en y = 1500). Se dibujan más anchos que la
// pantalla para poder panear y acercar la cámara sin ver bordes.

export const SUELO = 1500;

const Casa: React.FC<{ x: number; w: number; h: number; c: string; techo: string }> = ({ x, w, h, c, techo }) => (
  <g>
    <rect x={x} y={SUELO - 140 - h} width={w} height={h} fill={c} stroke={K.linea} strokeWidth={L} />
    <path d={`M${x - 20} ${SUELO - 140 - h} L${x + w / 2} ${SUELO - 140 - h - 110} L${x + w + 20} ${SUELO - 140 - h} Z`} fill={techo} stroke={K.linea} strokeWidth={L} strokeLinejoin="round" />
    {[0, 1].map((k) => (
      <rect key={k} x={x + 30 + k * (w / 2)} y={SUELO - 100 - h + 40} width={w / 2 - 60} height={90} rx={10} fill="#FFF6D8" stroke={K.linea} strokeWidth={4} />
    ))}
  </g>
);

const Arbolito: React.FC<{ x: number; f: number; k: number }> = ({ x, f, k }) => (
  <g transform={`rotate(${1.5 * Math.sin(f * 0.05 + k)} ${x} ${SUELO - 120})`}>
    <rect x={x - 18} y={SUELO - 330} width={36} height={220} rx={14} fill="#9C6B43" stroke={K.linea} strokeWidth={L} />
    <circle cx={x} cy={SUELO - 400} r={120} fill="#86D15A" stroke={K.linea} strokeWidth={L} />
    <circle cx={x - 40} cy={SUELO - 440} r={34} fill="#fff" opacity={0.18} />
  </g>
);

/** Calle con acera: `avance` (px) desplaza el decorado para simular que caminan. `noche` 0..1. */
export const Calle: React.FC<{ f: number; avance: number; noche?: number }> = ({ f, avance, noche = 0 }) => {
  const lejos = -(avance * 0.35) % 1400;
  const cerca = -avance % 700;
  const cielo = noche > 0 ? `rgba(40,40,90,${noche})` : "transparent";
  return (
    <g>
      <rect x={-2000} y={-500} width={5000} height={SUELO + 500} fill={K.cielo} />
      <rect x={-2000} y={-500} width={5000} height={SUELO + 500} fill={cielo} />
      {noche > 0.3 ? <circle cx={820} cy={420} r={70} fill="#FFF3C4" opacity={noche} /> : <circle cx={820} cy={420} r={80} fill="#FFE27A" opacity={1 - noche} />}
      {Array.from({ length: 6 }, (_, k) => {
        const cx = ((k * 520 + f * 0.6) % 3200) - 1200;
        return (
          <g key={k} opacity={0.9 - 0.5 * noche}>
            <ellipse cx={cx} cy={300 + (k % 3) * 90} rx={110} ry={42} fill="#fff" />
            <ellipse cx={cx + 70} cy={280 + (k % 3) * 90} rx={70} ry={40} fill="#fff" />
          </g>
        );
      })}
      <g transform={`translate(${lejos} 0)`}>
        {Array.from({ length: 7 }, (_, k) => (
          <Casa key={k} x={-1500 + k * 700} w={380} h={300 + (k % 3) * 60} c={["#F7D6C8", "#DCD3F5", "#FFE7B3"][k % 3]} techo={["#E07A5F", "#8C7DD6", "#E0A458"][k % 3]} />
        ))}
      </g>
      <rect x={-2000} y={SUELO - 150} width={5000} height={160} fill="#A6DB7A" stroke={K.linea} strokeWidth={L} />
      <g transform={`translate(${cerca} 0)`}>
        {Array.from({ length: 8 }, (_, k) => (
          <Arbolito key={k} x={-1300 + k * 700} f={f} k={k} />
        ))}
      </g>
      <rect x={-2000} y={SUELO} width={5000} height={700} fill="#E9DDCB" stroke={K.linea} strokeWidth={L} />
      <g transform={`translate(${cerca} 0)`}>
        {Array.from({ length: 16 }, (_, k) => (
          <line key={k} x1={-1500 + k * 350} y1={SUELO} x2={-1560 + k * 350} y2={SUELO + 700} stroke="#D3C4AE" strokeWidth={6} />
        ))}
      </g>
      <rect x={-2000} y={SUELO + 260} width={5000} height={40} fill="#CDBBA2" />
    </g>
  );
};

/** Salón: puerta a la izquierda, sofá a la derecha, estantería con juguetes, ventana y armario de limpieza.
 *  `puerta` 0..1 abierta · `armario` 0..1 abierto · `noche` 0..1 · `gris` 0..1 (todo «aburrido»). */
export const Salon: React.FC<{ f: number; puerta?: number; armario?: number; noche?: number; perchero?: { llaves?: boolean; chaqueta?: boolean; zapatos?: boolean } }> = ({ f, puerta = 0, armario = 0, noche = 0, perchero = { llaves: true, chaqueta: true, zapatos: true } }) => (
  <g>
    <rect x={-1500} y={-600} width={4200} height={SUELO + 600} fill={K.pared} />
    {Array.from({ length: 40 }, (_, k) => (
      <rect key={k} x={-1500 + k * 110} y={-600} width={50} height={SUELO + 600} fill={K.paredOsc} opacity={0.35} />
    ))}
    {/* zócalo y suelo de madera */}
    <rect x={-1500} y={SUELO - 40} width={4200} height={40} fill="#FFFFFF" stroke={K.linea} strokeWidth={L} />
    <rect x={-1500} y={SUELO} width={4200} height={800} fill={K.suelo} stroke={K.linea} strokeWidth={L} />
    {Array.from({ length: 30 }, (_, k) => (
      <line key={k} x1={-1500 + k * 160} y1={SUELO} x2={-1500 + k * 160 - 120} y2={SUELO + 800} stroke={K.sueloOsc} strokeWidth={5} />
    ))}
    <ellipse cx={560} cy={SUELO + 170} rx={480} ry={90} fill="#F2A65A" stroke={K.linea} strokeWidth={L} />
    <ellipse cx={560} cy={SUELO + 170} rx={380} ry={62} fill="none" stroke="#FFD7A8" strokeWidth={10} />
    {/* ventana */}
    <g>
      <rect x={380} y={420} width={420} height={460} rx={20} fill={noche > 0.5 ? "#2E3A78" : K.cielo} stroke={K.linea} strokeWidth={L} />
      {noche > 0.5 ? <circle cx={700} cy={520} r={40} fill="#FFF3C4" /> : <circle cx={700} cy={520} r={46} fill="#FFE27A" />}
      <line x1={590} y1={420} x2={590} y2={880} stroke={K.linea} strokeWidth={L} />
      <line x1={380} y1={650} x2={800} y2={650} stroke={K.linea} strokeWidth={L} />
      <path d="M350 400 C400 560 360 760 400 900 L330 900 L330 400 Z" fill="#F4C3D0" stroke={K.linea} strokeWidth={L} />
      <path d="M830 400 C780 560 820 760 780 900 L850 900 L850 400 Z" fill="#F4C3D0" stroke={K.linea} strokeWidth={L} />
    </g>
    {/* estantería con juguetes */}
    <rect x={-60} y={300} width={360} height={24} fill="#C98F5E" stroke={K.linea} strokeWidth={L} />
    <circle cx={20} cy={262} r={36} fill="#7BD62E" stroke={K.linea} strokeWidth={L} />
    <path d="M90 270 l30 -20 l40 0 l30 20 l-30 20 l-40 0 Z" fill="#fff" stroke={K.linea} strokeWidth={L} />
    <rect x={220} y={220} width={60} height={80} rx={10} fill={K.lila} stroke={K.linea} strokeWidth={L} />
    {/* puerta de la calle (izquierda) */}
    <g>
      <rect x={-560} y={SUELO - 760} width={380} height={760} fill="#FFFFFF" stroke={K.linea} strokeWidth={L} />
      <rect x={-540} y={SUELO - 740} width={340} height={740} fill={puerta > 0.05 ? "#BFE3F5" : "#E3B98A"} />
      <g transform={`translate(-540 0) scale(${1 - 0.85 * clamp(puerta)} 1) translate(540 0)`}>
        <rect x={-540} y={SUELO - 740} width={340} height={740} fill="#D08B52" stroke={K.linea} strokeWidth={L} />
        <rect x={-510} y={SUELO - 700} width={280} height={290} rx={12} fill="none" stroke="#B06F3C" strokeWidth={8} />
        <rect x={-510} y={SUELO - 380} width={280} height={330} rx={12} fill="none" stroke="#B06F3C" strokeWidth={8} />
        <circle cx={-235} cy={SUELO - 380} r={18} fill="#FFC23D" stroke={K.linea} strokeWidth={4} />
      </g>
    </g>
    {/* perchero con llaves, chaqueta y zapatos junto a la puerta */}
    <rect x={-150} y={SUELO - 820} width={120} height={16} rx={8} fill="#9C6B43" stroke={K.linea} strokeWidth={4} />
    {perchero.chaqueta ? (
      <path d={`M-120 ${SUELO - 805} C-170 ${SUELO - 760} -175 ${SUELO - 560} -150 ${SUELO - 520} L-30 ${SUELO - 520} C-10 ${SUELO - 560} -20 ${SUELO - 760} -60 ${SUELO - 805} Z`} fill="#E0A458" stroke={K.linea} strokeWidth={L} />
    ) : null}
    {perchero.llaves ? (
      <g transform={`rotate(${6 * Math.sin(f * 0.1)} -45 ${SUELO - 805})`}>
        <line x1={-45} y1={SUELO - 805} x2={-45} y2={SUELO - 760} stroke={K.linea} strokeWidth={4} />
        <circle cx={-45} cy={SUELO - 750} r={14} fill="none" stroke="#FFC23D" strokeWidth={7} />
        <rect x={-50} y={SUELO - 740} width={10} height={44} fill="#FFC23D" stroke={K.linea} strokeWidth={3} />
      </g>
    ) : null}
    {perchero.zapatos ? (
      <g>
        <path d={`M-160 ${SUELO + 30} C-160 ${SUELO - 10} -90 ${SUELO - 10} -60 ${SUELO + 10} L-50 ${SUELO + 34} L-160 ${SUELO + 34} Z`} fill="#E8322E" stroke={K.linea} strokeWidth={L} />
        <path d={`M-40 ${SUELO + 40} C-40 ${SUELO} 30 ${SUELO} 60 ${SUELO + 20} L70 ${SUELO + 44} L-40 ${SUELO + 44} Z`} fill="#E8322E" stroke={K.linea} strokeWidth={L} />
      </g>
    ) : null}
    {/* sofá (derecha) */}
    <g>
      <rect x={1080} y={SUELO - 330} width={620} height={300} rx={60} fill="#9C8BE0" stroke={K.linea} strokeWidth={L} />
      <rect x={1040} y={SUELO - 220} width={700} height={190} rx={50} fill="#B3A5EC" stroke={K.linea} strokeWidth={L} />
      <rect x={1100} y={SUELO - 40} width={30} height={40} fill="#6B4A2E" />
      <rect x={1650} y={SUELO - 40} width={30} height={40} fill="#6B4A2E" />
    </g>
    {/* armario de limpieza (derecha del todo) */}
    <g>
      <rect x={1800} y={SUELO - 700} width={420} height={700} fill="#FFFFFF" stroke={K.linea} strokeWidth={L} />
      <rect x={1820} y={SUELO - 680} width={380} height={660} fill="#EDE5D6" />
      {[0, 1].map((k) => (
        <rect key={k} x={1820} y={SUELO - 470 + k * 230} width={380} height={14} fill="#C9B79A" />
      ))}
      {[0, 1, 2].map((k) => (
        <g key={k}>
          <rect x={1850 + k * 120} y={SUELO - 600} width={70} height={130} rx={16} fill={["#7FC8F8", "#FFC23D", "#F4A3A8"][k]} stroke={K.linea} strokeWidth={L} />
          <rect x={1868 + k * 120} y={SUELO - 630} width={34} height={34} rx={6} fill="#fff" stroke={K.linea} strokeWidth={4} />
        </g>
      ))}
      <rect x={1840} y={SUELO - 410} width={90} height={160} rx={18} fill="#D9F0FF" stroke={K.linea} strokeWidth={L} />
      <rect x={1960} y={SUELO - 400} width={120} height={150} rx={18} fill="#B9E6A6" stroke={K.linea} strokeWidth={L} />
      <g transform={`translate(1820 0) scale(${1 - 0.9 * clamp(armario)} 1) translate(-1820 0)`}>
        <rect x={1820} y={SUELO - 680} width={190} height={660} fill="#F7E7CF" stroke={K.linea} strokeWidth={L} />
        <circle cx={1990} cy={SUELO - 350} r={12} fill="#FFC23D" stroke={K.linea} strokeWidth={4} />
      </g>
      <g transform={`translate(2200 0) scale(${1 - 0.9 * clamp(armario)} 1) translate(-2200 0)`}>
        <rect x={2010} y={SUELO - 680} width={190} height={660} fill="#F7E7CF" stroke={K.linea} strokeWidth={L} />
        <circle cx={2030} cy={SUELO - 350} r={12} fill="#FFC23D" stroke={K.linea} strokeWidth={4} />
      </g>
    </g>
    {noche > 0 ? <rect x={-1500} y={-600} width={4200} height={2800} fill="#1B1F4A" opacity={0.35 * noche} /> : null}
  </g>
);

/** Jardín: césped, valla y arbustos. */
export const Jardin: React.FC<{ f: number }> = ({ f }) => (
  <g>
    <rect x={-1500} y={-600} width={4200} height={SUELO + 600} fill={K.cielo} />
    <circle cx={200} cy={380} r={90} fill="#FFE27A" />
    {Array.from({ length: 4 }, (_, k) => (
      <g key={k}>
        <ellipse cx={((k * 600 + f * 0.8) % 2600) - 700} cy={300 + k * 60} rx={120} ry={44} fill="#fff" />
      </g>
    ))}
    {Array.from({ length: 30 }, (_, k) => (
      <g key={k}>
        <rect x={-1500 + k * 140} y={SUELO - 420} width={60} height={300} rx={10} fill="#FFFFFF" stroke={K.linea} strokeWidth={L} />
      </g>
    ))}
    <rect x={-1500} y={SUELO - 360} width={4200} height={26} fill="#FFFFFF" stroke={K.linea} strokeWidth={L} />
    {Array.from({ length: 9 }, (_, k) => (
      <ellipse key={k} cx={-1200 + k * 450} cy={SUELO - 140} rx={170} ry={110} fill="#6CC24A" stroke={K.linea} strokeWidth={L} />
    ))}
    <rect x={-1500} y={SUELO - 60} width={4200} height={900} fill="#8FD460" stroke={K.linea} strokeWidth={L} />
    {Array.from({ length: 60 }, (_, k) => (
      <path key={k} d={`M${-1400 + k * 70} ${SUELO + 40 + (k % 5) * 60} l10 -26 l10 26`} fill="none" stroke="#6CB844" strokeWidth={5} strokeLinecap="round" />
    ))}
    {Array.from({ length: 8 }, (_, k) => (
      <circle key={k} cx={-900 + k * 380} cy={SUELO + 120 + (k % 3) * 80} r={12} fill={["#FFC23D", "#F4A3A8", "#fff"][k % 3]} stroke={K.linea} strokeWidth={3} />
    ))}
  </g>
);

/** Interior de la cabeza del perro: fondo lila con estrellas y el borde rosado de la «ventana» por la que se entra. */
export const Cabeza: React.FC<{ f: number; alarma?: number; children?: React.ReactNode }> = ({ f, alarma = 0, children }) => (
  <g>
    <rect x={-1500} y={-600} width={4200} height={3200} fill={K.lila} />
    {Array.from({ length: 26 }, (_, k) => {
      const x = (k * 397) % 1600 - 260;
      const y = (k * 613) % 2100 - 100;
      const tw = 0.5 + 0.5 * Math.sin(f * 0.1 + k);
      return <path key={k} d={`M${x} ${y - 16} L${x + 5} ${y - 5} L${x + 16} ${y} L${x + 5} ${y + 5} L${x} ${y + 16} L${x - 5} ${y + 5} L${x - 16} ${y} L${x - 5} ${y - 5} Z`} fill="#fff" opacity={0.35 + 0.4 * tw} />;
    })}
    <ellipse cx={540} cy={1060} rx={640} ry={820} fill="#F2B8A8" stroke={K.linea} strokeWidth={L} />
    <ellipse cx={540} cy={1060} rx={590} ry={770} fill="#F7CDBE" />
    <ellipse cx={540} cy={1060} rx={560} ry={740} fill={alarma > 0 ? `rgb(${247},${Math.round(205 - 120 * alarma)},${Math.round(190 - 120 * alarma)})` : "#FBDDD0"} />
    {/* pliegues del cerebro alrededor */}
    {Array.from({ length: 14 }, (_, k) => {
      const a = (k / 14) * Math.PI * 2;
      const x = 540 + 520 * Math.cos(a);
      const y = 1060 + 690 * Math.sin(a);
      return <path key={k} d={`M${x - 40} ${y} q20 -30 40 0 q20 30 40 0`} fill="none" stroke="#E79A8E" strokeWidth={8} strokeLinecap="round" />;
    })}
    {children}
  </g>
);

/** Pizarra de reglas dentro de la cabeza. */
export const Pizarra: React.FC<{ titulo: string; children?: React.ReactNode; y?: number }> = ({ titulo, children, y = 820 }) => (
  <g>
    <rect x={150} y={y} width={780} height={560} rx={30} fill="#8A5A34" stroke={K.linea} strokeWidth={L} />
    <rect x={180} y={y + 30} width={720} height={500} rx={16} fill="#2F5D4A" />
    <text x={540} y={y + 110} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={58} fill="#FFF6D8" opacity={0.9}>
      {titulo}
    </text>
    <line x1={260} y1={y + 140} x2={820} y2={y + 140} stroke="#FFF6D8" strokeWidth={5} opacity={0.5} strokeDasharray="14 12" />
    {children}
  </g>
);
