---
name: satira-economica
description: Estilo "sátira económica animada" en español - documentales de dinero/deuda/economía de 10-25 min con personajes planos de cabeza redonda, una personificación nacional (Tío Sam) como protagonista, mundos-metáfora (subastas, huchas, ladrillos de deuda, palancas, puertas), tarjetas negras manuscritas, contadores LED rojos, mini-sketches de diálogo con varias voces y flashbacks en sepia. Usar para guionizar, diseñar, construir o revisar cualquier vídeo en este estilo.
---
# Sátira económica animada (ES)

Calibrado con ingeniería inversa de 146 frames reales + transcripción completa de la referencia (ver
`analisis-referencia.md` en esta carpeta). Si algo aquí choca con `MASTER-PROMPT-SATIRA-ES.md`, manda el master prompt.

## 0 La fórmula en una línea
**Una cifra imposible → una historia fechada → una metáfora física que el espectador "ve" → un sketch de 3-6 líneas con
remate → una pregunta que empuja al siguiente capítulo.** Repetir 7-8 veces y cerrar con un marco de "N salidas" que se
cierran una a una hasta la revelación.

## 1 Identidad visual (bloqueada)
1. **2D vectorial plano con luz pintada**: rellenos planos, contorno oscuro fino, sombras suaves en degradado, luz
   ambiental fuerte (foco cenital, charcos de luz cálida, viñeta). Nada de 3D, nada de fotos reales en la historia.
2. **Un escenario-metáfora por idea**: cada concepto abstracto se convierte en un lugar u objeto físico rotulado
   (la deuda = ladrillos/cajas rojas "$40T"; la cuenta del Tesoro = hucha bajo campana de cristal; los prestamistas =
   butacas VIP de una subasta; las políticas = palancas de una sala de máquinas; las salidas = puertas "EXIT").
3. **Todo está rotulado**: el espectador entiende el cuadro sin audio. Máximo 3 rótulos legibles por cuadro.
4. **Comedia seca**: gags visuales pequeños (bigote postizo, tiritas en la hucha, satélite con "rendimientos en órbita")
   y sketches con remate. Tono: sarcástico con el poder, nunca con el espectador.
5. **Narrador + reparto**: una voz narradora fija y 2-5 voces de personaje para los sketches.

### Tokens de color
| Token | HEX | Uso |
|---|---|---|
| negro-calido | `#0f0b0e` | tarjetas negras, sombras profundas |
| noche | `#181d2b` | escenas nocturnas / sala de subastas / bóvedas |
| pizarra | `#2f3a42` | paredes técnicas, salas de máquinas |
| acero | `#435370` | metales, uniformes |
| papel | `#efeee6` | escenas claras, documentos, oficinas |
| crema | `#e2d9bc` | papel viejo, sepia claro |
| pergamino | `#c8b697` | mapas, sepia medio |
| madera | `#654735` / `#461d17` | mostradores, estrados, parlamento |
| oliva-gris | `#797660` / `#979386` | fondos neutros |
| azul-palido | `#a3bec5` | cielos de día |
| ambar | `#ce9b5c` | luz de lámpara |
| rojo-deuda | `#b43233` (LED `#ff3b30`) | deuda, peligro, contadores |
| verde-dinero | `#3aa65b` (LED `#5dff7a`) | dinero, EXIT, imprenta |
| amarillo-etiqueta | `#f2c94c` | cintas, placas al pie, subrayados |
| azul-sam | `#1f2f6b` | levita del Tío Sam |
Reglas: base apagada y cálida + **un acento saturado por escena**. Reparto aproximado del vídeo: 25 % escenas oscuras,
30 % claras, 45 % medias; alterna claro/oscuro cada 2-3 escenas para dar ritmo. Saturación media global ≈ 0,4.

### Personajes ("rig plano")
- Proporción: cabeza ≈ 40 % de la altura total; cabeza redonda u ovalada; cuerpo trapecio redondeado; brazos tubo
  finos; manos manopla (blancas con guante para el Tío Sam); piernas palito con zapatos pequeños oscuros.
- Cara: ojos = círculos blancos pequeños (≈ 9 % del ancho de cabeza) con pupila negra puntual; cejas de un trazo
  (expresión principal); nariz mínima; orejas semicírculo; boca pequeña: línea / "D" abierta al hablar / óvalo de
  sorpresa. Gafas redondas finas para expertos y funcionarios.
- Contorno `#1b1512`, ~0,6 % del diámetro de cabeza (≈ 3 px en un PM a 1080p). Relleno plano + sombra suave bajo
  barbilla y en el lado opuesto a la luz.
