import React from "react";
import { K, L } from "./base";

// Personajes de Correa Floja: el perro (protagonista con cara) y el dueño (maniquí de madera sin cara, estilo
// de la referencia). Coordenadas locales: origen en el suelo, bajo el centro; el perro mira a la derecha.

const rad = (d: number) => (d * Math.PI) / 180;
const rot = (x: number, y: number, cx: number, cy: number, d: number): [number, number] => {
  const a = rad(d);
  const dx = x - cx;
  const dy = y - cy;
  return [cx + dx * Math.cos(a) - dy * Math.sin(a), cy + dx * Math.sin(a) + dy * Math.cos(a)];
};

// =====================================================================================================
// PERRO
// =====================================================================================================
export type PerroProps = {
  x: number;
  y: number;
  s?: number;
  /** 1 mira a la derecha, -1 a la izquierda */
  dir?: 1 | -1;
  f: number;
  /** fase de caminar (avanza con el tiempo); 0 = quieto */
  paso?: number;
  /** 0..1 tirando de la correa (se inclina y empuja con las patas) */
  tira?: number;
  /** 0..1 sentado */
  sentado?: number;
  /** 0..1 tumbado (durmiendo) */
  tumbado?: number;
  /** 0..1 cabeza abajo olfateando */
  olfatea?: number;
  /** 0..1 ladrando (boca abierta, cabeza arriba) */
  ladra?: number;
  /** velocidad de la cola (0 quieta, 1 contenta) */
  cola?: number;
  ojos?: "abiertos" | "cerrados" | "feliz" | "preocupado" | "culpable";
  /** 0..1 orejas hacia atrás (culpa, miedo) */
  orejasAtras?: number;
  lengua?: boolean;
};

const PELO = "#F2A04B";
const PELO_OSC = "#D9802E";
const OREJA = "#B9612A";
const PANZA = "#FFE6C4";
const COLLAR = "#2E9E7E";

const perroLean = (p: PerroProps) => {
  const tira = p.tira ?? 0;
  const sent = p.sentado ?? 0;
  return -9 * tira - 26 * sent;
};
/** Punto del collar en coordenadas del mundo (para enganchar la correa). */
export const collarPerro = (p: PerroProps): [number, number] => {
  const s = p.s ?? 1;
  const dir = p.dir ?? 1;
  const tumb = p.tumbado ?? 0;
  const [lx, ly] = rot(168, -228, -110, -170, perroLean(p));
  return [p.x + dir * s * lx, p.y + s * (ly + 95 * tumb)];
};

