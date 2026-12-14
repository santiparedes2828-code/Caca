import React from "react";
import { AbsoluteFill } from "remotion";
import { Clave, K, L, NF, camara, clamp, lin, pop, rebote } from "./base";
import { Defs } from "./personajes";

// Objetos y gráficos de los explicadores. «Mundo» = svg con cámara; el resto son piezas de mundo (SVG) o de
// pantalla (HUD: letrero, etiquetas ▶▶, sellos ✓/✕, guía y CTA).

export const Mundo: React.FC<{ f: number; claves: Clave[]; children: React.ReactNode }> = ({ f, claves, children }) => {
  const c = camara(f, claves);
  const r = 1 + 0.006 * Math.sin(f * 0.07);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <Defs />
      <g transform={`translate(540 960) scale(${c.s * r}) translate(${-c.x} ${-c.y})`}>{children}</g>
    </svg>
  );
};

// ---------------------------------------------------------------- piezas de mundo (SVG)
export const Icono: React.FC<{ ok: boolean; x: number; y: number; r?: number; s?: number }> = ({ ok, x, y, r = 50, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r} fill={ok ? K.verdeOsc : K.rojo} stroke={K.blanco} strokeWidth={r * 0.16} />
    {ok ? (
      <path d={`M${-r * 0.45} 0 L${-r * 0.1} ${r * 0.35} L${r * 0.5} ${-r * 0.35}`} fill="none" stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" strokeLinejoin="round" />
    ) : (
      <path d={`M${-r * 0.38} ${-r * 0.38} L${r * 0.38} ${r * 0.38} M${r * 0.38} ${-r * 0.38} L${-r * 0.38} ${r * 0.38}`} stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" />
    )}
  </g>
);

/** Galleta-hueso de premio. */
export const Galleta: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-50 -10 C-75 -40 -40 -55 -32 -28 L32 -28 C40 -55 75 -40 50 -10 C75 20 40 40 32 14 L-32 14 C-40 40 -75 20 -50 -10 Z" fill="#E8B26A" stroke={K.linea} strokeWidth={L} strokeLinejoin="round" />
    <circle cx={-10} cy={-8} r={4} fill="#B97A35" />
    <circle cx={12} cy={-4} r={4} fill="#B97A35" />
  </g>
);

