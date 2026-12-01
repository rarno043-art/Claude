# Tu canal desde cero: guía de marca y lanzamiento

> Tus videos están narrados en **inglés**, así que todo el texto que va dentro de YouTube (nombre, descripción, palabras clave, playlists) está en inglés. Lo que tienes que hacer tú está explicado en español.

---

## 1. Nombre del canal

| # | Nombre | Handle | Por qué funciona |
|---|---|---|---|
| ⭐ 1 | **Silicon Sketch** | @SiliconSketch | Dice el tema (chips/tecnología) y el formato (dibujado). Es fácil de recordar, suena bien en inglés y sirve para cualquier tema tech, no solo una crisis puntual. |
| 2 | Chip Crunch | @ChipCrunch | Corto y con gancho, va justo con tu primera serie. Puede quedarse corto si un día hablas de IA o de CEOs. |
| 3 | Drawn Tech | @DrawnTech | Muy claro, aunque más genérico. |
| 4 | The Silicon Brief | @SiliconBrief | Suena serio, a "noticiero". Le falta personalidad. |
| 5 | Byte Sketch | @ByteSketch | Muy parecido al nº 1, pero más genérico. |
| 6 | Wafer Wars | @WaferWars | Llama la atención, pero queda limitado a la guerra de chips. |
| 7 | Tech Explained in Ink | @TechInInk | Describe bien el formato, pero es largo. |
| 8 | Leo Explains Tech | @LeoExplainsTech | Centrado en la mascota. Funciona si Leo se vuelve icónico. |

**Mi recomendación: Silicon Sketch.** En mi búsqueda no apareció ningún canal con ese nombre, y "Circuit Story" sí existe, así que lo descarté. **Antes de crear el canal, comprueba que el handle @SiliconSketch esté libre**: YouTube te lo dice al elegirlo. Si está ocupado, prueba @SiliconSketchTV o @SiliconSketchHQ.

Todos los recursos de abajo están hechos para Silicon Sketch. Si eliges otro nombre, los vuelvo a generar en un minuto.

---

## 2. Identidad de marca

- **Promesa:** *"Tech news, drawn simple."* Las noticias tech más importantes (chips, IA, precios, Big Tech), explicadas con dibujos, en pocos minutos y con fuentes.
- **Para quién:** gamers y gente que se arma su PC, compradores de gadgets, curiosos de la tecnología y pequeños inversores. Público de EE. UU., Reino Unido, Canadá, Australia e India, de 18 a 44 años.
- **Tono:** seguro, claro y con humor ligero. Nada de amarillismo: los números llevan fuente, y las previsiones se dicen como previsiones. **Esto es tu ventaja frente a los canales de clickbait.**
- **Mascota: Leo** (pelo castaño, gafas redondas, sudadera granate). Sale en los videos, en las miniaturas, en el logo y en el banner. Una cara que se repite crea reconocimiento rápido.
- **Colores:**

| Uso | Color | HEX |
|---|---|---|
| Fondo de marca | Azul noche | `#0A0F1E` |
| Acento principal (chips, marca) | Dorado | `#FFC23D` |
| Acento tech / IA | Cian | `#47D7FF` |
| Precios que suben / alerta | Rojo | `#FF3B30` |
| "Barato / bueno" | Verde | `#76FF3A` |
| Leo | Granate | `#A3243B` |

- **Tipografías:** Anton para títulos de miniaturas y del banner, Montserrat 900 para números y datos, Kalam para etiquetas escritas a mano. Las tres son gratis (Google Fonts / npm).
- **Firma visual** que se repite en cada video: un gancho en los primeros 8 segundos, la congelación con anillo rojo y etiqueta a mano, el mapa nocturno inclinado, los contadores de precio y una pregunta final para los comentarios.
- **Fórmula de miniatura:** 2 a 4 palabras en Anton arriba o abajo, Leo grande con borde de neón, un objeto protagonista que brilla y un color dominante. Que se lea a 160 px de ancho.

---

## 3. Recursos gráficos (en `99-exports/channel/`)

