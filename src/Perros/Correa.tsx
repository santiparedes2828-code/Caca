import type { Caption } from "@remotion/captions";
import React from "react";
import caps from "../data/captions-perro_correa-1.json";
import { K, lin, pop, tiempos } from "./base";
import { Explicador } from "./Comun";
import { Cabeza, Calle, Pizarra, Salon } from "./escenarios";
import { CTAGuia, Destellos, Galleta, Guia, Icono, Letrero, Lupa, Marca, Mundo, Salto, Tiza } from "./objetos";
import { Correa as Cuerda, Dueno, DuenoProps, Perro, PerroProps, collarPerro, manoDueno } from "./personajes";

// Video 1 · «¿Tu perro te arrastra en cada paseo?» — explicador 2D (estilo-desarmado.md).
const t = tiempos(caps as Caption[]);
export const CORREA_FRAMES = t.fin;

const w = t.w;
const HAY = w("hay");
const UNO = w("uno");
const DOS2 = w("dos", "gritos");
const HAZLO = w("hazlo");
const RAZON2 = w("razón", "hazlo") - 9;
const AHORA = w("ahora");
const ESTOY = w("estoy");
const COMENTA = w("comenta");

const Polvo: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => (
  <g>
    {[0, 1, 2, 3].map((k) => {
      const ph = ((f + k * 5) % 20) / 20;
      return <circle key={k} cx={x - 120 * ph - k * 10} cy={y - 30 * ph} r={18 + 30 * ph} fill="#fff" opacity={0.8 * (1 - ph)} />;
    })}
  </g>
);

/** Paseo con correa: dueño y perro con la correa entre los dos. */
const Pareja: React.FC<{ d: DuenoProps; p: PerroProps; tension: number; f: number }> = ({ d, p, tension, f }) => (
  <>
    <Dueno {...d} />
    <Cuerda de={manoDueno(d)} a={collarPerro(p)} tension={tension} f={f} />
    <Perro {...p} />
  </>
);