export const Perro: React.FC<PerroProps> = (p) => {
  const { f } = p;
  const s = p.s ?? 1;
  const dir = p.dir ?? 1;
  const tira = p.tira ?? 0;
  const sent = p.sentado ?? 0;
  const tumb = p.tumbado ?? 0;
  const olf = p.olfatea ?? 0;
  const lad = p.ladra ?? 0;
  const paso = p.paso ?? 0;
  const lean = perroLean(p);
  const resp = Math.sin(f * 0.18) * (1 + 2 * tira);
  const swing = (k: number) => (paso ? 26 * Math.sin(paso + k * Math.PI) : 0);
  // patas: delanteras se estiran hacia delante al tirar; traseras empujan hacia atrás
  const aDel = (k: number) => swing(k) + 22 * tira - 70 * tumb;
  const aTra = (k: number) => swing(k + 1) - 30 * tira - 70 * tumb;
  const colaA = Math.sin(f * (0.25 + 0.75 * (p.cola ?? 0.4))) * (10 + 30 * (p.cola ?? 0.4));
  const cabezaA = 38 * olf - 18 * lad + 8 * tira + 6 * tumb + 4 * Math.sin(f * 0.05);
  const boca = lad * (0.6 + 0.4 * Math.abs(Math.sin(f * 0.9)));
  const parpadeo = ((f + 60) % 97) < 4;
  const ojos = parpadeo && p.ojos !== "cerrados" ? "cerrados" : p.ojos ?? "abiertos";
  const orejaA = -20 * (p.orejasAtras ?? 0) + 10 * tira + 6 * Math.sin(f * 0.3 + 1) * (paso ? 1 : 0.3) - 25 * lad;
  const bodyY = 95 * tumb + (paso ? -4 * Math.abs(Math.sin(paso)) : 0);

  const Pata = ({ px, py, a, largo, osc }: { px: number; py: number; a: number; largo: number; osc?: boolean }) => (
    <g transform={`rotate(${a} ${px} ${py})`}>
      <rect x={px - 29} y={py - 10} width={58} height={largo} rx={29} fill={osc ? PELO_OSC : PELO} stroke={K.linea} strokeWidth={L} />
      <ellipse cx={px + 12} cy={py + largo - 12} rx={38} ry={22} fill={osc ? PELO_OSC : PANZA} stroke={K.linea} strokeWidth={L} />
    </g>
  );
  // pivotes de las patas siguiendo la inclinación del cuerpo; el largo llega siempre al suelo
  const piv = (x: number) => rot(x, -158, -110, -170, lean);
  const largo = (py: number) => Math.max(60, -py - bodyY - 16 - 60 * tumb);
  const [fdx, fdy] = piv(118);
  const [fdx2, fdy2] = piv(100);
  const [ftx, fty] = piv(-95);
  const [ftx2, fty2] = piv(-115);

  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${dir * s} ${s})`}>
      <ellipse cx={0} cy={4} rx={210 - 30 * sent} ry={22} fill="rgba(58,42,42,0.16)" />
      <g transform={`translate(0 ${bodyY})`}>
        {/* patas del lado lejano */}
        {sent < 0.5 ? <Pata px={ftx2} py={fty2} a={aTra(1)} largo={largo(fty2)} osc /> : null}
        <Pata px={fdx2} py={fdy2} a={aDel(1) * (1 - sent)} largo={largo(fdy2)} osc />
        <g transform={`rotate(${lean} -110 -170)`}>
          {/* cola */}
          <g transform={`rotate(${colaA - 20 * sent} -165 -225)`}>
            <path d="M-165 -225 C-230 -250 -250 -320 -215 -365" fill="none" stroke={K.linea} strokeWidth={46 + 2 * L} strokeLinecap="round" />
            <path d="M-165 -225 C-230 -250 -250 -320 -215 -365" fill="none" stroke={PELO} strokeWidth={46} strokeLinecap="round" />
          </g>
          {/* cuerpo */}
          <ellipse cx={0} cy={-210 + resp} rx={178} ry={96} fill="url(#perroCuerpo)" stroke={K.linea} strokeWidth={L} />
          <path d={`M-110 ${-152 + resp} C-40 ${-120 + resp} 70 ${-120 + resp} 135 ${-160 + resp}`} fill="none" stroke={PANZA} strokeWidth={26} strokeLinecap="round" opacity={0.9} />
          <ellipse cx={-40} cy={-268 + resp} rx={80} ry={22} fill="#fff" opacity={0.25} />
          {/* cabeza (grande, estilo dibujo) */}
          <g transform={`rotate(${cabezaA} 150 -262) translate(150 -262) scale(1.28) translate(-150 262)`}>
            <path d="M120 -300 C130 -250 150 -230 185 -225 L190 -280 Z" fill={PELO} stroke={K.linea} strokeWidth={L} strokeLinejoin="round" />
            <circle cx={225} cy={-330} r={100} fill="url(#perroCabeza)" stroke={K.linea} strokeWidth={L} />
            {/* hocico */}
            <ellipse cx={312} cy={-292 + 8 * boca} rx={68} ry={46} fill={PANZA} stroke={K.linea} strokeWidth={L} />
            {boca > 0.05 ? (
              <g>
                <path d={`M262 -272 Q320 ${-262 + 70 * boca} 372 -276 Q330 ${-230 + 40 * boca} 262 -272 Z`} fill="#7A2230" stroke={K.linea} strokeWidth={L} />
                <ellipse cx={318} cy={-255 + 40 * boca} rx={26} ry={14 * boca + 4} fill="#F27A8A" />
              </g>
            ) : (
              <path d="M300 -268 Q316 -254 334 -266" fill="none" stroke={K.linea} strokeWidth={L} strokeLinecap="round" />
            )}
            {p.lengua && boca < 0.05 ? <path d="M310 -262 Q318 -224 334 -236 Q340 -250 330 -264 Z" fill="#F27A8A" stroke={K.linea} strokeWidth={4} /> : null}
            <ellipse cx={366} cy={-312} rx={24} ry={18} fill={K.linea} />
            <ellipse cx={360} cy={-318} rx={8} ry={5} fill="#fff" opacity={0.7} />
            {/* mejilla */}
            <ellipse cx={262} cy={-282} rx={22} ry={13} fill={K.rosa} opacity={0.8} />
            {/* ojo */}
            {ojos === "cerrados" ? (
              <path d="M226 -346 Q250 -328 274 -346" fill="none" stroke={K.linea} strokeWidth={L + 1} strokeLinecap="round" />
            ) : ojos === "feliz" ? (
              <path d="M226 -338 Q250 -364 274 -338" fill="none" stroke={K.linea} strokeWidth={L + 1} strokeLinecap="round" />
            ) : (
              <g>
                <ellipse cx={250} cy={-345} rx={28} ry={34} fill="#fff" stroke={K.linea} strokeWidth={4} />
                <ellipse cx={ojos === "culpable" ? 250 : 256} cy={ojos === "culpable" ? -334 : -343} rx={20} ry={24} fill="#7A4420" />
                <circle cx={ojos === "culpable" ? 250 : 256} cy={ojos === "culpable" ? -334 : -343} r={10} fill="#1E120C" />
                <circle cx={263} cy={-354} r={8} fill="#fff" />
                <circle cx={249} cy={-333} r={4} fill="#fff" />
                {ojos === "preocupado" || ojos === "culpable" ? <path d="M222 -394 L276 -382" stroke={K.linea} strokeWidth={L} strokeLinecap="round" /> : null}
              </g>
            )}
            {/* oreja caída */}
            <g transform={`rotate(${orejaA} 190 -405)`}>
              <path d="M170 -415 C120 -410 110 -330 130 -270 C140 -240 175 -245 182 -275 C192 -320 205 -380 205 -410 Z" fill={OREJA} stroke={K.linea} strokeWidth={L} strokeLinejoin="round" />
            </g>
          </g>
          {/* collar */}
          <path d="M128 -300 C150 -250 170 -230 190 -222" fill="none" stroke={K.linea} strokeWidth={26 + 2 * L} strokeLinecap="round" />
          <path d="M128 -300 C150 -250 170 -230 190 -222" fill="none" stroke={COLLAR} strokeWidth={26} strokeLinecap="round" />
          <circle cx={168} cy={-228} r={13} fill="#FFC23D" stroke={K.linea} strokeWidth={4} />
        </g>
        {/* patas del lado cercano */}
        {sent < 0.5 ? (
          <Pata px={ftx} py={fty} a={aTra(0)} largo={largo(fty)} />
        ) : (
          <g>
            <ellipse cx={-100} cy={-92} rx={92} ry={80} fill="url(#perroCuerpo)" stroke={K.linea} strokeWidth={L} />
            <ellipse cx={-30} cy={-16} rx={58} ry={22} fill={PANZA} stroke={K.linea} strokeWidth={L} />
          </g>
        )}
        <Pata px={fdx} py={fdy} a={aDel(0) * (1 - sent)} largo={largo(fdy)} />
      </g>
    </g>
  );
};

/** Degradados compartidos (ponerlo una vez dentro de cada <svg>). */
export const Defs: React.FC = () => (
  <defs>
    <radialGradient id="perroCuerpo" cx="45%" cy="30%" r="75%">
      <stop offset="0%" stopColor="#FFC27A" />
      <stop offset="70%" stopColor={PELO} />
      <stop offset="100%" stopColor={PELO_OSC} />
    </radialGradient>
    <radialGradient id="perroCabeza" cx="40%" cy="30%" r="75%">
      <stop offset="0%" stopColor="#FFC98A" />
      <stop offset="75%" stopColor={PELO} />
      <stop offset="100%" stopColor={PELO_OSC} />
    </radialGradient>
    <radialGradient id="madera" cx="35%" cy="30%" r="80%">
      <stop offset="0%" stopColor="#F2D2A8" />
      <stop offset="100%" stopColor={K.maderaOsc} />
    </radialGradient>
    <linearGradient id="sudadera" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stopColor="#6AAEF5" />
      <stop offset="100%" stopColor={K.sudaderaOsc} />
    </linearGradient>
    <linearGradient id="pantalon" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stopColor="#3B4E92" />
      <stop offset="100%" stopColor="#24305E" />
    </linearGradient>
  </defs>
);

// =====================================================================================================
// DUEÑO (maniquí de madera con sudadera)
// =====================================================================================================
export type DuenoProps = {
  x: number;
  y: number;
  s?: number;
  dir?: 1 | -1;
  f: number;
  paso?: number;
  /** inclinación del cuerpo en grados (+ hacia delante, − hacia atrás al ser arrastrado) */
  inclina?: number;
  /** ángulo del brazo cercano desde abajo (+ hacia delante) */
  brazo?: number;
  codo?: number;
  /** brazo lejano */
  brazo2?: number;
  codo2?: number;
  /** 0..1 se convierte en árbol (copa y raíces) */
  arbol?: number;
  /** 0..1 piernas juntas y firmes (parado) */
  firme?: number;
};

const H = { cadera: -360, hombro: -610, cuello: -650, cabeza: -735 };

/** Punto de la mano cercana en el mundo (donde va la correa). */
export const manoDueno = (p: DuenoProps): [number, number] => {
  const s = p.s ?? 1;
  const dir = p.dir ?? 1;
  const [x1, y1] = rot(4, H.hombro + 282, 0, H.hombro + 140, -(p.codo ?? 0));
  const [x2, y2] = rot(x1, y1, 0, H.hombro, -(p.brazo ?? 10));
  const [x3, y3] = rot(x2, y2, 0, 0, p.inclina ?? 0);
  return [p.x + dir * s * x3, p.y + s * y3];
};

export const Dueno: React.FC<DuenoProps> = (p) => {
  const { f } = p;
  const s = p.s ?? 1;
  const dir = p.dir ?? 1;
  const inc = p.inclina ?? 0;
  const paso = p.paso ?? 0;
  const firme = p.firme ?? 0;
  const arbol = p.arbol ?? 0;
  const pierna = (k: number) => (paso ? 24 * Math.sin(paso + k * Math.PI) * (1 - firme) : 0);
  const rodilla = (k: number) => (paso ? Math.max(0, 30 * Math.sin(paso + k * Math.PI + 1.2)) * (1 - firme) : 0);
  const resp = Math.sin(f * 0.12) * 3;

  const Bola = ({ x, y, r }: { x: number; y: number; r: number }) => <circle cx={x} cy={y} r={r} fill="url(#madera)" stroke={K.linea} strokeWidth={L} />;
  const Pierna = ({ k, osc }: { k: number; osc?: boolean }) => {
    const a = pierna(k);
    const r = rodilla(k);
    return (
      <g transform={`rotate(${a} 0 ${H.cadera})`}>
        <rect x={-38} y={H.cadera - 10} width={76} height={175} rx={36} fill={osc ? "#24305E" : "url(#pantalon)"} stroke={K.linea} strokeWidth={L} />
        <g transform={`rotate(${-r} 0 ${H.cadera + 165})`}>
          <rect x={-34} y={H.cadera + 160} width={68} height={170} rx={32} fill={osc ? "#24305E" : "url(#pantalon)"} stroke={K.linea} strokeWidth={L} />
          <path d={`M-38 ${H.cadera + 318} C-40 ${H.cadera + 350} 70 ${H.cadera + 362} 84 ${H.cadera + 336} C86 ${H.cadera + 318} 40 ${H.cadera + 312} 30 ${H.cadera + 312} Z`} fill={osc ? "#C9C9C9" : "#F4F4F4"} stroke={K.linea} strokeWidth={L} />
        </g>
      </g>
    );
  };
  const Brazo = ({ a, c, osc }: { a: number; c: number; osc?: boolean }) => (
    <g transform={`rotate(${-a} 0 ${H.hombro})`}>
      <rect x={-30} y={H.hombro - 10} width={60} height={160} rx={30} fill={osc ? K.sudaderaOsc : "url(#sudadera)"} stroke={K.linea} strokeWidth={L} />
      <g transform={`rotate(${-c} 0 ${H.hombro + 140})`}>
        <rect x={-20} y={H.hombro + 140} width={40} height={130} rx={20} fill="url(#madera)" stroke={K.linea} strokeWidth={L} />
        <Bola x={0} y={H.hombro + 140} r={24} />
        <ellipse cx={4} cy={H.hombro + 282} rx={30} ry={34} fill="url(#madera)" stroke={K.linea} strokeWidth={L} />
      </g>
    </g>
  );

  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${dir * s} ${s})`}>
      <ellipse cx={0} cy={4} rx={150} ry={20} fill="rgba(58,42,42,0.16)" />
      {/* raíces del árbol */}
      {arbol > 0 ? (
        <g opacity={arbol}>
          {[-1, 1].map((d) => (
            <path key={d} d={`M${d * 30} -10 C${d * 80} 0 ${d * 120 * arbol} 10 ${d * 170 * arbol} 2`} fill="none" stroke="#8A5A34" strokeWidth={22} strokeLinecap="round" />
          ))}
        </g>
      ) : null}
      <g transform={`rotate(${inc} 0 0)`}>
        <Pierna k={1} osc />
        <Brazo a={p.brazo2 ?? -10} c={p.codo2 ?? 10} osc />
        {/* torso */}
        <path d={`M-95 ${H.hombro - 10 + resp} C-110 ${H.hombro + 80} -100 ${H.cadera} -75 ${H.cadera + 20} L75 ${H.cadera + 20} C100 ${H.cadera} 110 ${H.hombro + 80} 95 ${H.hombro - 10 + resp} C60 ${H.hombro - 40 + resp} -60 ${H.hombro - 40 + resp} -95 ${H.hombro - 10 + resp} Z`} fill="url(#sudadera)" stroke={K.linea} strokeWidth={L} strokeLinejoin="round" />
        <path d={`M-40 ${H.cadera - 30} L40 ${H.cadera - 30}`} stroke={K.sudaderaOsc} strokeWidth={10} strokeLinecap="round" />
        <ellipse cx={-30} cy={H.hombro + 40} rx={40} ry={60} fill="#fff" opacity={0.18} />
        <Pierna k={0} />
        {/* cuello y cabeza */}
        <rect x={-22} y={H.cuello - 10} width={44} height={60} rx={18} fill="url(#madera)" stroke={K.linea} strokeWidth={L} />
        <g transform={`rotate(${4 * Math.sin(f * 0.05)} 0 ${H.cuello})`}>
          <ellipse cx={0} cy={H.cabeza} rx={78} ry={98} fill="url(#madera)" stroke={K.linea} strokeWidth={L} />
          <path d={`M-78 ${H.cabeza - 10} C-80 ${H.cabeza - 110} 80 ${H.cabeza - 120} 78 ${H.cabeza - 10} C60 ${H.cabeza - 60} -60 ${H.cabeza - 60} -78 ${H.cabeza - 10} Z`} fill={K.pelo} stroke={K.linea} strokeWidth={L} />
          <ellipse cx={-22} cy={H.cabeza + 10} rx={20} ry={34} fill="#fff" opacity={0.22} />
        </g>
        <Brazo a={p.brazo ?? 10} c={p.codo ?? 0} />
        {/* copa del árbol que brota */}
        {arbol > 0 ? (
          <g transform={`translate(0 ${H.cabeza - 60}) scale(${arbol})`}>
            <circle cx={0} cy={-80} r={150} fill={K.verde} stroke={K.linea} strokeWidth={L} />
            <circle cx={-120} cy={-10} r={95} fill="#5FBF2A" stroke={K.linea} strokeWidth={L} />
            <circle cx={120} cy={-10} r={95} fill="#5FBF2A" stroke={K.linea} strokeWidth={L} />
            <circle cx={-40} cy={-140} r={40} fill="#fff" opacity={0.2} />
            {[[-60, -60], [50, -110], [90, 20], [-110, 30]].map(([a, b], k) => (
              <circle key={k} cx={a} cy={b} r={14} fill="#FF5A6A" stroke={K.linea} strokeWidth={4} />
            ))}
          </g>
        ) : null}
      </g>
    </g>
  );
};