- Pieles variadas (5-6 tonos); ropa en colores apagados con un toque saturado (corbata roja, chaleco amarillo).
- Animación tipo marioneta recortable: lip-flap con 3 bocas sincronizado a la voz del personaje, parpadeo cada 3-5 s,
  respiración 1-2 %, gesto con la mano en la palabra clave, giros de cabeza a quien habla. Andar = ciclo simple de 8
  frames. Reacciones: salto de 6-10 px + cambio de cejas en el frame de la palabra.
- **Tío Sam** (protagonista recurrente): chistera alta (≈ 0,9 × alto de cabeza) blanca con rayas rojas verticales y
  banda azul con estrellas blancas; pelo blanco en mechones laterales; perilla blanca puntiaguda; cejas blancas
  pobladas; levita azul-sam, pajarita roja, camisa blanca, pantalón de rayas rojas y blancas, guantes blancos.
  Personalidad: tacaño, orgulloso, desesperado, cómico. Para temas de otros países crea una personificación nacional
  **original** con la misma función (mismo nivel de iconicidad: sombrero/prenda nacional + colores de la bandera).
- **Personas reales**: caricatura reconocible por pelo, gafas, traje y color; nunca grotesca. Sólo dicen frases reales
  citadas con fuente o frases claramente cómicas dentro de un sketch etiquetado como sátira. Nunca se les muestra
  cometiendo delitos no probados.
- Arquetipos de reparto: el ahorrador común (camisa azul claro), el experto con gafas y traje, el banquero, la
  jubilada, el reportero, el trader, los "vigilantes" (gafas de sol + sombrero).

### Escenarios
- Composición frontal tipo escenario de teatro, línea de suelo a 70-80 % de altura, protagonista en tercio izquierdo o
  centro. Fondo con 2-3 planos (pared, muebles, primer plano opcional).
- Luz: foco cenital con cono suave, lámparas cálidas, LEDs que emiten glow; viñeta 15-25 % en escenas oscuras.
- Textura de papel muy sutil (ruido 2-3 %) en escenas claras y sepia.
- Biblioteca de lugares que funcionan: sala de subastas nocturna con butacas rojas · bóveda con puerta circular ·
  mostrador de banco con ventanillas · sala de máquinas con manómetros y palancas · sala de control con monitores ·
  cocina de clase media (sketch del "¿y a mí qué?") · parlamento/cámara · pista con avión y reporteros · ring de boxeo ·
  casino/mesa de póker · calle con autobús y carteles · museo · estación de tren · aula · gala con lámparas de araña ·
  supermercado/caja registradora · espacio exterior (metáfora literal).

### Banco de metáforas físicas (reutilizable)
deuda = ladrillos/cajas rojas apiladas con rótulo de cifra · cuenta corriente = hucha bajo campana con batería ·
plazo de vencimiento = cinta transportadora de calendario · tipos de interés = termómetro / cohete / globo · precio
del bono = balancín · inflación = bomba de aire, surtidor, etiqueta de precio colgante · compradores = butacas VIP con
placa al pie · políticas = palancas rotuladas · independencia del banco central = dial con candado · emisión de dinero =
imprenta verde · salidas = puertas "EXIT" numeradas · ciclo vicioso = espiral de alambre con etiquetas · riesgo = bomba
· activos congelados = bloque de hielo en museo · ranking/nota = estrellas "AAA" quitadas en un aula.

## 2 Sistema de texto en pantalla
| Elemento | Especificación (1920x1080) |
|---|---|
| **Tarjeta negra** | Fondo `#000`, Kalam 700 blanco `#f4f4f0`, 60-72 px, cursiva ligera. Títulos de capítulo centrados; frases clave alineadas a la izquierda desde x≈150 y y≈50 %. Se escribe **letra a letra sincronizada con la voz** (≈ 14-18 caracteres/s) mientras la narración sigue. Duración 2-4 s. Frecuencia: todos los capítulos + 1 frase clave cada 1,5-2 min (≈ 10 % del tiempo). |
| Placa-rótulo | Caja azul marino `#1c2433` (o crema `#efeee6`) con borde claro 2 px, texto MAYÚSCULAS manuscrito cursiva (Kalam 700) 26-40 px. Sobre edificios, puertas, máquinas ("SUBASTA DEL TESORO"). |
| Placa al pie | Cinta amarilla `#f2c94c` con texto oscuro 22-28 px bajo butacas/objetos. |
| Contador LED | Panel negro con dígitos de 7 segmentos (fuente DSEG7) rojo `#ff3b30` con glow 8-12 px; verde para dinero/caja. Cuenta desde 0 o salta dígito a dígito en 0,6-0,9 s con tic. |
| Etiqueta de fecha | Papel crema inclinado 3-6°, borde fino, MAYÚSCULAS manuscritas: "JUE 1 JUN 2023". Aparece con pop en la primera mención de la fecha. |
| Sello | Rectángulo rojo con borde, inclinado -8°, "-75%", "PAGADO" — entra a 120 % y cae a 100 % en 0,2 s con golpe. |
| Gráfico manuscrito | Sobre papel claro: ejes a mano, línea gruesa oscura que se dibuja en 1-1,5 s, valores en los extremos, sello rojo con la conclusión. Un solo dato por gráfico. |
| Documento | Hoja blanca a pantalla casi completa con cabecera, línea clave en negrita y sello de fecha; cursor/subrayado amarillo en la cifra. |
| Mapa | Atlas plano color pergamino con marco marrón; sin 3D; un pin o flecha a la vez. |
Máximo 2 familias tipográficas por cuadro (Kalam + DSEG7). Todo el texto en español; cifras en formato español
("40 billones de dólares" = 40 trillion EE. UU.; ojo: *trillion* = billón, *billion* = mil millones).