/** Charco de pis (crece con `p`). */
export const Charco: React.FC<{ x: number; y: number; p: number; brillo?: number }> = ({ x, y, p, brillo = 1 }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p} ${p})`}>
      <path d="M-130 0 C-140 -40 -60 -50 -20 -38 C30 -60 140 -40 130 0 C150 30 60 50 0 40 C-60 52 -150 34 -130 0 Z" fill="#F7D94C" stroke="#C9A81E" strokeWidth={L} opacity={0.92} />
      <ellipse cx={-40} cy={-14} rx={36} ry={10} fill="#fff" opacity={0.6 * brillo} />
    </g>
  );

/** Botella de limpieza con etiqueta. */
export const Botella: React.FC<{ x: number; y: number; s?: number; etiqueta: string; color: string; rot?: number; spray?: number; f: number }> = ({ x, y, s = 1, etiqueta, color, rot = 0, spray = 0, f }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-70 -200 L-70 -260 L10 -260 L40 -240 L80 -240 L80 -215 L10 -215 L10 -200 Z" fill="#fff" stroke={K.linea} strokeWidth={L} strokeLinejoin="round" />
    <rect x={-95} y={-205} width={150} height={260} rx={36} fill={color} stroke={K.linea} strokeWidth={L} />
    <rect x={-80} y={-140} width={120} height={110} rx={12} fill="#fff" stroke={K.linea} strokeWidth={4} />
    <text x={-20} y={-75} textAnchor="middle" fontFamily={NF} fontWeight={900} fontSize={etiqueta.length > 9 ? 17 : 22} fill={K.texto}>
      {etiqueta}
    </text>
    <ellipse cx={-55} cy={-150} rx={14} ry={40} fill="#fff" opacity={0.35} />
    {spray > 0
      ? Array.from({ length: 10 }, (_, k) => {
          const ph = ((f * 0.9 + k * 7) % 20) / 20;
          return <circle key={k} cx={90 + 160 * ph} cy={-228 + (k % 5 - 2) * 18 * ph + 40 * ph * ph} r={10 - 6 * ph} fill={color} opacity={spray * (1 - ph)} />;
        })
      : null}
  </g>
);

/** Juguete rellenable con comida (tipo «kong» genérico). */
export const Juguete: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-60 60 C-90 20 -50 -10 -60 -40 C-70 -80 -30 -100 0 -100 C30 -100 70 -80 60 -40 C50 -10 90 20 60 60 Z" fill="#E8322E" stroke={K.linea} strokeWidth={L} />
    <ellipse cx={0} cy={-98} rx={26} ry={12} fill="#7A2230" stroke={K.linea} strokeWidth={4} />
    <circle cx={-10} cy={-112} r={14} fill="#E8B26A" stroke={K.linea} strokeWidth={4} />
    <circle cx={12} cy={-116} r={12} fill="#C98A4A" stroke={K.linea} strokeWidth={4} />
    <ellipse cx={-30} cy={-40} rx={10} ry={28} fill="#fff" opacity={0.35} />
  </g>
);

/** Llaves, zapato y chaqueta como iconos grandes (para la pizarra). */
export const Llaves: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-30} r={34} fill="none" stroke="#FFC23D" strokeWidth={14} />
    <rect x={-60} y={-10} width={26} height={110} rx={8} fill="#FFC23D" stroke={K.linea} strokeWidth={4} transform="rotate(20)" />
    <rect x={30} y={-10} width={26} height={100} rx={8} fill="#BFC7D5" stroke={K.linea} strokeWidth={4} transform="rotate(-15)" />
  </g>
);
export const Zapato: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-80 30 C-82 -40 -40 -50 -20 -30 C10 0 60 0 80 20 L84 46 L-80 46 Z" fill="#E8322E" stroke={K.linea} strokeWidth={L} strokeLinejoin="round" />
    <rect x={-84} y={40} width={170} height={16} rx={8} fill="#fff" stroke={K.linea} strokeWidth={4} />
  </g>
);
export const Chaqueta: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-40 -70 L-90 -50 L-110 60 L-70 66 L-62 0 L-60 80 L60 80 L62 0 L70 66 L110 60 L90 -50 L40 -70 C20 -40 -20 -40 -40 -70 Z" fill="#E0A458" stroke={K.linea} strokeWidth={L} strokeLinejoin="round" />
    <line x1={0} y1={-46} x2={0} y2={80} stroke={K.linea} strokeWidth={4} />
  </g>
);

/** Ondas de ladrido con «GUAU». */
export const Guau: React.FC<{ x: number; y: number; f: number; p: number; dir?: 1 | -1 }> = ({ x, y, f, p, dir = 1 }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${dir} 1)`} opacity={p}>
      {[0, 1, 2].map((k) => {
        const ph = ((f + k * 6) % 18) / 18;
        return <path key={k} d={`M${40 + 120 * ph} -${70 + 60 * ph} Q${90 + 150 * ph} 0 ${40 + 120 * ph} ${70 + 60 * ph}`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={1 - ph} />;
      })}
      <g transform={`translate(230 -150) rotate(${-10 + 6 * Math.sin(f * 0.9)}) scale(${dir} 1) scale(${1 + 0.08 * Math.sin(f * 1.3)})`}>
        <text x={0} y={0} textAnchor="middle" fontFamily={NF} fontWeight={900} fontSize={110} fill="#FFC23D" stroke={K.linea} strokeWidth={10} paintOrder="stroke">
          ¡GUAU!
        </text>
      </g>
    </g>
  );