export const VideoCorrea: React.FC = () => (
  <Explicador
    slug="perro_correa"
    t={t}
    estilo={{ claves: ["árbol", "premio"], rojas: ["rebelde", "tirones", "gritos", "funciona"], verdes: ["afloja", "floja", "avanza"] }}
    ocultarSubsDesde={COMENTA - 2}
    tramos={[
      // 1 · gancho: el perro arrastra al dueño por la calle (cambios de plano cada 12 cuadros)
      {
        desde: 0,
        dibujar: (f) => {
          const d: DuenoProps = { x: 330, y: 1560, s: 0.82, f, inclina: -20, brazo: 62, codo: 8, brazo2: -30, codo2: 30, paso: f * 0.35 };
          const p: PerroProps = { x: 770, y: 1580, s: 0.78, f, tira: 1, paso: f * 0.55, cola: 0.2, ojos: "abiertos" };
          return (
            <Mundo
              f={f}
              claves={[
                [0, 880, 1260, 2.0],
                [10, 880, 1260, 1.8],
                [12, 330, 1100, 1.7],
                [22, 330, 1110, 1.55],
                [24, 560, 1250, 1.0],
                [HAY - 16, 600, 1260, 1.1],
                [HAY - 1, 890, 1150, 2.4],
              ]}
            >
              <Calle f={f} avance={f * 14} />
              <Polvo x={290} y={1555} f={f} />
              <Pareja d={d} p={p} tension={1} f={f} />
            </Mundo>
          );
        },
      },
      // 2 · dentro de la cabeza: «no es rebelde» → «dos pasos»
      {
        desde: HAY - 1,
        dibujar: (f) => {
          const reb = w("rebelde");
          const borra = w("arregla");
          const dos = w("dos");
          return (
            <Mundo f={f} claves={[[HAY, 540, 1080, 0.92], [UNO, 540, 1060, 1.0]]}>
              <Cabeza f={f}>
                <Pizarra titulo="REGLAS DEL PASEO">
                  {f < borra ? <Tiza f={f} desde={reb - 2} texto="¿REBELDE?" x={540} y={1110} size={96} /> : null}
                  {f >= reb + 6 && f < borra ? <Icono ok={false} x={780} y={1180} r={70} s={pop(f, reb + 6)} /> : null}
                  {f >= dos ? (
                    <g transform={`translate(540 1130) scale(${pop(f, dos)})`}>
                      <text x={0} y={0} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={150} fill="#FFC23D">
                        2 PASOS
                      </text>
                    </g>
                  ) : null}
                  {f >= dos + 8 ? (
                    <g opacity={lin(f, dos + 8, dos + 14)}>
                      <text x={300} y={1260} fontFamily="Nunito" fontWeight={900} fontSize={54} fill="#FFF6D8">1 ______</text>
                      <text x={560} y={1260} fontFamily="Nunito" fontWeight={900} fontSize={54} fill="#FFF6D8">2 ______</text>
                    </g>
                  ) : null}
                </Pizarra>
                {/* el perrito dentro, mirando la pizarra */}
                <Perro x={300} y={1700} s={0.55} f={f} sentado={1} ojos={f < reb ? "preocupado" : "abiertos"} cola={0.3} />
              </Cabeza>
            </Mundo>
          );
        },
      },
      // 3 · paso 1: correa tensa → te paras, quieto como un árbol
      {
        desde: UNO - 4,
        dibujar: (f) => {
          const paras = w("paras");
          const quieto = w("quieto");
          const parado = f >= paras;
          const arbol = lin(f, quieto, quieto + 12, 0, 1);
          const d: DuenoProps = { x: 330, y: 1560, s: 0.82, f, inclina: parado ? -4 * (1 - arbol) : -16, brazo: parado ? 40 : 58, codo: 10, brazo2: -10, paso: parado ? 0 : f * 0.35, firme: parado ? 1 : 0, arbol };
          const p: PerroProps = { x: 790, y: 1580, s: 0.78, f, tira: 1, paso: f < w("sin") ? f * 0.55 : 0, cola: 0.2, ojos: f >= w("sin") ? "preocupado" : "abiertos" };
          const avance = Math.min(f, paras) * 10;
          return (
            <Mundo f={f} claves={[[UNO - 4, 560, 1200, 0.95], [w("tensa"), 600, 1250, 1.12], [quieto - 2, 560, 1150, 1.0], [quieto + 10, 470, 1000, 0.8], [DOS2, 540, 1110, 0.92]]}>
              <Calle f={f} avance={avance} />
              <Pareja d={d} p={p} tension={1} f={f} />
            </Mundo>
          );
        },
      },
      // 4 · paso 2: se afloja → premio a tu lado → seguís caminando
      {
        desde: DOS2 - 4,
        entrada: "funde",
        dibujar: (f) => {
          const afloja = w("afloja");
          const premio = w("premio");
          const sigues = w("sigues");
          const vuelve = lin(f, DOS2 + 4, afloja + 4, 0, 1);
          const caminan = f >= sigues;
          const d: DuenoProps = {
            x: 330,
            y: 1560,
            s: 0.82,
            f,
            inclina: 0,
            brazo: caminan ? 30 : f >= premio ? lin(f, premio, premio + 8, 30, 52) : 30,
            codo: f >= premio && !caminan ? lin(f, premio, premio + 8, 10, 40) : 10,
            brazo2: -10,
            paso: caminan ? (f - sigues) * 0.25 : 0,
            firme: caminan ? 0 : 1,
          };
          const p: PerroProps = caminan
            ? { x: 640, y: 1580, s: 0.78, f, paso: (f - sigues) * 0.35, cola: 1, ojos: "feliz", lengua: true }
            : { x: 790 - 170 * vuelve, y: 1580, s: 0.78, dir: vuelve > 0.05 ? -1 : 1, f, paso: vuelve > 0 && vuelve < 1 ? f * 0.5 : 0, sentado: f >= premio ? lin(f, premio - 6, premio + 2) : 0, cola: 0.4 + 0.6 * vuelve, ojos: f >= premio ? "feliz" : "abiertos" };
          const tension = lin(f, afloja - 8, afloja + 4, 1, 0.05);
          const mano = manoDueno(d);
          return (
            <Mundo f={f} claves={[[DOS2 - 4, 480, 1100, 0.85], [afloja, 520, 1220, 1.0], [premio + 4, 480, 1230, 1.1], [sigues, 500, 1200, 1.0], [HAZLO, 520, 1180, 0.95]]}>
              <Calle f={f} avance={caminan ? (f - sigues) * 6 : 0} />
              <Pareja d={d} p={p} tension={tension} f={f} />
              {f >= premio && !caminan ? <Galleta x={mano[0] + 30} y={mano[1] + 10} s={0.8} rot={-20} /> : null}
              <Destellos x={mano[0] + 30} y={mano[1]} f={f} at={premio + 6} />
            </Mundo>
          );
        },
      },
      // 5 · hazlo en cada paseo: el día pasa (▶▶)
      {
        desde: HAZLO - 4,
        entrada: "funde",
        dibujar: (f) => {
          const noche = Math.max(0, Math.sin(((f - HAZLO) / 26) * Math.PI));
          const d: DuenoProps = { x: 330, y: 1560, s: 0.82, f, brazo: 30, codo: 10, brazo2: -10, paso: f * 0.25 };
          const p: PerroProps = { x: 640, y: 1580, s: 0.78, f, paso: f * 0.35, cola: 1, ojos: "feliz", lengua: true };
          return (
            <Mundo f={f} claves={[[HAZLO - 4, 520, 1180, 0.95], [RAZON2 - 14, 560, 1220, 1.05], [RAZON2 - 1, 750, 1100, 2.3]]}>
              <Calle f={f} avance={f * 9} noche={noche} />
              <Pareja d={d} p={p} tension={0.05} f={f} />
            </Mundo>
          );
        },
      },
      // 6 · la razón: la regla vieja dentro de la cabeza (◀◀ antes)
      {
        desde: RAZON2,
        dibujar: (f) => {
          const tiraba = w("tiraba");
          const avanz = w("avanzabas");
          const funciona = w("funciona");
          return (
            <Mundo f={f} claves={[[RAZON2, 540, 980, 0.84], [w("tiraba"), 540, 1110, 1.0], [AHORA, 540, 1080, 1.06]]}>
              <Cabeza f={f}>
                <Pizarra titulo="REGLA DE ANTES">
                  <Tiza f={f} desde={tiraba} texto="TIRAR" x={540} y={1060} size={110} color="#FF8A80" />
                  <Tiza f={f} desde={avanz} texto="= AVANZAR" x={540} y={1200} size={100} color="#FF8A80" />
                  {f >= funciona ? (
                    <g transform={`translate(560 1290) rotate(-8) scale(${pop(f, funciona)})`}>
                      <rect x={-250} y={-62} width={500} height={110} rx={18} fill="none" stroke={K.rojo} strokeWidth={12} />
                      <text x={0} y={22} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={76} fill={K.rojo}>
                        ¡FUNCIONA!
                      </text>
                    </g>
                  ) : null}
                </Pizarra>
                <Perro x={290} y={1700} s={0.55} f={f} tira={1} paso={f * 0.5} ojos="abiertos" cola={0.6} />
              </Cabeza>
            </Mundo>
          );
        },
      },
      // 7 · la regla nueva: correa floja = avanza
      {
        desde: AHORA - 4,
        entrada: "funde",
        dibujar: (f) => {
          const floja = w("floja", "contrario");
          const avanza = w("avanza", "floja");
          const borrado = lin(f, AHORA, AHORA + 12, 0, 1);
          return (
            <Mundo f={f} claves={[[AHORA - 4, 540, 1080, 1.0], [ESTOY, 540, 1100, 1.1]]}>
              <Cabeza f={f}>
                <Pizarra titulo="REGLA NUEVA">
                  {borrado < 1 ? (
                    <g opacity={1 - borrado}>
                      <text x={540} y={1060} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={110} fill="#FF8A80">TIRAR</text>
                      <text x={540} y={1200} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={100} fill="#FF8A80">= AVANZAR</text>
                    </g>
                  ) : null}
                  {borrado > 0 && borrado < 1 ? <rect x={180 + 720 * borrado - 60} y={1000} width={120} height={240} rx={20} fill="#FFC23D" stroke={K.linea} strokeWidth={5} /> : null}
                  <Tiza f={f} desde={w("correa", "contrario")} texto="CORREA FLOJA" x={540} y={1070} size={92} color="#B9F27A" />
                  <Tiza f={f} desde={avanza} texto="= AVANZA" x={540} y={1210} size={100} color="#B9F27A" />
                  {f >= avanza + 6 ? <Icono ok x={830} y={1290} r={60} s={pop(f, avanza + 6)} /> : null}
                </Pizarra>
                <Perro x={290} y={1700} s={0.55} f={f} paso={f >= floja ? f * 0.35 : 0} ojos="feliz" cola={1} lengua />
                <Destellos x={540} y={1130} f={f} at={avanza} n={14} r={300} />
              </Cabeza>
            </Mundo>
          );
        },
      },
      // 8 · la guía en preparación
      {
        desde: ESTOY - 4,
        dibujar: (f) => (
          <>
            <Mundo f={f} claves={[[ESTOY - 4, 560, 1150, 1.0], [COMENTA, 560, 1180, 1.06]]}>
              <Salon f={f} />
              <Perro x={860} y={1700} s={0.62} dir={-1} f={f} sentado={1} ojos="feliz" cola={1} lengua />
            </Mundo>
            <div style={{ position: "absolute", inset: 0, background: "rgba(255,246,230,0.35)" }} />
            <Guia f={f} desde={ESTOY} />
          </>
        ),
      },
      // 9 · CTA
      {
        desde: COMENTA - 4,
        entrada: "funde",
        dibujar: (f) => (
          <>
            <Mundo f={f} claves={[[COMENTA - 4, 560, 1180, 1.0], [t.fin, 640, 1320, 1.25]]}>
              <Salon f={f} />
              <Perro x={600} y={1750} s={0.8} f={f} sentado={1} ojos="feliz" cola={1} lengua />
            </Mundo>
            <div style={{ position: "absolute", inset: 0, background: "rgba(255,246,230,0.25)" }} />
            <CTAGuia f={f} desde={COMENTA} />
          </>
        ),
      },
    ]}
    hud={(f) => (
      <>
        <Letrero f={f} desde={UNO} hasta={DOS2 - 4} texto="PASO 1" />
        <Letrero f={f} desde={DOS2} hasta={HAZLO - 4} texto="PASO 2" />
        <Marca f={f} desde={w("paras")} hasta={w("quieto") - 2} texto="TE PARAS" ok y={600} size={66} />
        <Marca f={f} desde={w("tirones")} hasta={DOS2 - 4} texto="TIRONES" ok={false} y={600} x={300} size={56} rot={-3} />
        <Marca f={f} desde={w("gritos")} hasta={DOS2 - 4} texto="GRITOS" ok={false} y={600} x={780} size={56} rot={3} />
        <Marca f={f} desde={w("afloja")} hasta={w("premio") - 2} texto="CORREA FLOJA" ok y={600} size={62} />
        <Lupa f={f} desde={w("premio") + 4} hasta={w("sigues") - 2} y={760}>
          <rect width={600} height={600} fill="#BFE3F5" />
          <rect y={430} width={600} height={170} fill="#E9DDCB" />
          <Perro x={170} y={620} s={1.05} f={f} sentado={1} ojos="feliz" cola={1} />
          <Galleta x={470} y={240} s={1.4} rot={-15} />
        </Lupa>
        <Salto f={f} desde={HAZLO} hasta={RAZON2 - 4} texto="cada paseo" />
        <Salto f={f} desde={RAZON2 + 2} hasta={AHORA - 4} texto="antes" atras />
      </>
    )}
    sfx={[
      { at: w("rebelde") + 6, src: "sfx/hit.wav", vol: 0.45 },
      { at: w("dos"), src: "sfx/pop.wav", vol: 0.5 },
      { at: w("paras"), src: "sfx/pop.wav", vol: 0.45 },
      { at: w("quieto"), src: "sfx/aleteo.wav", vol: 0.35 },
      { at: w("tirones"), src: "sfx/pop.wav", vol: 0.4 },
      { at: w("gritos"), src: "sfx/pop.wav", vol: 0.4 },
      { at: w("afloja"), src: "sfx/pop.wav", vol: 0.45 },
      { at: w("premio") + 4, src: "sfx/pop.wav", vol: 0.45 },
      { at: w("funciona"), src: "sfx/slam.wav", vol: 0.45 },
      { at: w("avanza", "floja") + 6, src: "sfx/pop.wav", vol: 0.5 },
      { at: COMENTA + 8, src: "sfx/click.wav", vol: 0.45 },
    ]}
  />
);

