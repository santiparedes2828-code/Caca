import type { Caption } from "@remotion/captions";
import React from "react";
import caps from "../data/captions-perro_pis-1.json";
import { K, L, lin, pop, tiempos } from "./base";
import { Explicador } from "./Comun";
import { Jardin, SUELO, Salon } from "./escenarios";
import { Botella, CTAGuia, Charco, Destellos, Diana, Dudas, Galleta, Guia, Icono, Letrero, Lupa, Marca, Mundo, Olor } from "./objetos";
import { Dueno, DuenoProps, Perro, manoDueno } from "./personajes";

// Video 3 · «¿Tu perro sigue haciendo pis en casa?» — explicador 2D (estilo-desarmado.md).
const t = tiempos(caps as Caption[]);
export const PIS_FRAMES = t.fin;

const w = t.w;
const CASI = w("casi");
const ERR1 = w("error", "limpieza");
const MEJOR = w("mejor");
const PREMIO = w("y", "jugar");
const ERR2 = w("error", "termina");
const USA = w("usa");
const ESTOY = w("estoy");
const COMENTA = w("comenta");

const cabezaPerro = (x: number, y: number, s: number, dir: 1 | -1) => [x + dir * s * 246, y - s * 349] as const;

/** Parte delantera del sofá del salón, para que el perro se esconda detrás. */
const SofaFrente: React.FC = () => (
  <g>
    <rect x={1040} y={SUELO - 220} width={700} height={190} rx={50} fill="#B3A5EC" stroke={K.linea} strokeWidth={L} />
    <rect x={1100} y={SUELO - 40} width={30} height={40} fill="#6B4A2E" />
    <rect x={1650} y={SUELO - 40} width={30} height={40} fill="#6B4A2E" />
  </g>
);