/** Lámpara de alarma (dentro de la cabeza). */
export const Alarma: React.FC<{ x: number; y: number; f: number; on: number; s?: number }> = ({ x, y, f, on, s = 1 }) => {
  const parp = on > 0 ? 0.5 + 0.5 * Math.sin(f * 0.9) : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {on > 0 ? <circle cx={0} cy={-60} r={170} fill={K.rojo} opacity={0.25 * parp * on} /> : null}
      <rect x={-90} y={30} width={180} height={50} rx={14} fill="#6B6B7A" stroke={K.linea} strokeWidth={L} />
      <path d="M-70 30 L-70 -60 C-70 -150 70 -150 70 -60 L70 30 Z" fill={on > 0 ? `rgb(232,${Math.round(50 + 60 * (1 - parp))},46)` : "#C9C3D9"} stroke={K.linea} strokeWidth={L} />
      <ellipse cx={-30} cy={-70} rx={14} ry={34} fill="#fff" opacity={0.45} />
    </g>
  );
};

/** Bocadillo de diálogo del dueño. */
export const Bocadillo: React.FC<{ x: number; y: number; texto: string; s: number; color?: string; cola?: "izq" | "der" }> = ({ x, y, texto, s, color = "#fff", cola = "izq" }) =>
  s <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={cola === "izq" ? "M-60 60 L-110 130 L-10 70 Z" : "M60 60 L110 130 L10 70 Z"} fill={color} stroke={K.linea} strokeWidth={L} strokeLinejoin="round" />
      <rect x={-170} y={-90} width={340} height={170} rx={70} fill={color} stroke={K.linea} strokeWidth={L} />
      <text x={0} y={30} textAnchor="middle" fontFamily={NF} fontWeight={900} fontSize={texto.length > 6 ? 62 : 84} fill={color === "#fff" ? K.rojo : "#fff"}>
        {texto}
      </text>
    </g>
  );

/** Destellos que salen de un punto. */
export const Destellos: React.FC<{ x: number; y: number; f: number; at: number; color?: string; n?: number; r?: number }> = ({ x, y, f, at, color = "#FFC23D", n = 10, r = 160 }) => {
  if (f < at || f > at + 24) return null;
  const k = (f - at) / 24;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const d = r * (0.3 + 0.9 * k);
        return <path key={i} d={`M${x + Math.cos(a) * d} ${y + Math.sin(a) * d - 14} l5 10 l12 4 l-12 4 l-5 10 l-5 -10 l-12 -4 l12 -4 Z`} fill={color} opacity={1 - k} transform={`rotate(${f * 4} ${x + Math.cos(a) * d} ${y + Math.sin(a) * d})`} />;
      })}
    </g>
  );
};

/** «Zzz» que suben. */
export const Zzz: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g>
    {[0, 1, 2].map((k) => {
      const ph = ((f + k * 15) % 45) / 45;
      return (
        <text key={k} x={x + 40 * ph + k * 10} y={y - 160 * ph} fontFamily={NF} fontWeight={900} fontSize={50 + 20 * k} fill="#fff" stroke={K.linea} strokeWidth={6} paintOrder="stroke" opacity={Math.sin(Math.PI * ph)}>
          z
        </text>
      );
    })}
  </g>
);

/** Signos de interrogación que giran (no entiende). */
export const Dudas: React.FC<{ x: number; y: number; f: number; p: number }> = ({ x, y, f, p }) =>
  p <= 0 ? null : (
    <g opacity={p}>
      {[0, 1, 2].map((k) => {
        const a = f * 0.08 + (k * Math.PI * 2) / 3;
        return (
          <text key={k} x={x + 110 * Math.cos(a)} y={y + 40 * Math.sin(a)} textAnchor="middle" fontFamily={NF} fontWeight={900} fontSize={90} fill="#fff" stroke={K.linea} strokeWidth={8} paintOrder="stroke">
            ?
          </text>
        );
      })}
    </g>
  );