| Archivo | Dónde se sube | Medidas |
|---|---|---|
| `logo-leo-800.png` ⭐ | Foto de perfil | 800×800 (se ve en círculo de 98 px; probado también a 36 px) |
| `logo-chip-800.png` | Alternativa de perfil, o para redes y favicon | 800×800 |
| `banner-2560x1440.jpg` | Imagen del banner | 2560×1440; todo el texto y Leo están dentro de la zona segura de 1546×423 que se ve en móvil |
| `watermark-150.png` | Marca de agua (Personalización → Branding) | 150×150, mostrar "Al final del video" |

**Por qué recomiendo el logo de Leo:** en la búsqueda y en los comentarios, una cara se reconoce antes que un ícono, y además es la misma cara de las miniaturas. El chip con la "S" va mejor como marca de agua, que es más discreta.

---

## 4. Textos del canal (copiar y pegar)

**Descripción del canal** (las primeras 2 líneas son las que se ven en la búsqueda, por eso llevan las palabras clave):
```
Tech news, drawn simple. Animated explainers on chips, AI, gadget prices and Big Tech: why your SSD costs 2.5x more, who's winning the chip war, and what it means for your wallet.

Every video is researched, sourced and drawn by hand, frame by frame. Real numbers, clear stories, no hype. Forecasts are labelled as forecasts.

📅 New videos every Tuesday & Friday.
🎯 Topics: semiconductors, NVIDIA, TSMC, RAM and SSD prices, AI data centres, US–China tech war, CEO stories, tech stocks.

Subscribe and turn on notifications so you're first to understand the next big tech story.

Business: [your email]
```

**Palabras clave del canal** (Configuración → Canal → Palabras clave):
```
tech news, tech explained, animated tech explainer, chip war, semiconductors, nvidia, tsmc, ai news, ai data centers, ram prices, ssd prices, gadget prices, pc building, us china tech war, big tech, tech stocks, memory shortage, silicon sketch, cartoon explainer, technology documentary
```

**Configuración básica:**
- **País:** el tuyo. El idioma de los videos: English.
- **Categoría por defecto:** Science & Technology.
- **Etiqueta "creado para niños":** NO. Son noticias para adultos.
- **Contenido alterado o sintético:** solo hay que marcarlo si algo parece real. Tus dibujos son caricaturas evidentes, así que en general no aplica. Tus fondos están hechos con IA pero son ilustraciones, así que lo normal es "No". Revisa la política actual de YouTube por si cambió.

**Plantilla de descripción por defecto** (Configuración → Valores predeterminados de subida):
```
[2 frases de gancho con la palabra clave principal]

⏱️ Chapters
0:00 ...

📚 Sources: [lista]  ·  Forecasts are labelled as forecasts.
📺 Series: The Chip Crunch 2026 → [playlist link]
🔔 New videos every Tuesday & Friday.

#TechNews #ChipWar #TechExplained
```
**Etiquetas por defecto:** `tech news, tech explained, silicon sketch, animated explainer`

---

## 5. Cómo organizar la página del canal

- **Tráiler para quien no está suscrito:** un clip de 45 a 60 segundos que mezcle los mejores momentos de los 3 videos (el $149→$385 de la SSD, el gancho de los 600.000 chips y el de "phones +$300?"), y que termine con "Tech news, drawn simple. New videos every Tuesday & Friday." **Te lo puedo montar con el mismo motor.**
- **Video destacado para suscriptores:** siempre el último que hayas subido.
- **Secciones, en este orden:**
  1. "The Chip Crunch 2026": la playlist con los 3 videos, en este orden: chip-war-winner → gadget-prices → ssd-prices.
  2. Popular uploads.
  3. Shorts.

**Playlists (con descripción, porque también posicionan en la búsqueda):**
- **The Chip Crunch 2026:** "Why chips, memory and gadgets got so expensive in 2026: the chip war, AI's hunger for memory and what it means for you."
- **Why Is X So Expensive?:** gadget-prices y ssd-prices. Este formato funciona muy bien en búsquedas.
- **The Chip War:** chip-war-winner y los que vengan sobre EE. UU., China y Taiwán.

---

## 6. Plan de lanzamiento para ganar audiencia rápido

**Primeras 2 semanas:**
1. **Día 1: gadget-prices.** Es el tema más amplio y el que más clics atrae ("PHONES +$300?").
2. **Día 4: ssd-prices.** Es el de búsqueda fuerte ("why are SSD prices so high").
3. **Día 7: chip-war-winner.** Es el más de actualidad: súbelo mientras el tema sigue en las noticias.
4. **Shorts todos los días entre medias.** De cada video salen 3 a 5 Shorts verticales de 30 a 50 segundos: un dato que sorprende más la pregunta, con un enlace al video completo. Los Shorts son la forma más rápida de que te descubran en un canal nuevo. **Te los preparo en 9:16 cuando quieras.**