const Cuenco: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-46} rx={78} ry={18} fill="#B97A35" stroke={K.linea} strokeWidth={L} />
    <path d="M-90 -50 L-70 0 L70 0 L90 -50 Z" fill="#3D8BE8" stroke={K.linea} strokeWidth={L} strokeLinejoin="round" />
  </g>
);
const Pelota: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={44} fill="#C8E86A" stroke={K.linea} strokeWidth={L} />
    <path d="M-40 -14 C-10 0 10 0 40 -14 M-40 16 C-10 2 10 2 40 16" fill="none" stroke="#fff" strokeWidth={6} />
  </g>
);
const Sol: React.FC<{ x: number; y: number; s: number; f: number }> = ({ x, y, s, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${f * 2})`}>
    {Array.from({ length: 10 }, (_, k) => (
      <rect key={k} x={-8} y={-96} width={16} height={34} rx={8} fill="#FFC23D" transform={`rotate(${k * 36})`} />
    ))}
    <circle r={56} fill="#FFE27A" stroke={K.linea} strokeWidth={L} />
  </g>
);

export const VideoPis: React.FC = () => (
  <Explicador
    slug="perro_pis"
    t={t}
    estilo={{ claves: ["regañarlo", "amoniaco"], rojas: ["regañarlo", "amoniaco", "orina"], verdes: ["despertar", "comer", "jugar", "enzimático"] }}
    ocultarSubsDesde={COMENTA - 2}
    tramos={[
      // 1 · gancho: charco que crece y cara de inocente
      {
        desde: 0,
        dibujar: (f) => (
          <Mundo
            f={f}
            claves={[
              [0, 700, 1580, 1.5],
              [11, 690, 1580, 1.38],
              [12, 600, 1440, 1.75],
              [23, 600, 1440, 1.6],
              [24, 560, 1450, 0.95],
              [CASI, 560, 1400, 0.95],
            ]}
          >
            <Salon f={f} />
            <Charco x={800} y={1720} p={0.75 + 0.4 * lin(f, 0, w("casa"))} />
            <Perro x={440} y={1700} s={0.72} f={f} sentado={1} cola={0.8} ojos="abiertos" orejasAtras={0.2} />
            <Destellos x={800} y={1700} f={f} at={w("pis")} color="#fff" />
          </Mundo>
        ),
      },
      // 2 · dos errores… y el segundo está en el armario de limpieza
      {
        desde: CASI - 2,
        entrada: "corte",
        dibujar: (f) => {
          const armario = lin(f, w("armario"), w("armario") + 10);
          return (
            <Mundo f={f} claves={[[CASI - 2, 560, 1400, 0.95], [w("segundo") - 2, 640, 1360, 0.9], [w("armario") - 6, 2010, 1180, 0.95], [ERR1, 2010, 1160, 1.02]]}>
              <Salon f={f} armario={armario} />
              <Charco x={800} y={1720} p={1.1} />
              <Perro x={440} y={1700} s={0.72} f={f} sentado={1} cola={0.6} ojos="abiertos" />
              {f >= w("limpieza") ? (
                <g transform={`translate(2010 760) scale(${pop(f, w("limpieza"))})`}>
                  <text x={0} y={0} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={150} fill="#fff" stroke={K.linea} strokeWidth={10} paintOrder="stroke">
                    ?
                  </text>
                </g>
              ) : null}
            </Mundo>
          );
        },
      },
      // 3 · error 1: regañarlo → no entiende → se esconde para hacerlo
      {
        desde: ERR1 - 4,
        dibujar: (f) => {
          const reg = w("regañarlo");
          const esc = w("esconderse");
          const huye = lin(f, esc - 4, esc + 16);
          const d: DuenoProps = { x: 60, y: 1590, s: 0.9, f, inclina: f >= reg && f < esc ? 8 : 0, brazo: f >= reg && f < esc ? 95 + 6 * Math.sin(f * 0.9) : 15, codo: 0, brazo2: -10 };
          const xP = 560 + 840 * huye;
          const yP = 1700 - 175 * lin(huye, 0.6, 1);
          const sP = 0.72 - 0.1 * lin(huye, 0.6, 1);
          const [hx, hy] = cabezaPerro(xP, yP, sP, 1);
          return (
            <Mundo f={f} claves={[[ERR1 - 4, 360, 1260, 0.95], [reg, 330, 1240, 1.0], [w("entiende"), 520, 1300, 1.05], [esc, 1150, 1300, 0.85], [MEJOR, 1300, 1330, 0.9]]}>
              <Salon f={f} />
              <Charco x={1800} y={1540} p={lin(f, esc + 14, esc + 26, 0, 0.7)} />
              <Dueno {...d} />
              <Perro x={xP} y={yP} s={sP} f={f} dir={1} paso={huye > 0 && huye < 1 ? f * 0.55 : 0} sentado={huye > 0 ? 0 : 1} ojos="culpable" orejasAtras={f >= reg ? 1 : 0} cola={0} />
              {huye > 0.9 ? <SofaFrente /> : null}
              {f >= reg && f < esc ? (
                <g transform={`translate(${manoDueno(d)[0] + 140} ${manoDueno(d)[1] - 220}) scale(${pop(f, reg)})`}>
                  <rect x={-150} y={-90} width={300} height={170} rx={70} fill={K.rojo} stroke={K.linea} strokeWidth={5} />
                  <path d="M-60 70 L-110 140 L-10 76 Z" fill={K.rojo} stroke={K.linea} strokeWidth={5} strokeLinejoin="round" />
                  <text x={0} y={30} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={92} fill="#fff">
                    ¡NO!
                  </text>
                </g>
              ) : null}
              <Dudas x={hx} y={hy - 200} f={f} p={f >= w("entiende") && f < esc ? 1 : 0} />
            </Mundo>
          );
        },
      },
      // 4 · mejor: sácalo al despertar, después de comer y después de jugar
      {
        desde: MEJOR - 4,
        entrada: "funde",
        dibujar: (f) => {
          const desp = w("despertar");
          const comer = w("comer");
          const jugar = w("jugar");
          const bola = f >= jugar ? 1500 - 260 * Math.abs(Math.sin((f - jugar) * 0.25)) : 0;
          return (
            <Mundo f={f} claves={[[MEJOR - 4, 540, 1250, 0.9], [desp, 520, 1230, 0.95], [PREMIO, 540, 1260, 0.95]]}>
              <Jardin f={f} />
              <Dueno x={160} y={1600} s={0.85} f={f} brazo={f >= jugar ? 60 : 15} codo={20} brazo2={-10} />
              <Perro x={560} y={1700} s={0.72} f={f} paso={f * 0.4} cola={1} ojos="feliz" lengua />
              {f >= desp ? <Sol x={930} y={1060 - 80 * lin(f, desp, desp + 20)} s={0.9 * pop(f, desp)} f={f} /> : null}
              {f >= comer ? <Cuenco x={840} y={1720} s={1.1 * pop(f, comer)} /> : null}
              {f >= jugar ? <Pelota x={880} y={bola - 60} s={pop(f, jugar)} /> : null}
            </Mundo>
          );
        },
      },
      // 5 · prémialo afuera, justo cuando termina
      {
        desde: PREMIO - 4,
        entrada: "funde",
        dibujar: (f) => {
          const pre = w("prémialo");
          const justo = w("justo");
          const d: DuenoProps = { x: 160, y: 1600, s: 0.85, f, brazo: f >= justo ? lin(f, justo, justo + 8, 30, 60) : 30, codo: f >= justo ? 40 : 10, brazo2: -10 };
          const [mx, my] = manoDueno(d);
          return (
            <Mundo f={f} claves={[[PREMIO - 4, 520, 1300, 0.95], [justo, 460, 1360, 1.15], [ERR2, 460, 1360, 1.2]]}>
              <Jardin f={f} />
              <Dueno {...d} />
              <Perro x={540} y={1700} s={0.72} dir={-1} f={f} olfatea={1 - lin(f, justo - 6, justo + 2)} sentado={lin(f, justo - 4, justo + 4)} cola={f >= justo ? 1 : 0.4} ojos={f >= justo ? "feliz" : "abiertos"} />
              {f >= pre ? <Galleta x={mx + 30} y={my + 10} s={0.8 * pop(f, pre)} rot={-15} /> : null}
              <Destellos x={mx + 30} y={my} f={f} at={justo + 6} />
            </Mundo>
          );
        },
      },
      // 6 · error 2: amoniaco → huele a orina → vuelve al mismo sitio
      {
        desde: ERR2 - 4,
        entrada: "funde",
        dibujar: (f) => {
          const limp = w("limpiar");
          const mismo = w("mismo");
          const vuelve = lin(f, w("orina") + 6, mismo, 0, 1);
          const xP = 1500 - 900 * vuelve;
          return (
            <Mundo f={f} claves={[[ERR2 - 4, 560, 1300, 0.95], [limp, 620, 1320, 1.0], [w("olor"), 560, 1320, 0.95], [mismo, 560, 1400, 1.05], [USA, 560, 1400, 1.05]]}>
              <Salon f={f} />
              <Charco x={600} y={1730} p={1 - lin(f, limp, w("amoniaco") + 6, 0, 0.75)} brillo={0} />
              <Botella x={820} y={1330} s={1.15 * pop(f, limp - 2)} etiqueta="AMONIACO" color="#7FC8F8" rot={-28} spray={f >= limp && f < w("olor") ? 1 : 0} f={f} />
              <Olor x={600} y={1680} f={f} p={f >= w("amoniaco") ? 1 : 0} />
              <Perro x={xP} y={1700} s={0.72} dir={-1} f={f} paso={vuelve > 0 && vuelve < 1 ? f * 0.5 : 0} olfatea={vuelve >= 1 ? 1 : 0.3} cola={0.6} ojos="abiertos" />
              <Diana x={600} y={1735} f={f} p={f >= mismo ? 1 : 0} />
            </Mundo>
          );
        },
      },
      // 7 · usa un limpiador enzimático
      {
        desde: USA - 4,
        entrada: "funde",
        dibujar: (f) => {
          const enz = w("enzimático");
          const limpio = lin(f, enz, enz + 18);
          return (
            <Mundo f={f} claves={[[USA - 4, 560, 1400, 1.05], [enz, 620, 1380, 1.05], [ESTOY, 600, 1350, 1.0]]}>
              <Salon f={f} />
              <Charco x={600} y={1730} p={0.28 * (1 - limpio)} brillo={0} />
              <Olor x={600} y={1680} f={f} p={1 - limpio} />
              <Botella x={820} y={1330} s={1.15 * pop(f, USA - 2)} etiqueta="ENZIMÁTICO" color="#8EDB6A" rot={-28} spray={f >= w("limpiador") ? 1 - limpio * 0.6 : 0} f={f} />
              <Perro x={300} y={1700} s={0.72} dir={1} f={f} sentado={1} cola={limpio > 0.5 ? 1 : 0.4} ojos={limpio > 0.5 ? "feliz" : "abiertos"} lengua={limpio > 0.5} />
              <Destellos x={600} y={1700} f={f} at={enz + 8} n={14} r={220} />
              {limpio > 0.6 ? <Icono ok x={600} y={1560} r={70} s={pop(f, enz + 14)} /> : null}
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
            <Guia f={f} desde={ESTOY} nota="Si empezó de repente en un perro adulto, consulta al veterinario." />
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
        {f >= w("dos") && f < w("segundo") - 2 ? (
          <div style={{ position: "absolute", left: 0, right: 0, top: 520, textAlign: "center", transform: `rotate(-4deg) scale(${pop(f, w("dos"))})` }}>
            <span style={{ display: "inline-block", padding: "10px 40px", border: `12px solid ${K.rojo}`, borderRadius: 24, background: "#fff", fontFamily: "Nunito", fontWeight: 900, fontSize: 110, color: K.rojo }}>2 ERRORES</span>
          </div>
        ) : null}
        <Letrero f={f} desde={ERR1} hasta={MEJOR - 4} texto="ERROR 1" color={K.rojo} />
        <Letrero f={f} desde={MEJOR} hasta={ERR2 - 4} texto="MEJOR" />
        <Letrero f={f} desde={ERR2} hasta={USA - 4} texto="ERROR 2" color={K.rojo} />
        <Letrero f={f} desde={USA} hasta={ESTOY - 4} texto="SOLUCIÓN" />
        <Marca f={f} desde={w("regañarlo")} hasta={w("entiende") - 2} texto="REGAÑAR" ok={false} y={1640} x={720} size={62} />
        <Marca f={f} desde={w("despertar")} hasta={PREMIO - 4} texto="AL DESPERTAR" ok y={430} size={54} />
        <Marca f={f} desde={w("comer")} hasta={PREMIO - 4} texto="DESPUÉS DE COMER" ok y={540} size={54} />
        <Marca f={f} desde={w("jugar")} hasta={PREMIO - 4} texto="DESPUÉS DE JUGAR" ok y={650} size={54} />
        <Marca f={f} desde={w("justo")} hasta={ERR2 - 4} texto="EN EL MOMENTO" ok y={430} size={62} />
        <Marca f={f} desde={w("amoniaco")} hasta={w("olor") - 2} texto="AMONIACO" ok={false} y={600} size={62} />
        <Lupa f={f} desde={w("olor")} hasta={w("mismo") - 4} y={760}>
          <rect width={600} height={600} fill="#FBDDD0" />
          <Perro x={-120} y={860} s={1.6} f={f} olfatea={0.6} ojos="abiertos" />
          <Olor x={470} y={560} f={f} p={1} />
          {f >= w("orina") ? (
            <g transform={`translate(300 120) scale(${pop(f, w("orina"))})`}>
              <rect x={-250} y={-55} width={500} height={100} rx={50} fill="#F7D94C" stroke={K.linea} strokeWidth={5} />
              <text x={0} y={22} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={52} fill={K.texto}>
                ¿HUELE A PIS?
              </text>
            </g>
          ) : null}
        </Lupa>
        <Marca f={f} desde={w("enzimático")} hasta={ESTOY - 4} texto="ENZIMÁTICO" ok y={600} size={62} />
      </>
    )}
    sfx={[
      { at: w("pis"), src: "sfx/pop.wav", vol: 0.35 },
      { at: w("dos"), src: "sfx/hit.wav", vol: 0.45 },
      { at: w("armario"), src: "sfx/whoosh.wav", vol: 0.3 },
      { at: w("regañarlo"), src: "sfx/slam.wav", vol: 0.4 },
      { at: w("esconderse"), src: "sfx/whoosh.wav", vol: 0.3 },
      { at: w("despertar"), src: "sfx/pop.wav", vol: 0.4 },
      { at: w("comer"), src: "sfx/pop.wav", vol: 0.4 },
      { at: w("jugar"), src: "sfx/pop.wav", vol: 0.4 },
      { at: w("justo"), src: "sfx/pop.wav", vol: 0.45 },
      { at: w("amoniaco"), src: "sfx/hit.wav", vol: 0.4 },
      { at: w("mismo"), src: "sfx/pop.wav", vol: 0.4 },
      { at: w("enzimático") + 8, src: "sfx/pop.wav", vol: 0.5 },
      { at: COMENTA + 8, src: "sfx/click.wav", vol: 0.45 },
    ]}
  />
);