/** Diana roja que late sobre el suelo («el mismo sitio»). */
export const Diana: React.FC<{ x: number; y: number; f: number; p: number }> = ({ x, y, f, p }) => {
  if (p <= 0) return null;
  const ph = (f % 30) / 30;
  return (
    <g opacity={p}>
      <ellipse cx={x} cy={y} rx={150} ry={50} fill="none" stroke={K.rojo} strokeWidth={10} />
      <ellipse cx={x} cy={y} rx={150 * (1 + ph)} ry={50 * (1 + ph)} fill="none" stroke={K.rojo} strokeWidth={6} opacity={1 - ph} />
    </g>
  );
};

/** Olor que sube en ondas (amarillo = pis). */
export const Olor: React.FC<{ x: number; y: number; f: number; p: number; color?: string }> = ({ x, y, f, p, color = "#E9C82E" }) =>
  p <= 0 ? null : (
    <g opacity={p}>
      {[0, 1, 2].map((k) => {
        const ph = ((f + k * 10) % 30) / 30;
        const xx = x + (k - 1) * 60;
        return <path key={k} d={`M${xx} ${y - 200 * ph} q25 -30 0 -60 q-25 -30 0 -60`} fill="none" stroke={color} strokeWidth={14} strokeLinecap="round" opacity={Math.sin(Math.PI * ph)} />;
      })}
    </g>
  );

// ---------------------------------------------------------------- HUD (pantalla)
/** Lupa: círculo de 600 px en la mitad baja; `children` es un svg de 600x600 con el detalle. */
export const Lupa: React.FC<{ f: number; desde: number; hasta?: number; children: React.ReactNode; y?: number }> = ({ f, desde, hasta = 1e9, children, y = 1260 }) => {
  if (f < desde || f > hasta + 8) return null;
  const s = pop(f, desde) * (1 - lin(f, hasta, hasta + 8));
  const arc = (f * 3) % 360;
  return (
    <div style={{ position: "absolute", left: 540 - 300, top: y - 300, width: 600, height: 600, transform: `scale(${s})` }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "50%", overflow: "hidden", background: "#FFF6E6", boxShadow: "0 18px 40px rgba(0,0,0,0.3)" }}>
        <svg width={600} height={600} viewBox="0 0 600 600">
          <Defs />
          {children}
        </svg>
      </div>
      <svg width={600} height={600} style={{ position: "absolute", inset: 0 }}>
        <circle cx={300} cy={300} r={292} fill="none" stroke="#fff" strokeWidth={14} />
        <circle cx={300} cy={300} r={292} fill="none" stroke="#C8E86A" strokeWidth={14} strokeDasharray="300 1600" transform={`rotate(${arc} 300 300)`} strokeLinecap="round" />
        <circle cx={300} cy={300} r={292} fill="none" stroke={K.linea} strokeWidth={3} opacity={0.4} />
      </svg>
    </div>
  );
};

/** Letrero colgante verde (abajo a la izquierda) con el paso actual. */
export const Letrero: React.FC<{ f: number; desde: number; texto: string; hasta?: number; color?: string }> = ({ f, desde, texto, hasta = 1e9, color = K.verdeOsc }) => {
  if (f < desde || f > hasta) return null;
  const s = pop(f, desde);
  const sw = 6 * rebote(f, desde) + 2 * Math.sin(f * 0.08);
  return (
    <div style={{ position: "absolute", left: 60, top: 1560, width: 300, height: 190, transformOrigin: "150px 0", transform: `scale(${s}) rotate(${sw}deg)` }}>
      <svg width={300} height={190}>
        <line x1={70} y1={0} x2={70} y2={40} stroke="#555" strokeWidth={6} />
        <line x1={230} y1={0} x2={230} y2={40} stroke="#555" strokeWidth={6} />
        <rect x={10} y={40} width={280} height={140} rx={18} fill={color} stroke="#fff" strokeWidth={8} />
      </svg>
      <div style={{ position: "absolute", left: 10, width: 280, top: 66, textAlign: "center", fontFamily: NF, fontWeight: 900, fontSize: texto.length > 7 ? 44 : 58, color: "#fff", whiteSpace: "nowrap" }}>{texto}</div>
    </div>
  );
};