**En cada subida:**
- Publica a las 14:00–16:00 hora de Nueva York (ET), de martes a viernes, para el público de EE. UU.
- Que el título tenga la palabra clave al principio y sea una pregunta o una tensión, y que la miniatura tenga 2 a 4 palabras distintas al título, no las mismas.
- Fija el comentario con las fuentes y una pregunta.
- Pon pantallas finales y tarjetas que lleven al siguiente video de la serie.
- Activa "Test & compare" con las 3 miniaturas.
- Responde todos los comentarios de las primeras 2 horas. Eso le dice a YouTube que el video genera conversación.

**Publicación en comunidad** (cuando se desbloquee): encuestas como "Did you buy anything this Black Friday?" o "Who wins the chip war?". Avisa con una publicación antes de cada video.

**Fuera de YouTube:** comparte cada video donde el tema importa, por ejemplo r/hardware, r/buildapc o r/technology, pero **lee las reglas de cada comunidad**: muchas prohíben la autopromoción. Lo que funciona es aportar el dato y dejar el enlace como fuente. También sirven X, LinkedIn (para los temas de chips e inversión) y TikTok o Instagram Reels con los mismos Shorts.

**Métricas a revisar a las 48 h y a los 7 días:**
- **CTR (porcentaje de clics):** por debajo de 4%, cambia la miniatura o el título.
- **Retención a los 30 s:** por debajo de 60%, el gancho es lento y el siguiente video tiene que entrar antes al tema.
- **Duración media vista:** la meta es más de 40% en videos de 9 a 11 minutos.
- **Tráfico desde "Videos sugeridos":** si crece, está funcionando; repite ese tipo de tema.

**Qué no hacer:** comprar suscriptores o vistas, hacer "sub4sub" o usar títulos engañosos. YouTube lo castiga, y en este nicho la credibilidad lo es todo.

**Monetización:** el Programa de Socios pide un mínimo de suscriptores más horas de reproducción, o vistas de Shorts. Las cifras cambian, así que revisa los requisitos actuales en YouTube Studio → Ingresos.

---

## 7. Próximos 10 videos (de la investigación ya hecha)

1. NVIDIA Without Jensen: Who Takes the Throne?
2. The Biggest IPO Ever: Why OpenAI Let Anthropic Go First
3. Lisa Su: The Engineer Who Saved AMD (historia de CEO)
4. Why AI Is Raising Your Electricity Bill
5. Why Meta Needs $95 Billion
6. Did AI Really Take 200,000 Tech Jobs?
7. How Apple Won the AI Stock Crash
8. Hard Drives Are Sold Out Until 2027: Here's Why
9. China's Secret Weapon: 17 Metals (versión larga del video de 2 min)
10. Is the AI Bubble About to Pop?

**Ritmo sostenible:** 2 videos largos por semana más Shorts diarios. Si no puedes mantenerlo, mejor 1 por semana siempre el mismo día que 3 una semana y ninguno la siguiente.


---

## ACTUALIZACIÓN (2026-12-01): nombres con handle LIBRE en YouTube
@SiliconSketch, @ChipCrunch, @DrawnTech, @ChipSketch y @DoodleTech **ya existen**.
Comprobé uno por uno youtube.com/@handle: ninguno de estos tiene un canal ahora mismo (404).
YouTube puede tener algún handle reservado, así que la confirmación final es al crearlo.

| # | Nombre | Handle libre |
|---|---|---|
| ⭐ | Silicon Scribble | @SiliconScribble |
| | Chip Story | @ChipStory |
| | The Chip Sketch | @TheChipSketch |
| | Tech Sketchbook | @TechSketchbook |
| | Drawn Silicon | @DrawnSilicon |
| | Silicon Ink | @SiliconInk |
| | The Chip Desk | @TheChipDesk |
| | Wafer Sketch | @WaferSketch |
| | Priced In Silicon | @PricedInSilicon |
| | Leo Explains Tech | @LeoExplainsTech |
