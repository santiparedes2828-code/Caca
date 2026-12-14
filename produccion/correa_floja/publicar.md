# Correa Floja · listo para subir a TikTok

Archivos (en `out/`):

| Qué | Archivo |
|---|---|
| Foto de perfil (1080×1080) | `out/correa_floja/foto_perfil.png` |
| Video 1 · correa | `out/perro_correa/perro_correa.mp4` + portada `out/correa_floja/portada_correa.png` |
| Video 2 · ladra al salir | `out/perro_ladra/perro_ladra.mp4` + portada `out/correa_floja/portada_ladra.png` |
| Video 3 · pis en casa | `out/perro_pis/perro_pis.mp4` + portada `out/correa_floja/portada_pis.png` |

Los tres: 1080×1920, 30 fps, −14 LUFS, pico ≤ −3 dBTP, 27–30 s. Pasaron el control de calidad (movimiento, sonoridad, sin cuadros congelados).

## Perfil

- **Nombre:** Correa Floja
- **Usuario (elige el primero que esté libre; no lo he comprobado):** `@correafloja` · `@correa.floja` · `@correaflojaok` · `@educaconcorreafloja`
- **Biografía (74 caracteres, cabe en el límite de 80):**

  ```
  Educa a tu perro sin gritos 🐶 Correa, ladridos y pis en casa. Comenta GUÍA
  ```
- **Foto:** `foto_perfil.png` (TikTok la recorta en círculo; el logo ya está centrado).

## Descripciones (copiar y pegar)

**Video 1 · correa (publicar el día 1)**

```
Si tu perro tira de la correa no es rebeldía: aprendió que tirar funciona. 2 pasos para cambiarlo en cada paseo 🐶
Comenta GUÍA y te aviso cuando la guía completa esté lista.
#perros #educacioncanina #adiestramientocanino #paseoconperro #consejosperros
```

**Video 2 · ladra cuando sales (día 2)**

```
¿Ladra en cuanto cierras la puerta? El problema empieza antes: ya sabe que te vas. 3 cambios para practicar en casa 🐶
Si rompe cosas o se hace daño, consulta a un veterinario o educador canino.
Comenta GUÍA y te aviso cuando la guía esté lista.
#perros #educacioncanina #perrosolo #adiestramientocanino #consejosperros
```

**Video 3 · pis en casa (día 3)**

```
¿Sigue haciendo pis en casa? Casi siempre es por 2 errores, y el segundo está en tu armario de limpieza 🐶
Si empezó de repente en un perro adulto, consulta al veterinario.
Comenta GUÍA y te aviso cuando la guía esté lista.
#perros #educacioncanina #cachorros #adiestramientocanino #consejosperros
```

Los hashtags describen el tema; no los elegí por ser tendencia (no tengo datos de eso).

## Cómo publicar

1. **Un video al día**, en este orden: correa → ladra → pis.
2. **Portada:** si tu app te deja subir una imagen como portada, usa la PNG del video. Si no, elige el primer cuadro (ya tiene la pregunta escrita).
3. **Sonido:** el video ya trae voz y música propia. No añadas otra música encima, porque taparía la voz.
4. **Comentarios:** responde a cada «GUÍA» en la primera hora, por ejemplo: «¡Apuntado! Te aviso por aquí cuando esté 🐶». Apunta cada nombre en una hoja: es tu lista de espera.

## Qué mide la validación

- **Señal para escribir el ebook:** 10 o más comentarios «GUÍA» sumando los tres videos en 7 días. Este umbral es una propuesta mía, no un dato del mercado.
- **Si no llega:** mira qué video tuvo más comentarios y visitas al perfil. Repite ese tema con otro gancho antes de abandonar el nicho. Si ninguno se mueve, prueba el nicho de reserva (finanzas/deudas o búsqueda de empleo).
- **No prometas fecha ni precio** hasta tener la guía escrita.

## Cómo rehacerlos

- Composiciones en Remotion: `PerroCorrea`, `PerroLadra`, `PerroPis`, `PortadaPerro` (portada con `--frame`) y `LogoPerfil` (en `src/Perros/`).
- Render: `npx remotion render PerroCorrea out/perro_correa/perro_correa_raw.mp4 --concurrency=4 --crf=18`, después `bash produccion/fabrica/master.sh <raw> <final>` y `python3 -I produccion/fabrica/qa.py <final>`.
- Portadas:
  - `npx remotion still PortadaPerro out/correa_floja/portada_correa.png --frame=35 --props='{"v":"correa"}'`
  - ladra: `--frame=30`
  - pis: `--frame=50`
- Música: `python3 -I produccion/fabrica/musica.py perro_correa 1`. Las secciones están en `produccion/perro_*/config.json`.
- Estilo: `estilo-desarmado.md`.
