# estilo-desarmado.md — Explicador animado 2D «por dentro» (referencia de la cuenta Correa Floja)

Fuente: `analisis24/referencia.mp4` (163,1 s · 576x1024 · 30 fps · AAC estéreo). Tema original: la vida de un bebé
(del útero a la cuna), canal @DesarmadoYoutube — **no se copia su marca ni sus personajes**, solo el lenguaje visual.
Análisis: 326 fotogramas a 2 fps + cortes (`scene > 0.25`) + envolvente de audio cada 0,25 s.
Medidas convertidas a **1080x1920** (factor 1,875). Lo no medible va marcado **[SUPOSICIÓN]**.

## 1. Estructura y ritmo
| Tramo | s | Función | Contenido |
|---|---|---|---|
| Gancho | 0–2 | escena cotidiana + giro | bebé en la cuna → «retrocede» y vuelve a la panza |
| Metáforas | 2–30 | explicar con objetos cotidianos | «una bolsa de agua», «ya tiene casa», «le conectas una manguera» |
| Zoom dentro del cuerpo | 9–45 | cortes por dentro | la cámara entra por una ventana redonda en la panza hasta llenar la pantalla |
| Lupa | 14, 98, 190 | detalle de un órgano | círculo-lupa con el pulmón / estómago / cabeza |
| Saltos de tiempo | 183–188 | etiqueta ▶▶ | «▶▶ 2 horas», «▶▶ madrugada» |
| Cierre | 252–266 | vuelta al inicio | la cuna del principio; «un techo sin terminar» con obreros en el cráneo |
- Duración original 163 s (formato largo). **Para nuestros videos: 25–35 s** (validación; mantiene la fórmula viral).
- **Casi sin cortes duros**: 9 en 163 s, todos después del s 89. El cambio de escena es **movimiento de cámara**
  (empuje, paneo o zoom que atraviesa un objeto), cada **3–6 s**.
- El texto cambia **cada 1,0–1,6 s** (frases de 2–5 palabras).
- **Fórmula del guion**: situación cotidiana → metáfora física («es como una bolsa / una manguera / un techo») → la
  metáfora se dibuja y actúa en pantalla en el instante en que se dice → consecuencia → vuelta a la escena inicial.

## 2. Subtítulos (texto cinético por frase)
| Rol | Fuente | Tamaño (lienzo 1080) | Color |
|---|---|---|---|
| Frase normal | redonda y negrita, tipo Arial Rounded / Nunito Black **[SUPOSICIÓN]** → usamos **Nunito 900** o Poppins 800 | 60–66 px | relleno `#121212`, contorno blanco 6 px |
| Palabra clave / sustantivo | misma, MAYÚSCULAS | 84–96 px | `#121212` + contorno blanco 7 px («EL CORDÓN», «SU CUNA») |
| Frase negativa / alarma | misma | 60–66 px | relleno `#E8322E`, contorno blanco 6 px («no hay aire», «de madrugada también») |
- Posición: centrada, **línea base y ≈ 300 px** (16 % del alto); una línea, ancho máx. 980 px.
- Bloques de **2–5 palabras**; nunca dos líneas.
- Entrada por palabra: aparece **blanca semitransparente** (opacidad 0,5, escala 1,12) y en **5 frames** pasa a negra
  con contorno blanco, escala 1; ligero rebote vertical 8 px. Las palabras aún no dichas no se muestran.
- Salida del bloque: las palabras se **desvanecen y suben 20 px en 5 frames**, escalonadas 1 frame.
- La palabra clave en mayúsculas entra con **pop** (escala 0,6 → 1,08 → 1 en 8 frames).
- Marca de agua del canal arriba: **no se copia** (ponemos «Correa Floja» pequeño, opacidad 0,35, si hace falta).

## 3. Textos y pictogramas secundarios
- **Etiqueta de salto de tiempo**: icono ▶▶ verde `#7BD62E` 40 px + texto blanco con contorno negro 36 px, en
  x 90, y 420 («▶▶ 2 horas»). Retroceso: ◀◀ amarillo-verde a la izquierda en mitad de pantalla.