## 3 Montaje y cámara
- Plano medio **3-6 s**; nunca más de 10 s sin cambio de plano, de encuadre o de elemento nuevo.
- Una "imagen nueva" en cada cifra, nombre o fecha hablada (≈ 7 cifras/min).
- Cortes secos como transición por defecto; tarjeta negra para cambiar de capítulo o para remarcar; pantalla partida
  vertical (2 o 3 paneles) para comparar (antes/ahora, ellos/tú); funde a sepia para flashbacks históricos.
- Cámara *(inferido de la referencia)*: casi fija, con empuje lento 2-4 % por plano; zoom rápido de 0,3 s al
  contador/rótulo cuando se dice la cifra; plano-contraplano por encima del hombro en sketches; plano general →
  medio → primer plano en reacciones. Sin temblores salvo impactos (sello, puñetazo, explosión).
- Gags visuales en el remate de cada sketch (entra un objeto, cambia una expresión, cae algo).
- Flashback: grado sepia (desaturar 85 %, tinte `#e2d9bc`, viñeta, grano 3 %); pantalla partida sepia | color para
  "entonces vs. ahora".

## 4 Sketches de diálogo (la firma del formato)
- 3-6 líneas, 2-3 personajes, cada línea ≤ 14 palabras. Estructura: pregunta ingenua → respuesta técnica en una frase
  → reacción → **remate** (ironía, cifra cruda o frase corta del poder). Ejemplos de molde (escribe los tuyos):
  - "—¿Cuánto queda en la cuenta? —22.900 millones. —Suena bien. —Gastamos 15.000 al día. —O sea, 48 horas."
  - "—¿Eso es el Tío Sam con bigote postizo? —En absoluto. Es una operación rutinaria de liquidez."
- Escenificación: plano a dos → singles alternados en cada línea → plano a dos en el remate. Sin bocadillos ni
  subtítulos (sólo voz + lip-flap); el narrador retoma justo después del remate.
- Una cita real de una figura pública por vídeo como máximo en el gancho, literal, con fuente en la descripción.
- Frecuencia: 1 sketch cada 1-2 min (≈ 3,5 líneas de diálogo por minuto en promedio).

## 5 Audio
- Narrador: voz masculina o femenina adulta, cálida, clara, ritmo de noticiero ágil (≈ 150-160 palabras/min en
  español), sarcasmo contenido, pausas cortas antes de la cifra clave.
- Reparto: voces diferenciadas por personaje (Tío Sam: mayor, nasal, teatral; experto: seco; ahorrador: joven).
  TTS offline Kokoro si trae voces `es` (em_alex, ef_dora, em_santa); si no, ElevenLabs multilingüe con una voz por
  personaje, o grabación del usuario.
- Música *(inferido)*: cama instrumental suave de documental (pizzicato / piano / cuerdas ligeras, 85-110 BPM) que
  cambia por capítulo, -26 a -30 dB bajo la voz, se corta en las tarjetas negras más dramáticas. El pack no genera
  música: el usuario la añade o se deja sólo SFX.
- SFX: pop en cada rótulo, tic en contadores LED, golpe seco en sellos, whoosh corto en paneles, campana/caja
  registradora en dinero, ronquido/snort en gags, sirena suave en alarmas, máquina de escribir muy sutil en tarjetas
  negras. Mezcla final -16 LUFS, pico < -1,5 dBTP.