/** Etiqueta de salto de tiempo «▶▶ texto» (o ◀◀). */
export const Salto: React.FC<{ f: number; desde: number; hasta?: number; texto: string; atras?: boolean; y?: number }> = ({ f, desde, hasta = 1e9, texto, atras = false, y = 420 }) => {
  if (f < desde || f > hasta) return null;
  const s = pop(f, desde);
  return (
    <div style={{ position: "absolute", left: 80, top: y, display: "flex", alignItems: "center", gap: 18, transform: `translateX(${(1 - s) * -200}px)`, opacity: clamp(s * 1.5) }}>
      <svg width={100} height={66} viewBox="0 0 160 100" style={{ transform: atras ? "scaleX(-1)" : undefined }}>
        <path d="M10 10 L78 50 L10 90 Z M82 10 L150 50 L82 90 Z" fill={K.verde} stroke={K.linea} strokeWidth={6} strokeLinejoin="round" />
      </svg>
      <div style={{ fontFamily: NF, fontWeight: 900, fontSize: 58, color: "#fff", WebkitTextStroke: `10px ${K.texto}`, paintOrder: "stroke fill" }}>{texto}</div>
    </div>
  );
};

/** Etiqueta grande con ✓ / ✕ (pantalla). */
export const Marca: React.FC<{ f: number; desde: number; hasta?: number; texto: string; ok: boolean; y?: number; x?: number; size?: number; rot?: number }> = ({ f, desde, hasta = 1e9, texto, ok, y = 1180, x = 540, size = 60, rot = 0 }) => {
  if (f < desde || f > hasta) return null;
  const s = pop(f, desde);
  const col = ok ? K.verdeOsc : K.rojo;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${rot}deg)`, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 16, padding: `${size * 0.16}px ${size * 0.45}px ${size * 0.2}px ${size * 0.2}px`, borderRadius: 999, background: "#fff", border: `6px solid ${col}`, boxShadow: "0 10px 0 rgba(58,42,42,0.25)" }}>
      <svg width={size * 1.1} height={size * 1.1} viewBox="-60 -60 120 120">
        <Icono ok={ok} x={0} y={0} r={52} />
      </svg>
      <div style={{ fontFamily: NF, fontWeight: 900, fontSize: size, color: col }}>{texto}</div>
    </div>
  );
};

/** Texto de la pizarra que se escribe letra a letra (mundo). */
export const Tiza: React.FC<{ f: number; desde: number; texto: string; x: number; y: number; size?: number; color?: string }> = ({ f, desde, texto, x, y, size = 80, color = "#FFF6D8" }) => {
  if (f < desde) return null;
  const n = Math.min(texto.length, Math.floor((f - desde) / 1.5) + 1);
  return (
    <text x={x} y={y} textAnchor="middle" fontFamily={NF} fontWeight={900} fontSize={size} fill={color}>
      {texto.slice(0, n)}
    </text>
  );
};

// ---------------------------------------------------------------- cierre: guía + CTA
export const Logo: React.FC<{ size?: number; fondo?: boolean }> = ({ size = 200, fondo = true }) => (
  <svg width={size} height={size} viewBox="0 0 400 400">
    {fondo ? <circle cx={200} cy={200} r={200} fill={K.crema} /> : null}
    <path d="M112 118 C70 120 52 190 74 250 C84 276 112 270 120 244 L140 160 Z" fill="#B9612A" stroke={K.linea} strokeWidth={8} />
    <path d="M288 118 C330 120 348 190 326 250 C316 276 288 270 280 244 L260 160 Z" fill="#B9612A" stroke={K.linea} strokeWidth={8} />
    <ellipse cx={200} cy={190} rx={100} ry={96} fill="#F2A04B" stroke={K.linea} strokeWidth={8} />
    <ellipse cx={200} cy={232} rx={58} ry={44} fill="#FFE6C4" stroke={K.linea} strokeWidth={7} />
    <ellipse cx={200} cy={212} rx={24} ry={16} fill={K.linea} />
    <path d="M200 226 L200 244 M200 244 C190 256 176 254 170 246 M200 244 C210 256 224 254 230 246" stroke={K.linea} strokeWidth={7} fill="none" strokeLinecap="round" />
    <ellipse cx={160} cy={166} rx={16} ry={19} fill="#fff" stroke={K.linea} strokeWidth={5} />
    <ellipse cx={240} cy={166} rx={16} ry={19} fill="#fff" stroke={K.linea} strokeWidth={5} />
    <circle cx={162} cy={169} r={10} fill="#3A2214" />
    <circle cx={242} cy={169} r={10} fill="#3A2214" />
    <circle cx={166} cy={163} r={4} fill="#fff" />
    <circle cx={246} cy={163} r={4} fill="#fff" />
    <ellipse cx={135} cy={215} rx={14} ry={9} fill={K.rosa} />
    <ellipse cx={265} cy={215} rx={14} ry={9} fill={K.rosa} />
    <path d="M128 276 C160 296 240 296 272 276" stroke={K.linea} strokeWidth={16} fill="none" strokeLinecap="round" />
    <path d="M128 276 C160 296 240 296 272 276" stroke="#2E9E7E" strokeWidth={8} fill="none" strokeLinecap="round" />
    <circle cx={200} cy={294} r={12} fill="#FFC23D" stroke={K.linea} strokeWidth={5} />
    <path d="M200 306 C196 350 130 352 96 330" stroke={K.linea} strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M200 306 C196 350 130 352 96 330" stroke={K.naranja} strokeWidth={7} fill="none" strokeLinecap="round" />
    <circle cx={92} cy={327} r={14} fill="none" stroke={K.linea} strokeWidth={9} />
  </svg>
);

/** La guía que se está preparando (sin fecha ni promesa). */
export const Guia: React.FC<{ f: number; desde: number; nota?: string }> = ({ f, desde, nota }) => {
  const s = pop(f, desde);
  const rot = -8 + 7 * Math.sin(f * 0.09);
  const bob = -16 * Math.sin(f * 0.13);
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 540, top: 1040, width: 560, height: 760, transform: `translate(-50%, calc(-50% + ${bob}px)) scale(${0.5 + 0.5 * s}) perspective(1400px) rotateY(${rot}deg) rotate(-3deg)` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "10px 26px 26px 10px", background: `linear-gradient(160deg, ${K.naranja} 0%, ${K.naranjaOsc} 100%)`, border: `6px solid ${K.linea}`, boxShadow: `-18px 0 0 #B9612A, 0 30px 60px rgba(58,42,42,0.35)`, overflow: "hidden" }}>
          <div style={{ position: "absolute", left: 50, right: 40, top: 60 }}>
            <Logo size={140} />
            <div style={{ marginTop: 30, fontFamily: NF, fontWeight: 900, fontSize: 76, lineHeight: 1, color: "#fff", letterSpacing: "-0.02em" }}>Educa a tu perro sin gritos</div>
            <div style={{ marginTop: 24, fontFamily: NF, fontWeight: 800, fontSize: 34, lineHeight: 1.2, color: K.crema }}>Correa, ladridos y pis en casa, paso a paso</div>
          </div>
          <div style={{ position: "absolute", left: 50, bottom: 44, fontFamily: NF, fontWeight: 900, fontSize: 32, letterSpacing: "0.16em", color: K.linea }}>CORREA FLOJA</div>
        </div>
      </div>
      {f >= desde + 10 ? (
        <div style={{ position: "absolute", left: 540, top: 1500, transform: `translate(-50%, -50%) scale(${pop(f, desde + 10)}) rotate(-2deg)`, padding: "10px 40px 16px", borderRadius: 999, background: "#fff", border: `6px solid ${K.linea}`, fontFamily: NF, fontWeight: 900, fontSize: 52, color: K.texto, whiteSpace: "nowrap" }}>EN PREPARACIÓN</div>
      ) : null}
      {nota ? <div style={{ position: "absolute", left: 90, width: 900, top: 1600, textAlign: "center", fontFamily: NF, fontWeight: 800, fontSize: 32, lineHeight: 1.25, color: K.texto, WebkitTextStroke: "8px #fff", paintOrder: "stroke fill" }}>{nota}</div> : null}
    </AbsoluteFill>
  );
};

