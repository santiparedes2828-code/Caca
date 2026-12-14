import React from "react";
import { AbsoluteFill, staticFile, useCurrentFrame } from "remotion";
import { Audio } from "@remotion/media";
import { EstiloSubs, Snd, Subtitulos, Tiempos, Tramo, Tramos } from "./base";

// Envoltorio común de los tres videos: tramos con transición, subtítulos por frase, voz, música y efectos.
export type Sfx = { at: number; src: string; vol?: number };

/** Dentro de una portada: solo el dibujo (sin subtítulos, HUD ni audio). */
export const ModoPortada = React.createContext(false);

export const Explicador: React.FC<{
  slug: string;
  t: Tiempos;
  tramos: Tramo[];
  hud?: (f: number) => React.ReactNode;
  estilo: EstiloSubs;
  ocultarSubsDesde: number;
  sfx?: Sfx[];
}> = ({ slug, t, tramos, hud, estilo, ocultarSubsDesde, sfx = [] }) => {
  const f = useCurrentFrame();
  const portada = React.useContext(ModoPortada);
  if (portada) {
    return (
      <AbsoluteFill style={{ background: "#DCE9E6", overflow: "hidden" }}>
        <Tramos f={f} tramos={tramos} />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ background: "#DCE9E6", overflow: "hidden" }}>
      <Tramos f={f} tramos={tramos} />
      {hud ? hud(f) : null}
      <Subtitulos t={t} f={f} estilo={estilo} ocultarDesde={ocultarSubsDesde} />
      <Audio src={staticFile(`audio/voz_${slug}_1.wav`)} />
      <Audio src={staticFile(`audio/musica_${slug}_1.wav`)} volume={0.16} />
      {tramos.slice(1).map((x, k) => (
        <Snd key={`w${k}`} at={x.desde - 4} src={x.entrada === "rebobina" ? "sfx/rebobinar.wav" : "sfx/whoosh.wav"} vol={0.3} />
      ))}
      {sfx.map((s, k) => (
        <Snd key={`s${k}`} at={s.at} src={s.src} vol={s.vol ?? 0.4} />
      ))}
    </AbsoluteFill>
  );
};
