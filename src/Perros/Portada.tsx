import React from "react";
import { AbsoluteFill } from "remotion";
import { K, NF } from "./base";
import { ModoPortada } from "./Comun";
import { VideoCorrea } from "./Correa";
import { VideoLadra } from "./Ladra";
import { Logo } from "./objetos";
import { VideoPis } from "./Pis";

// Portadas de TikTok (1080x1920) y foto de perfil (1080x1080) de la cuenta «Correa Floja».
// La portada es una composición larga: se exporta con `remotion still PortadaPerro --frame=<frame>` (el de cada video).
const PORTADAS = {
  correa: { V: VideoCorrea, frame: 35, l1: "¿TU PERRO", l2: "TE ARRASTRA?", pie: "Se arregla en 2 pasos" },
  ladra: { V: VideoLadra, frame: 30, l1: "¿LADRA CUANDO", l2: "TE VAS?", pie: "3 cambios en casa" },
  pis: { V: VideoPis, frame: 50, l1: "¿SIGUE HACIENDO", l2: "PIS EN CASA?", pie: "Los 2 errores" },
} as const;

const linea: React.CSSProperties = { fontFamily: NF, fontWeight: 900, lineHeight: 1.02, WebkitTextStroke: "22px #fff", paintOrder: "stroke fill", letterSpacing: "-0.01em" };

export const PortadaPerro: React.FC<{ v: keyof typeof PORTADAS }> = ({ v }) => {
  const c = PORTADAS[v];
  const V = c.V;
  return (
    <AbsoluteFill>
      <ModoPortada.Provider value>
        <V />
      </ModoPortada.Provider>
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(255,246,230,0.85) 0%, rgba(255,246,230,0.0) 42%)" }} />
      <div style={{ position: "absolute", left: 0, width: 1080, top: 250, textAlign: "center" }}>
        <div style={{ ...linea, fontSize: 112, color: K.texto }}>{c.l1}</div>
        <div style={{ ...linea, fontSize: 132, color: K.rojo }}>{c.l2}</div>
        <div style={{ display: "inline-block", marginTop: 26, padding: "10px 40px 16px", borderRadius: 999, background: K.verdeOsc, border: `6px solid #fff`, fontFamily: NF, fontWeight: 900, fontSize: 58, color: "#fff" }}>{c.pie}</div>
      </div>
      <div style={{ position: "absolute", left: 40, bottom: 330, display: "flex", alignItems: "center", gap: 16, padding: "10px 26px 10px 12px", borderRadius: 999, background: "#fff", border: `5px solid ${K.linea}` }}>
        <Logo size={70} />
        <span style={{ fontFamily: NF, fontWeight: 900, fontSize: 40, color: K.texto }}>Correa Floja</span>
      </div>
    </AbsoluteFill>
  );
};

/** Foto de perfil: el logo sobre naranja (TikTok la recorta en círculo). */
export const LogoPerfil: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, #FF9A55 0%, ${K.naranja} 55%, ${K.naranjaOsc} 100%)`, alignItems: "center", justifyContent: "center" }}>
    <div style={{ width: 860, height: 860, borderRadius: "50%", background: K.crema, border: `14px solid ${K.linea}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Logo size={800} fondo={false} />
    </div>
  </AbsoluteFill>
);
