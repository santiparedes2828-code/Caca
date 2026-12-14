import type { Caption } from "@remotion/captions";
import { loadFont } from "@remotion/fonts";
import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, staticFile } from "remotion";
import { Audio } from "@remotion/media";

// Correa Floja · base de los explicadores 2D (estilo-desarmado.md): paleta pastel, contorno marrón, cámara que
// empuja y atraviesa objetos, subtítulos por frase negros con contorno blanco, rojo para lo negativo.

loadFont({ family: "Nunito", url: staticFile("fonts/nunito-latin-900-normal.woff2"), weight: "900" });
loadFont({ family: "Nunito", url: staticFile("fonts/nunito-latin-800-normal.woff2"), weight: "800" });
export const NF = "Nunito";

export const K = {
  linea: "#3A2A2A",
  naranja: "#FF7A2F",
  naranjaOsc: "#D9561A",
  crema: "#FFF3E2",
  pared: "#DCE9E6",
  paredOsc: "#C3D8D3",
  suelo: "#E8C9A0",
  sueloOsc: "#D4AE80",
  lila: "#A99BE6",
  lilaOsc: "#8C7DD6",
  rosa: "#F4A3A8",
  rojo: "#E8322E",
  verde: "#7BD62E",
  verdeOsc: "#2E9E4F",
  cielo: "#BFE3F5",
  madera: "#D9B48A",
  maderaOsc: "#B88E62",
  pelo: "#5A3A22",
  sudadera: "#3D8BE8",
  sudaderaOsc: "#2B6CC0",
  pantalon: "#2E3E78",
  blanco: "#FFFFFF",
  texto: "#121212",
};
export const L = 5; // grosor de contorno en el mundo (px)

export const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const lin = (f: number, a: number, b: number, from = 0, to = 1, ease?: (x: number) => number) =>
  b <= a ? (f >= b ? to : from) : interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
export const eio = Easing.inOut(Easing.cubic);
export const eo = Easing.out(Easing.cubic);
export const pop = (f: number, at: number, fps = 30) => (f < at ? 0 : spring({ frame: f - at, fps, config: { damping: 10, stiffness: 220 } }));
export const rebote = (f: number, at: number) => (f < at ? 0 : Math.exp(-(f - at) / 6) * Math.sin((f - at) * 0.8));