- **Letrero verde** colgado abajo a la izquierda (señal de «salida» con pictograma), 190x150 px, `#2E9E4F` con borde
  blanco: decoración fija del escenario interior **[SUPOSICIÓN: chiste visual]** → en nuestra versión, un cartel con
  el paso actual («PASO 1»).
- «Zzz» flotantes y burbujas: partículas blancas 6–14 px que suben en las escenas tranquilas.

## 4. Ilustración (sustituye al b-roll)
- **Todo es ilustración 2D**, sin video real. Contorno marrón oscuro `#3A2A2A` 3–4 px, relleno plano con **un
  degradado suave** y un brillo blanco en las formas redondas.
- **Adultos = maniquíes de madera articulados** sin cara (cabeza ovalada beige `#D9B48A`, pelo marrón `#5A3A22`),
  ropa en bloques de color (lila `#9C8BE0`, azul `#3D8BE8`, verde quirófano `#2E9E7E`). El protagonista (el bebé)
  sí tiene cara expresiva: ojos grandes marrones con dos brillos, mejillas rosas `#F4A3A8`.
- Escenarios en pastel: pared `#DCE9E6`, estanterías con peluches, suelo de madera `#E8C9A0`, alfombra naranja.
  Interior del cuerpo: rosa `#F2B8A8`, rojo vino `#B23A55`, lila de fondo `#A99BE6` con estrellas.
- **Corte por dentro**: ventana redonda con borde grueso en el cuerpo del personaje → la cámara entra hasta que el
  interior llena la pantalla.
- **Lupa**: círculo de 600 px (56 % del ancho) en la mitad baja (centro y ≈ 1260), borde blanco 10 px con un
  arco de brillo verde-amarillo; dentro, el órgano / detalle ampliado.
- **Metáforas literales animadas**: una pinza mecánica conecta «la manguera»; obreros con casco sobre el cráneo
  = «techo sin terminar». Cada metáfora entra **en el cuadro en que se dice**.

## 5. Transiciones
- **Zoom a través** (principal): escala 1 → 2,5–3 en 18–24 frames, con easing in-out, hacia la ventana/objeto;
  la escena nueva aparece ya dentro.
- **Paneo / empuje** dentro del mismo escenario: 12–20 frames.
- **Rebobinado** (s 17): líneas horizontales blancas + icono ◀◀, 10–14 frames.
- Corte duro solo en la segunda mitad (cambio de lugar: casa → hospital → cuna).
- Sin desenfoques fuertes, sin destellos, sin aberración cromática.

## 6. Cámara
- Empuje lento continuo 1,00 → 1,08 por escena; los personajes **respiran** (escala ±1,5 % cada 2 s) y parpadean.
- Encuadres: plano general de la habitación → medio del personaje → primer plano del detalle (3 niveles).
- Sin temblores de cámara; los impactos se marcan con un **pop** del objeto, no de la cámara.

## 7. Color
- Paleta pastel y cálida, saturación media; nada negro puro salvo el texto. Sin viñeta ni grano.
- Acentos: rojo `#E8322E` solo para lo negativo; verde `#7BD62E` / `#2E9E4F` para iconos y «lo correcto».

## 8. Sonido
- Voz continua, sin silencios > 0,25 s hasta el final (sólo 2 silencios en 163 s). Integrado **−13,1 LUFS**,
  LRA 1,7 LU, picos a 0 dBFS (nuestro máster: −14 LUFS, pico ≤ −1 dBFS).
- Música suave de fondo y efectos cartoon (pop, burbujas, «boing») **[SUPOSICIÓN: no separables en el análisis]**.

---

## Adaptación a «Correa Floja» (perros)
- Protagonista: **perro de dibujos** con cara expresiva (ojos grandes, mejillas, orejas caídas naranjas de la marca
  `#FF7A2F`); dueño = **maniquí de madera** con sudadera de color.
- Interior: la cámara entra por la oreja/frente del perro a su **cabeza**, donde hay un tablero de reglas que el perro
  aprende («TIRAR = AVANZAR»), dibujado como pizarra con obreritos.
- Lupas: la nariz oliendo el amoniaco, el reloj de las salidas, la correa tensa.

## Correcciones aprendidas

_(Aquí se añaden las correcciones que el usuario apruebe. Prevalecen sobre todo lo anterior.)_