// =====================================================================================================
// CORREA: curva de la mano al collar; `tension` 1 = recta y vibrando en rojo, 0 = floja en U
// =====================================================================================================
export const Correa: React.FC<{ de: [number, number]; a: [number, number]; tension: number; f: number }> = ({ de, a, tension, f }) => {
  const [x0, y0] = de;
  const [x1, y1] = a;
  const d = Math.hypot(x1 - x0, y1 - y0);
  const sag = (1 - tension) * d * 0.45 + 6;
  const vib = tension > 0.8 ? 5 * Math.sin(f * 2.4) : 0;
  const mx = (x0 + x1) / 2;
  const my = (y0 + y1) / 2 + sag + vib;
  const col = tension > 0.8 ? K.rojo : tension < 0.3 ? K.verdeOsc : "#C0392B";
  return (
    <g>
      {tension > 0.8 ? <path d={`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`} fill="none" stroke={K.rojo} strokeWidth={34} opacity={0.25 + 0.15 * Math.sin(f * 0.8)} strokeLinecap="round" /> : null}
      <path d={`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`} fill="none" stroke={K.linea} strokeWidth={18} strokeLinecap="round" />
      <path d={`M${x0} ${y0} Q${mx} ${my} ${x1} ${y1}`} fill="none" stroke={col} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};
