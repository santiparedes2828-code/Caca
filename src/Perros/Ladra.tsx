import type { Caption } from "@remotion/captions";
import React from "react";
import caps from "../data/captions-perro_ladra-1.json";
import { lin, pop, tiempos } from "./base";
import { Explicador } from "./Comun";
import { Cabeza, Pizarra, Salon } from "./escenarios";
import { Alarma, CTAGuia, Chaqueta, Destellos, Guau, Guia, Juguete, Letrero, Llaves, Lupa, Marca, Mundo, Salto, Zapato, Zzz } from "./objetos";
import { Dueno, DuenoProps, Perro, manoDueno } from "./personajes";

// Video 2 · «¿Tu perro ladra en cuanto cierras la puerta?» — explicador 2D (estilo-desarmado.md).
const t = tiempos(caps as Caption[]);
export const LADRA_FRAMES = t.fin;

const w = t.w;
const EL = w("el");
const TRES1 = w("tres");
const UNO = w("uno");
const DOS = w("dos");
const TRES2 = w("tres", "aburrido");
const Y2 = w("y", "sales") - 2;
const TOMALOS = w("tómalos");
const ESTOY = w("estoy");
const COMENTA = w("comenta");

const cabezaPerro = (x: number, y: number, s: number, dir: 1 | -1) => [x + dir * s * 246, y - s * 349] as const;

/** Dueño que se desvanece (cuando sale por la puerta). */
const DuenoV: React.FC<DuenoProps & { op?: number; llaves?: boolean }> = ({ op = 1, llaves, ...d }) =>
  op <= 0 ? null : (
    <g opacity={op}>
      <Dueno {...d} />
      {llaves ? <Llaves x={manoDueno(d)[0]} y={manoDueno(d)[1] + 20} s={0.45} /> : null}
    </g>
  );

/** 0 cerrada · 1 abierta, con tramos [desde, hasta) abiertos. */
const abierta = (f: number, abiertos: [number, number][]) => {
  let v = 0;
  for (const [a, b] of abiertos) v = Math.max(v, Math.min(lin(f, a, a + 8), 1 - lin(f, b - 8, b)));
  return v;
};