// ---------- tiempos por palabra ----------
export type Tiempos = {
  caps: Caption[];
  W: (i: number) => number;
  E: (i: number) => number;
  /** índice de la primera palabra que empieza por `w` desde el índice `desde` */
  i: (w: string, desde?: number) => number;
  /** cuadro de la palabra `w` (buscada después de la palabra `tras`, si se da) */
  w: (w: string, tras?: string) => number;
  fin: number;
};
const limpia = (s: string) => s.toLowerCase().replace(/[¿?¡!.,:…"«»]/g, "");
export const tiempos = (caps: Caption[]): Tiempos => {
  const W = (i: number) => Math.round((caps[clamp(i, 0, caps.length - 1)].startMs / 1000) * 30);
  const E = (i: number) => Math.round((caps[clamp(i, 0, caps.length - 1)].endMs / 1000) * 30);
  const i = (w: string, desde = 0) => {
    for (let k = desde; k < caps.length; k++) if (limpia(caps[k].text).startsWith(w)) return k;
    throw new Error(`no está «${w}» desde ${desde}`);
  };
  const w = (p: string, tras?: string) => W(i(p, tras ? i(tras) : 0));
  return { caps, W, E, i, w, fin: E(caps.length - 1) + 40 };
};

// ---------- cámara ----------
export type Clave = [number, number, number, number]; // cuadro, x, y, zoom (punto del mundo que queda en el centro)
export const camara = (f: number, claves: Clave[]) => {
  if (f <= claves[0][0]) return { x: claves[0][1], y: claves[0][2], s: claves[0][3] };
  for (let k = 0; k < claves.length - 1; k++) {
    const [a, x0, y0, s0] = claves[k];
    const [b, x1, y1, s1] = claves[k + 1];
    if (f <= b) {
      const p = eio(clamp((f - a) / Math.max(1, b - a)));
      // el zoom se interpola en escala logarítmica para que los acercamientos se sientan parejos
      return { x: x0 + (x1 - x0) * p, y: y0 + (y1 - y0) * p, s: Math.exp(Math.log(s0) + (Math.log(s1) - Math.log(s0)) * p) };
    }
  }
  const u = claves[claves.length - 1];
  return { x: u[1], y: u[2], s: u[3] };
};
export const Cam: React.FC<{ f: number; claves: Clave[]; children: React.ReactNode; respira?: boolean }> = ({ f, claves, children, respira = true }) => {
  const c = camara(f, claves);
  const r = respira ? 1 + 0.006 * Math.sin(f * 0.07) : 1;
  return <AbsoluteFill style={{ transformOrigin: "0 0", transform: `translate(540px, 960px) scale(${c.s * r}) translate(${-c.x}px, ${-c.y}px)` }}>{children}</AbsoluteFill>;
};

/** Escenas con «zoom a través»: la escena A se acerca a un punto y la B aparece desde dentro. */
export type Tramo = { desde: number; dibujar: (f: number) => React.ReactNode; entrada?: "zoom" | "corte" | "rebobina" | "funde" };
export const Tramos: React.FC<{ f: number; tramos: Tramo[]; dur?: number }> = ({ f, tramos, dur = 14 }) => {
  let k = 0;
  while (k < tramos.length - 1 && f >= tramos[k + 1].desde) k++;
  const t = tramos[k];
  const local = f - t.desde;
  const tipo = t.entrada ?? "zoom";
  const enTr = k > 0 && local < dur && tipo !== "corte";
  if (!enTr) return <AbsoluteFill>{t.dibujar(f)}</AbsoluteFill>;
  const p = eio(local / dur);
  const prev = tramos[k - 1];
  if (tipo === "rebobina") {
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ opacity: 1 - p }}>{prev.dibujar(f)}</AbsoluteFill>
        <AbsoluteFill style={{ opacity: p }}>{t.dibujar(f)}</AbsoluteFill>
        <Rebobinado p={local / dur} />
      </AbsoluteFill>
    );
  }
  if (tipo === "funde") {
    return (
      <AbsoluteFill>
        <AbsoluteFill>{prev.dibujar(f)}</AbsoluteFill>
        <AbsoluteFill style={{ opacity: p }}>{t.dibujar(f)}</AbsoluteFill>
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transformOrigin: "540px 900px", transform: `scale(${1 + 2.2 * p * p})`, opacity: 1 - lin(p, 0.55, 1) }}>{prev.dibujar(f)}</AbsoluteFill>
      <AbsoluteFill style={{ transformOrigin: "540px 900px", transform: `scale(${0.35 + 0.65 * p})`, opacity: lin(p, 0.25, 0.7), borderRadius: `${(1 - p) * 400}px` }}>{t.dibujar(f)}</AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Líneas blancas horizontales e icono ◀◀ (rebobinado). */
export const Rebobinado: React.FC<{ p: number }> = ({ p }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {Array.from({ length: 7 }, (_, k) => (
      <div key={k} style={{ position: "absolute", left: 0, right: 0, top: 260 * k + ((p * 900 + k * 97) % 260), height: 4, background: "rgba(255,255,255,0.85)", opacity: Math.sin(Math.PI * clamp(p)) }} />
    ))}
    <svg width={160} height={100} viewBox="0 0 160 100" style={{ position: "absolute", left: 80, top: 860, opacity: Math.sin(Math.PI * clamp(p)) }}>
      <path d="M78 10 L10 50 L78 90 Z M150 10 L82 50 L150 90 Z" fill={K.verde} stroke={K.blanco} strokeWidth={6} strokeLinejoin="round" />
    </svg>
  </AbsoluteFill>
);