## 6 Guion (español)
- 142-160 palabras/min; frase media ≤ 12 palabras; un dato por frase; números exactos con fecha y fuente.
- Gancho 0:00-1:30: cifra imposible → comparación absurda ("más que todo el ejército") → hecho reciente con fecha →
  cita real o reacción en sketch → **pregunta central** ("¿Puede X sobrevivir a…?") → promesa ("ya lo logró una vez en
  1946… y las 4 salidas de hoy tienen una trampa que cae en tu cartera") → "Para ver lo cerca que estuvo de romperse,
  rebobina a…".
- Capítulos de 2-4 min con título-gancho de 2-5 palabras (irónico, concreto): "48 horas para el cero", "La bomba más
  segura del mundo", "La sala de subastas vacía", "Ahora la banca soy yo".
- Cada capítulo: fecha exacta → incidente → explicación con números de juguete ("prestas 1.000 a 30 años al 3 %…") →
  sketch → consecuencia para "ti" → pregunta-puente ("Espera: si…, ¿por qué…?").
- Mitad del vídeo: el "¿y a mí qué?" con una familia concreta (hipoteca de 400.000 → +1.300 al mes).
- Último tercio: **giro** ("lo que casi ningún vídeo apocalíptico te cuenta…") + marco de N salidas que se cierran con
  fórmulas repetidas ("La puerta uno se cierra de golpe." "La puerta dos está soldada.") + revelación + trampa final +
  **frase lapidaria** de cierre + sketch final que enlaza con la llamada a la acción.
- Muletillas del formato (usar con moderación): "Espera…", "Rebobina a…", "Sobre el papel…", "Y aquí está la trampa",
  "Bienvenido a los 40 billones."

## 7 Construcción en este motor (Remotion)
Crear `00-setup/engine/src/styles/satira/` (no tocar `stickstory/`) con:
| Componente | Props clave |
|---|---|
| `FlatChar` | `x y h look pose expr talk(visemes) blink lookAt prop` · look = {skin, hair, hairColor, glasses, outfit, colors, hat} |
| `TioSam` | wrapper de FlatChar con el look bloqueado + `mustacheFake` (gag) |
| `BlackCard` | `text t cps align("center"|"left") size` — escritura letra a letra sincronizada (`cps` desde words.json) |
| `Plaque` | `x y text variant("navy"|"cream"|"tape") size tilt` |
| `LedCounter` | `x y from to t dur prefix suffix color("red"|"green") digits` |
| `DateTag` | `x y text t tilt` |
| `Stamp` | `x y text t color tilt` (impacto + shake 4 px 0,15 s) |
| `PaperChart` | `points labels t drawDur stamp` |
| `Gauge` / `Lever` / `Dial` | `value t` animables, con rótulo |
| `BrickPile` | `n cols label color t` (los ladrillos caen/aparecen escalonados) |
| `Split` | `panels[] dividerColor` (2-3 paneles verticales) |
| `Sepia` | envoltorio de grado sepia + grano + viñeta |
| `EndScreen` | "SUSCRÍBETE" + círculo, "MIRA ESTE" + marco, personajes de pie, 20 s |
Escenarios = componentes SVG renderizados una vez a PNG (`render_plates.sh`), personajes y gráficos vivos encima.
Sincronía: todo empieza en el frame de su palabra (`story-voice`). SFX con `cues.json` + `finalize_mix.sh`
(`story-pipeline` §8). Render largo con `render_long.sh`.

### Prompt opcional de fondos con IA (si el usuario quiere acelerar escenarios)
```
Flat 2D vector cartoon background, [LUGAR], frontal stage-like composition, muted warm palette (#181d2b night blue,
#654735 wood, #efeee6 paper) with one saturated accent [COLOR], soft painted lighting, overhead spotlight cone,
subtle vignette, thin dark outlines, clean shapes, readable empty space in the center for characters, no people,
no text, 16:9
```

## 8 Miniatura (distinta del vídeo)
Un objeto-metáfora 3D brillante y dramático (hucha rota, billete gigante en llamas, cohete de tipos) en el centro,
fondo degradado azul `#1a2a8a` → violeta `#5a1fa0` con viñeta, un acento neón (verde/rojo) que "ataca" el objeto, y
2-4 palabras en sans negrita blanca enorme (Anton/Montserrat 900, 15-18 % del alto) arriba. Sin personajes planos,
sin más texto. Debe leerse a 160 px de ancho. Generar con `story-thumbnails` (piezas `thumb.tsx`) o con IA y componer
el título encima.

## 9 QA específico del estilo
- ¿Cada cifra/fecha/nombre hablado tiene su imagen o rótulo en ±0,3 s?
- ¿Ningún plano > 10 s sin cambio? ¿Tarjetas negras ≈ 10 % del tiempo y en cada capítulo?
- ¿Un sketch cada 1-2 min, con remate y gag visual?
- ¿Cada cuadro se entiende sin audio (rótulos ≤ 3, legibles a tamaño móvil)?
- ¿Un acento saturado por escena y alternancia claro/oscuro?
- ¿Tío Sam (o la personificación) aparece en ≥ 30 % de los capítulos como hilo conductor?
- ¿Personas reales: sólo citas reales con fuente o sátira etiquetada?
- Hoja de contactos del final cada 10 s comparada con la de la referencia: mismo "pulso" visual.