export const VideoLadra: React.FC = () => (
  <Explicador
    slug="perro_ladra"
    t={t}
    estilo={{ claves: ["aburrido", "llaves", "zapatos", "chaqueta"], rojas: ["despedidas", "fiestas"], verdes: ["cortas", "segundos"] }}
    ocultarSubsDesde={COMENTA - 2}
    tramos={[
      // 1 · gancho: la puerta se cierra y el perro ladra sin parar
      {
        desde: 0,
        dibujar: (f) => {
          const puerta = 1 - lin(f, w("cierras") - 4, w("puerta"));
          const sal = 1 - lin(f, w("cierras") - 8, w("cierras") + 2);
          return (
            <Mundo
              f={f}
              claves={[
                [0, -200, 1380, 1.25],
                [11, -200, 1380, 1.15],
                [12, -380, 1150, 1.15],
                [23, -380, 1150, 1.05],
                [24, -140, 1250, 0.86],
                [EL, -120, 1250, 0.92],
              ]}
            >
              <Salon f={f} puerta={puerta} />
              <DuenoV x={-370} y={1500} s={0.8} dir={-1} f={f} paso={f * 0.3} brazo={10} brazo2={-10} op={sal} />
              <Perro x={150} y={1690} s={0.72} dir={-1} f={f} ladra={1} cola={0.2} ojos="preocupado" orejasAtras={0.3} />
              <Guau x={-160} y={1450} f={f} p={1} dir={-1} />
              <Destellos x={-370} y={1200} f={f} at={w("puerta")} color="#fff" n={12} r={260} />
            </Mundo>
          );
        },
      },
      // 2 · ◀◀ antes: coge las llaves y el perro ya lo sabe
      {
        desde: EL,
        entrada: "rebobina",
        dibujar: (f) => {
          const coge = w("antes");
          const sabe = w("sabe");
          const tiene = f >= coge + 4;
          const d: DuenoProps = { x: -260, y: 1580, s: 0.9, f, brazo: f < coge + 4 ? lin(f, EL + 6, coge, 20, 150) : lin(f, coge + 4, coge + 14, 150, 60), codo: 20, brazo2: -8 };
          const [hx, hy] = cabezaPerro(430, 1690, 0.72, -1);
          return (
            <Mundo f={f} claves={[[EL, -60, 1200, 0.95], [sabe, 120, 1250, 1.02], [TRES1 - 1, 250, 1260, 1.35]]}>
              <Salon f={f} perchero={{ llaves: !tiene, chaqueta: true, zapatos: true }} />
              <DuenoV {...d} llaves={tiene} />
              <Perro x={430} y={1690} s={0.72} dir={-1} f={f} sentado={1} cola={0.1} ojos={f >= w("porque") ? "preocupado" : "abiertos"} orejasAtras={lin(f, sabe, sabe + 8)} />
              {f >= w("porque") ? <Alarma x={hx} y={hy - 250} f={f} on={f >= sabe ? 1 : 0} s={0.75 * pop(f, w("porque"))} /> : null}
            </Mundo>
          );
        },
      },
      // 3 · tres cambios (dentro de la cabeza)
      {
        desde: TRES1 - 1,
        dibujar: (f) => (
          <Mundo f={f} claves={[[TRES1, 540, 1080, 0.92], [UNO, 540, 1060, 1.0]]}>
            <Cabeza f={f}>
              <Pizarra titulo="PARA QUE NO LADRE">
                <g transform={`translate(540 1110) scale(${pop(f, TRES1)})`}>
                  <text x={0} y={0} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={112} fill="#FFC23D">
                    3 CAMBIOS
                  </text>
                </g>
                {f >= w("cambios") ? (
                  <g opacity={lin(f, w("cambios"), w("cambios") + 6)}>
                    {[0, 1, 2].map((k) => (
                      <text key={k} x={250 + k * 220} y={1250} fontFamily="Nunito" fontWeight={900} fontSize={50} fill="#FFF6D8">
                        {k + 1} _____
                      </text>
                    ))}
                  </g>
                ) : null}
              </Pizarra>
              <Perro x={300} y={1700} s={0.55} f={f} sentado={1} ojos="preocupado" cola={0.2} />
            </Cabeza>
          </Mundo>
        ),
      },
      // 4 · cambio 1: salidas cortas que se alargan
      {
        desde: UNO - 4,
        entrada: "funde",
        dibujar: (f) => {
          const ab: [number, number][] = [[0, w("salidas") + 6], [w("segundos") + 2, w("alárgalas")], [w("poco", "alárgalas") + 4, DOS + 30]];
          const puerta = abierta(f, ab);
          return (
            <Mundo f={f} claves={[[UNO - 4, -160, 1220, 0.9], [w("segundos"), -140, 1240, 0.95], [DOS, -100, 1230, 0.95]]}>
              <Salon f={f} puerta={puerta} />
              <DuenoV x={-370} y={1500} s={0.8} dir={1} f={f} brazo={puerta > 0.6 ? 60 + 40 * Math.sin(f * 0.4) : 10} codo={30} brazo2={-10} op={lin(puerta, 0.4, 0.9)} />
              <Perro x={220} y={1690} s={0.72} dir={-1} f={f} sentado={1} cola={0.6} ojos="abiertos" />
            </Mundo>
          );
        },
      },
      // 5 · cambio 2: nada de despedidas ni fiestas → aburrido
      {
        desde: DOS - 4,
        entrada: "funde",
        dibujar: (f) => {
          const irte = w("irte");
          const abur = w("aburrido");
          const loco = f >= irte && f < abur ? 1 : 0;
          const gris = lin(f, abur - 2, abur + 8);
          const salto = loco ? Math.abs(Math.sin(f * 0.35)) * 70 : 0;
          return (
            <div style={{ position: "absolute", inset: 0, filter: `grayscale(${gris}) brightness(${1 - 0.06 * gris})` }}>
              <Mundo f={f} claves={[[DOS - 4, 0, 1220, 0.92], [w("despedidas"), -60, 1180, 1.0], [w("fiestas"), 80, 1220, 1.0], [abur, 20, 1260, 0.95], [TRES2, 0, 1260, 0.92]]}>
                <Salon f={f} />
                <DuenoV x={-260} y={1580} s={0.9} f={f} brazo={loco ? 130 + 25 * Math.sin(f * 0.6) : 15} codo={loco ? 30 : 10} brazo2={loco ? 110 + 25 * Math.sin(f * 0.6 + 1) : -10} codo2={loco ? 30 : 10} />
                <Perro x={300} y={1690 - salto} s={0.72} dir={-1} f={f} ladra={loco ? 0.7 : 0} cola={loco ? 1 : 0.3} ojos={loco ? "feliz" : "abiertos"} tumbado={gris} lengua={!loco} />
                {loco && f >= w("despedidas") - 2 ? (
                  <g transform={`translate(80 905) scale(${pop(f, w("despedidas") - 2)})`}>
                    <rect x={-210} y={-90} width={420} height={170} rx={70} fill="#fff" stroke="#3A2A2A" strokeWidth={5} />
                    <path d="M-40 70 L0 150 L40 70 Z" fill="#fff" stroke="#3A2A2A" strokeWidth={5} strokeLinejoin="round" />
                    <text x={0} y={30} textAnchor="middle" fontFamily="Nunito" fontWeight={900} fontSize={74} fill="#E8322E">
                      {f >= w("fiestas") ? "¡HOLAAA!" : "¡ADIÓS!"}
                    </text>
                  </g>
                ) : null}
              </Mundo>
            </div>
          );
        },
      },
      // 6 · cambio 3: juguete con comida solo cuando sales
      {
        desde: TRES2 - 4,
        entrada: "funde",
        dibujar: (f) => {
          const jug = w("juguete");
          const sales = w("sales");
          const puerta = 1 - lin(f, sales, sales + 10);
          return (
            <Mundo f={f} claves={[[TRES2 - 4, 120, 1250, 0.9], [jug, 560, 1420, 1.12], [sales - 4, 560, 1420, 1.12], [sales + 6, 150, 1260, 0.9], [Y2, 150, 1260, 0.92]]}>
              <Salon f={f} puerta={puerta} />
              <DuenoV x={-370} y={1500} s={0.8} dir={-1} f={f} paso={f >= sales - 8 ? f * 0.3 : 0} brazo={10} brazo2={-10} op={1 - lin(f, sales - 2, sales + 6)} />
              <Perro x={380} y={1700} s={0.72} f={f} sentado={f < sales ? 1 : 0} olfatea={lin(f, sales, sales + 8)} cola={1} ojos="feliz" />
              {f >= jug ? <Juguete x={710} y={1700} s={1.15 * pop(f, jug)} rot={8} /> : null}
              <Destellos x={710} y={1600} f={f} at={jug} />
            </Mundo>
          );
        },
      },
      // 7 · ¿cómo sabe que te vas? llaves, zapatos, chaqueta → alarma
      {
        desde: Y2,
        dibujar: (f) => {
          const vas = w("vas", "cómo");
          const items: [number, React.ReactNode][] = [
            [w("llaves"), <Llaves x={300} y={1150} s={1.5} />],
            [w("zapatos"), <Zapato x={540} y={1170} s={1.25} />],
            [w("chaqueta"), <Chaqueta x={780} y={1150} s={1.25} />],
          ];
          return (
            <Mundo f={f} claves={[[Y2, 540, 1000, 0.95], [TOMALOS, 540, 990, 1.02]]}>
              <Cabeza f={f} alarma={f >= vas ? 0.4 + 0.3 * Math.sin(f * 0.9) : 0}>
                <Alarma x={540} y={640} f={f} on={f >= vas ? 1 : 0} s={1.1} />
                <Pizarra titulo="ASÍ SABE QUE TE VAS">
                  {items.map(([at, el], k) =>
                    f >= at ? (
                      <g key={k} transform={`translate(${300 + k * 240} 1150) scale(${pop(f, at)}) translate(${-(300 + k * 240)} -1150)`}>
                        {el}
                      </g>
                    ) : null,
                  )}
                </Pizarra>
              </Cabeza>
            </Mundo>
          );
        },
      },
      // 8 · tómalos sin salir, varias veces al día → deja de anunciar nada
      {
        desde: TOMALOS - 4,
        entrada: "funde",
        dibujar: (f) => {
          const varias = w("varias");
          const dejen = w("dejen");
          const nada = w("nada", "anunciar");
          const ciclo = f >= varias && f < dejen ? (Math.sin((f - varias) * 0.35) > 0 ? 1 : 0) : 0;
          const tiene = f >= TOMALOS + 6;
          const camina = f >= w("salir") && f < varias + 10;
          const xD = -260 + 520 * lin(f, w("salir"), varias + 10);
          const d: DuenoProps = { x: xD, y: 1580, s: 0.9, f, paso: camina ? f * 0.3 : 0, brazo: tiene ? 60 : lin(f, TOMALOS - 4, TOMALOS + 4, 20, 150), codo: 20, brazo2: -10 };
          const [hx, hy] = cabezaPerro(620, 1700, 0.72, -1);
          const alarma = 1 - lin(f, varias + 10, dejen + 8);
          const duerme = lin(f, nada - 4, nada + 6);
          return (
            <Mundo f={f} claves={[[TOMALOS - 4, -80, 1220, 0.95], [varias, 220, 1250, 0.9], [nada, 420, 1420, 1.1], [ESTOY, 420, 1430, 1.15]]}>
              <Salon f={f} perchero={{ llaves: !tiene, chaqueta: true, zapatos: true }} noche={ciclo} />
              <DuenoV {...d} llaves={tiene} />
              <Perro x={620} y={1700} s={0.72} dir={-1} f={f} sentado={1 - duerme} tumbado={duerme} cola={0.3} ojos={duerme > 0.5 ? "cerrados" : alarma > 0.5 ? "preocupado" : "abiertos"} orejasAtras={alarma > 0.5 ? 0.6 : 0} />
              {alarma > 0 || f < dejen + 14 ? <Alarma x={hx} y={hy - 250} f={f} on={alarma > 0.15 ? alarma : 0} s={0.75 * (1 - lin(f, dejen + 6, dejen + 14))} /> : null}
              {duerme > 0.5 ? <Zzz x={hx + 60} y={hy - 60} f={f} /> : null}
            </Mundo>
          );
        },
      },
      // 9 · la guía en preparación
      {
        desde: ESTOY - 4,
        dibujar: (f) => (
          <>
            <Mundo f={f} claves={[[ESTOY - 4, 560, 1150, 1.0], [COMENTA, 560, 1180, 1.06]]}>
              <Salon f={f} />
              <Perro x={860} y={1700} s={0.62} dir={-1} f={f} sentado={1} ojos="feliz" cola={1} lengua />
            </Mundo>
            <div style={{ position: "absolute", inset: 0, background: "rgba(255,246,230,0.35)" }} />
            <Guia f={f} desde={ESTOY} nota="Si rompe cosas o se hace daño, consulta a un veterinario o educador canino." />
          </>
        ),
      },
      // 10 · CTA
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
        <Salto f={f} desde={EL + 2} hasta={TRES1 - 4} texto="antes" atras />
        <Letrero f={f} desde={UNO} hasta={DOS - 4} texto="CAMBIO 1" />
        <Letrero f={f} desde={DOS} hasta={TRES2 - 4} texto="CAMBIO 2" />
        <Letrero f={f} desde={TRES2} hasta={Y2 - 2} texto="CAMBIO 3" />
        <Marca f={f} desde={w("salidas")} hasta={w("segundos") - 2} texto="SALIDAS CORTAS" ok y={600} size={62} />
        <Salto f={f} desde={w("segundos")} hasta={w("alárgalas") - 1} texto="5 segundos" />
        <Salto f={f} desde={w("alárgalas")} hasta={w("poco", "alárgalas") + 3} texto="30 segundos" />
        <Salto f={f} desde={w("poco", "alárgalas") + 4} hasta={DOS - 4} texto="5 minutos" />
        <Marca f={f} desde={w("despedidas")} hasta={w("aburrido") - 2} texto="DESPEDIDAS" ok={false} y={450} x={300} size={54} rot={-3} />
        <Marca f={f} desde={w("fiestas")} hasta={w("aburrido") - 2} texto="FIESTAS" ok={false} y={450} x={790} size={54} rot={3} />
        <Lupa f={f} desde={w("comida")} hasta={w("sales") - 3} y={760}>
          <rect width={600} height={600} fill="#F2A65A" />
          <Juguete x={300} y={400} s={2.2} rot={8} />
        </Lupa>
        <Marca f={f} desde={w("salir")} hasta={w("varias") - 2} texto="SIN SALIR" ok y={600} size={62} />
        <Salto f={f} desde={w("varias")} hasta={w("dejen") - 2} texto="una y otra vez" />
      </>
    )}
    sfx={[
      { at: w("puerta"), src: "sfx/slam.wav", vol: 0.55 },
      { at: w("sabe"), src: "sfx/hit.wav", vol: 0.4 },
      { at: TRES1, src: "sfx/pop.wav", vol: 0.5 },
      { at: w("salidas"), src: "sfx/pop.wav", vol: 0.4 },
      { at: w("despedidas"), src: "sfx/pop.wav", vol: 0.4 },
      { at: w("fiestas"), src: "sfx/pop.wav", vol: 0.4 },
      { at: w("aburrido"), src: "sfx/boom.wav", vol: 0.3 },
      { at: w("juguete"), src: "sfx/pop.wav", vol: 0.45 },
      { at: w("llaves"), src: "sfx/pop.wav", vol: 0.45 },
      { at: w("zapatos"), src: "sfx/pop.wav", vol: 0.45 },
      { at: w("chaqueta"), src: "sfx/pop.wav", vol: 0.45 },
      { at: w("salir"), src: "sfx/pop.wav", vol: 0.4 },
      { at: COMENTA + 8, src: "sfx/click.wav", vol: 0.45 },
    ]}
  />
);