// ---------- subtítulos por frase ----------
export type EstiloSubs = {
  /** palabras (sin signos, minúsculas) que van en MAYÚSCULAS grandes */
  claves?: string[];
  /** palabras que ponen la frase entera en rojo */
  rojas?: string[];
  /** palabras en verde (lo correcto) */
  verdes?: string[];
};
export const Subtitulos: React.FC<{ t: Tiempos; f: number; estilo: EstiloSubs; ocultarDesde?: number }> = ({ t, f, estilo, ocultarDesde }) => {
  if (ocultarDesde !== undefined && f >= ocultarDesde) return null;
  const caps = t.caps;
  // bloques: corte en signo de puntuación o a las 4 palabras; una palabra clave va sola
  const bloques: number[][] = [];
  let cur: number[] = [];
  caps.forEach((c, k) => {
    const lw = limpia(c.text);
    if ((estilo.claves ?? []).includes(lw)) {
      if (cur.length) bloques.push(cur);
      bloques.push([k]);
      cur = [];
      return;
    }
    cur.push(k);
    if (/[.,:…?!]$/.test(c.text) || cur.length >= 4) {
      bloques.push(cur);
      cur = [];
    }
  });
  if (cur.length) bloques.push(cur);
  let b = -1;
  for (let k = 0; k < bloques.length; k++) if (f >= t.W(bloques[k][0]) - 1) b = k;
  if (b < 0) return null;
  const bloque = bloques[b];
  const finBloque = b + 1 < bloques.length ? t.W(bloques[b + 1][0]) - 1 : t.E(caps.length - 1) + 30;
  const salida = lin(f, finBloque - 5, finBloque, 0, 1);
  const esClave = bloque.length === 1 && (estilo.claves ?? []).includes(limpia(caps[bloque[0]].text));
  const roja = bloque.some((k) => (estilo.rojas ?? []).includes(limpia(caps[k].text)));
  const size = esClave ? 96 : 64;
  return (
    <div style={{ position: "absolute", left: 40, width: 1000, top: esClave ? 240 : 262, textAlign: "center", whiteSpace: "nowrap" }}>
      {bloque.map((k, j) => {
        // el primer bloque ya está entero en el cuadro 0 (texto legible sin audio)
        const at = b === 0 ? -10 : t.W(k);
        if (f < at - 1) return null;
        const d = clamp((f - at + 1) / 5);
        const lw = limpia(caps[k].text);
        const verde = (estilo.verdes ?? []).includes(lw);
        let txt = caps[k].text.replace(/[,:…]+$/, "").replace(/\.$/, "").replace(/"/g, "");
        if (esClave) txt = txt.toUpperCase();
        const fill = roja ? K.rojo : verde ? K.verdeOsc : K.texto;
        const sal = clamp(salida * 1.4 - j * 0.12);
        const s = esClave ? 0.6 + 0.4 * spring({ frame: f - at, fps: 30, config: { damping: 8, stiffness: 240 } }) : 1.12 - 0.12 * d;
        return (
          <span
            key={k}
            style={{
              display: "inline-block",
              margin: "0 10px",
              fontFamily: NF,
              fontWeight: 900,
              fontSize: size,
              letterSpacing: esClave ? "0.01em" : "0",
              color: d < 1 ? `rgba(255,255,255,${0.5 + 0.5 * d})` : fill,
              WebkitTextStroke: `${esClave ? 14 : 12}px ${d < 1 ? "rgba(160,160,160,0.6)" : K.blanco}`,
              paintOrder: "stroke fill",
              textShadow: "0 4px 10px rgba(0,0,0,0.18)",
              transform: `translateY(${-8 * Math.sin(Math.PI * d) - 20 * sal}px) scale(${s})`,
              opacity: 1 - sal,
            }}
          >
            {txt}
          </span>
        );
      })}
    </div>
  );
};

// ---------- sonido ----------
export const Snd: React.FC<{ at: number; src: string; vol?: number }> = ({ at, src, vol = 0.4 }) => (
  <Sequence from={Math.max(0, at)} durationInFrames={45} layout="none">
    <Audio src={staticFile(src)} volume={vol} />
  </Sequence>
);