/** CTA «Comenta GUÍA»: la palabra se escribe en una caja de comentario y se envía. */
export const CTAGuia: React.FC<{ f: number; desde: number }> = ({ f, desde }) => {
  const palabra = "GUÍA";
  const typed = palabra.slice(0, Math.max(0, Math.floor((f - desde - 8) / 3)));
  const tSent = desde + 8 + palabra.length * 3 + 10;
  const sent = f >= tSent;
  const ph = ((f - tSent) % 24) / 24;
  return (
    <AbsoluteFill>
      <div style={{ position: "absolute", left: 0, width: 1080, top: 430, textAlign: "center", fontFamily: NF, fontWeight: 900, fontSize: 130, color: K.texto, WebkitTextStroke: `16px #fff`, paintOrder: "stroke fill", transform: `scale(${pop(f, desde) * (1 + 0.05 * Math.sin(f * 0.25))}) rotate(${2 * Math.sin(f * 0.17)}deg)` }}>Comenta</div>
      <div style={{ position: "absolute", left: 90, top: 680, width: 900, height: 160, borderRadius: 44, background: "#fff", border: `6px solid ${K.linea}`, boxShadow: "0 14px 0 rgba(58,42,42,0.25)", transform: `scale(${pop(f, desde + 4)})` }}>
        <div style={{ position: "absolute", left: 26, top: 32, width: 90, height: 90 }}>
          <Logo size={90} />
        </div>
        <div style={{ position: "absolute", left: 140, top: 30, fontFamily: NF, fontWeight: 900, fontSize: 76, color: sent ? K.naranja : K.texto }}>
          {typed}
          {!sent && Math.floor(f / 8) % 2 ? "|" : ""}
        </div>
        <div style={{ position: "absolute", right: 26, top: 32, width: 90, height: 90, borderRadius: "50%", background: sent ? K.verdeOsc : K.naranja, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width={50} height={50} viewBox="0 0 50 50">
            <path d="M25 42 L25 10 M10 24 L25 9 L40 24" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
      {sent ? (
        <div style={{ position: "absolute", left: 540, top: 960, transform: `translate(-50%, -50%) scale(${pop(f, tSent) * (1 + 0.06 * Math.sin(f * 0.3))})`, padding: "10px 40px 16px", borderRadius: 999, background: K.naranja, border: `6px solid ${K.linea}`, fontFamily: NF, fontWeight: 900, fontSize: 50, color: "#fff", whiteSpace: "nowrap" }}>
          Te aviso cuando esté lista
        </div>
      ) : null}
      {sent && f > tSent - 6 ? <div style={{ position: "absolute", left: 870 - 70, top: 760 - 70, width: 140, height: 140, borderRadius: "50%", border: "8px solid rgba(58,42,42,0.5)", transform: `scale(${0.3 + ph * 1.2})`, opacity: 1 - ph }} /> : null}
    </AbsoluteFill>
  );
};
