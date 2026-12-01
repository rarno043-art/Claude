# Ingeniería inversa del video de referencia

Referencia: "How America Plans to Erase $40 Trillion" (canal de finanzas animado, 24:00, 1920x1080 / hasta 4K, 30 fps,
publicado el 28-11-2026). Este documento sirve sólo para calibrar el estilo. Nunca copies su guion, sus personajes
propios, su marca ni su patrocinio: crea el tuyo con la misma gramática.

## Cómo se midió (y qué es estimación)
- **Medido:** 146 frames reales (storyboard de YouTube, 320x180, uno cada 9,86 s, de 0:00 a 23:50), la transcripción
  completa (562 líneas con tiempos), los capítulos y la miniatura 1280x720. Paleta por k-means sobre los 131 frames que
  no son tarjetas negras; luma y saturación por frame; métricas del guion por script.
- **Inferido (sin acceso al MP4 ni al audio):** movimiento de cámara dentro del plano, duración exacta de cada plano,
  música y SFX. La red del contenedor bloquea la descarga del video. Lo marcado como *(inferido)* hay que validarlo
  viendo el video.

## Números clave
| Métrica | Valor |
|---|---|
| Duración | 24:00 (1440 s), 8 capítulos de 1:36 a 4:06 |
| Palabras narradas | 3407 → **142 palabras/min** (inglés) |
| Frase media | 9,8 palabras (máx. 33) |
| Cifras habladas | 165 (≈ **7 por minuto**) |
| Fechas/años | 28 menciones |
| Preguntas | 33 (≈ 1,4 por minuto) |
| Líneas de diálogo (sketch) | 83 (≈ **3,5 por minuto**) |
| Tarjetas negras de texto | 15 de 146 muestras (≈ 10 % del tiempo): todos los títulos de capítulo + frases clave |
| Escenas oscuras (luma < 0,25) | 26 % · claras (> 0,55): 30 % · medias: 44 % |
| Luma media (sin negros) | 0,41 · saturación media 0,39 · negro p2 0,09 · blanco p98 0,88 |
| Frames consecutivos casi iguales | 1 de 145 → casi nunca un plano dura 10 s; plano medio **≈ 3-6 s** *(inferido)* |
| Material real (fotos/vídeo de noticias) | **0** en la historia; todo dibujado (sólo capturas de la app en el patrocinio) |

## Paleta medida (14 clústeres, % de píxeles)
`#0f0b0e` 13,2 (negro cálido) · `#181d2b` 12,1 (azul noche) · `#efeee6` 8,5 (papel claro) · `#2f3a42` 8,4 (pizarra) ·
`#e2d9bc` 8,3 (crema/sepia) · `#461d17` 8,1 (granate oscuro / madera) · `#797660` 7,4 (oliva gris) · `#654735` 6,5 (madera) ·
`#c8b697` 6,2 (pergamino) · `#979386` 6,1 (gris cálido) · `#435370` 5,4 (azul acero) · `#a3bec5` 3,8 (azul pálido) ·
`#ce9b5c` 3,5 (ámbar) · `#b43233` 2,5 (rojo deuda).
Lectura: base apagada y cálida (madera, papel, pizarra, noche) + un único acento saturado por escena (rojo deuda, verde
dinero, amarillo etiqueta, azul Tío Sam). Nada neón salvo LEDs y la miniatura.

## Estructura (capítulos reales)
| Tiempo | Capítulo | Función |
|---|---|---|
| 0:00-1:36 | Forty Trillion | Gancho: cifra enorme + comparación absurda + cita real + sketch de reacción + pregunta central + promesa ("cuatro salidas") + "rebobina a…" |
| 1:36-3:59 | 48 Hours From Zero | Incidente fechado (1 jun 2023) que muestra la máquina casi rota; explica mecánica básica (cuenta, letras/notas/bonos) |
| 3:59-6:01 | The Safest Bomb on Earth | Caso ejemplar (SVB): el activo "seguro" que mata en 48 h; matemática del bono con números simples |
| 6:01-9:02 | The Empty Auction Room | Metáfora central: sala de subastas con 4 sillas VIP vacías (quién dejaba de prestar) |
| 9:02-13:08 | I Am the House Now | Reacción del poder (palancas, recompras, divisa) + **patrocinio integrado** (11:30-13:00) |
| 13:08-16:05 | Punched by Mike Tyson | Paralelo internacional (Truss 2022) + "¿por qué te importa a ti?" (hipoteca de Ohio) |
| 16:05-19:02 | He Already Did This in 1946 | Giro: "ya pasó antes" en **sepia**; 4 "trucos" del pasado y por qué hoy no existen |
| 19:02-24:00 | Door Four | Marco final: 4 puertas, se cierran una a una; revelación; trampa final; frase lapidaria; sketch-CTA; pantalla final |

## Registro de frames (0:00-23:50, 1 cada 9,86 s)
Formato: tiempo · plano · elementos · notas de estilo.

**Capítulo 1 - Gancho**
- 0:00 · PM Tío Sam, gesto de "¡tú!" con guante blanco, mirada a cámara · fondo de cajas rojas "$40T" apiladas + bokeh rojo · ángulo ligeramente picado, energía de póster.
- 0:09 · PG Tío Sam en bóveda: hucha-cerdo con bandera rota y tiritas, balanza dorada "PAY TO INTEREST", contador LED rojo "U.S. NATIONAL DEBT $40T", etiqueta "FY2026" · todo el concepto en un solo cuadro.
- 0:19 · Pantalla partida 3: balanza con portaaviones vs. ladrillos rojos / soldado con caza / bol de billetes · comparación "más que todo el ejército".
- 0:29 · Mostrador de tienda, caricatura del secretario del Tesoro (pelo blanco, traje) con rótulo "TREASURY SECRETARY" en placa azul marino.
- 0:39 · Pista de aeropuerto, escalerilla del avión, multitud de reporteros con micrófonos alrededor del presidente caricaturizado (pelo rubio, traje azul, corbata roja).
- 0:49 · Sala de trading: monitores con líneas, dos personajes reaccionando; inserto "LIVE" de TV · sketch "¿amenazó con invadir el mercado de bonos?".
- 0:59 · Gran sala "TREASURY AUCTION" de noche: estrado con Tío Sam, columnas, butacas rojas vacías, foco cenital.
- 1:09 · Puerta "EXIT" verde brillante + panel de divisas ¥ $ · insertos de la subasta.
- 1:18 · Tío Sam sepia junto a lingotes y bóveda (anticipa 1946).
- 1:28 · Vuelta al póster de "$40T" con reloj dorado (cuenta atrás).
- 1:38 · Fachada blanca neoclásica con fecha en etiqueta de papel inclinada "THU 1 JUN 2023", familia frente a la escalinata.

**Capítulo 2 - 48 horas**
- 1:48 · Interior luminoso "FEDERAL RESERVE": ventanilla con hucha "TREASURY GENERAL ACCOUNT", Tío Sam como cliente.
- 1:58 · Fondo claro: 4 tarros "PENSIONS" sobre estante bajo placa azul "FEDERAL WORKER PENSIONS"; funcionario con cuentagotas.
- 2:08 · Noche azul: hucha bajo campana de cristal, termómetro, panel "CHECKING ACCOUNT" con batería roja casi vacía + LED "$22.9B".
- 2:18 · Igual + contador LED gigante "48 HOURS 48:00:00" en rojo.
- 2:27 · Cámara del Congreso llena, caja "ONE BIG BEAUTIFUL BILL ACT" sobre carrito.
- 2:37 · Tío Sam en vagoneta de montaña rusa de ladrillos rojos subiendo una rampa hacia "$41.1T" (techo de deuda).
- 2:47 · Mecanismo vertical "BUDGET", engranaje "TAXES", tubo de vapor, etiqueta amarilla "20+ YEARS".
- 2:57 · Mostrador de banco: tres tarros "BILLS (<1 YR) / NOTES (2-10 YRS) / BONDS (20-30 YRS)" · sketch pregunta-respuesta.
- 3:07 · Contraplano por encima del hombro del cliente, cartel "STAFF ONLY", ventanilla "30 YEARS".
- 3:17 · Tío Sam en atril; cinta de calendario con meses APR/MAY/JUN y LED "COMING DUE $10.1T".
- 3:27 · **Tarjeta negra** con texto manuscrito que se escribe letra a letra ("He a…").
- 3:36 · Velocímetro "AVERAGE INTEREST COST ~3%", trituradora "SHRED" vs. impresora "PRINT" sacando IOU.
- 3:46 · Pared de cajas de seguridad doradas, banquero con gafas sostiene pagaré "IOU 5%".

**Capítulo 3 - La bomba más segura**
- 3:56 · **Tarjeta negra de capítulo** centrada: "The Safest Bomb on Earth".
- 4:06 · Pasillo de bóveda: carretilla elevadora amarilla con palés "30-YEAR TREASURIES".
- 4:16 · Parque verde soleado: Tío Sam y un ahorrador; balancín al fondo.
- 4:26 · Balancín "RATES / BOND PRICE" con globo rojo "RATES" y monedas doradas; bomba "INFLATION".
- 4:36 · **Tarjeta negra** de frase ("Your old bond just lost massi…").
- 4:46 · Oficina startup: termómetro gigante "RATES" en rojo, palmera, ejecutivo con portátil, palés de bonos.
- 4:55 · Documento en blanco a pantalla completa "SVB FINANCIAL GROUP · $1.8B AFTER-TAX LOSS ON BOND SALE" con sello de fecha "WED 8 MAR 2023" y cursor.
- 5:05 · Oficina "DO WHAT YOU LOVE": fila de fundadores con móviles en alerta roja.
- 5:15 · Calle clara: cola larguísima frente a "Silicon Valley Bank", LED "$42B".
- 5:25 · Fachada nocturna con ventanas encendidas, siluetas.
- 5:35 · Bonos cayendo en la oscuridad, termómetro "INFLATION".
- 5:45 · Bono rojo luminoso en mostrador, medidor verde-rojo, mercado secundario abarrotado.

**Capítulo 4 - La sala vacía**
- 5:55 · Sala de subastas: 4 butacas con placas amarillas al pie (TRUST FUNDS, PENSIONS, FOREIGN POWERS, BIG TECH).
- 6:04 · Banco de tres patas con placas "PAYS / VALUE / SAFE" bajo foco cálido (tres promesas).
- 6:14 · **Tarjeta negra** ("look at the four VIP c…").
- 6:24 · Tanque de vidrio "SOCIAL SECURITY" lleno de ladrillos rojos, archivadores "FEDERAL ACCOUNTS", nota "NEARLY $8T".
- 6:34 · Igual + embudo "PAYROLL TAXES" y fila de jubilados con colores pastel saliendo.
- 6:44 · Fábrica antigua sepia con reloj: oficinista y caja de pensiones.
- 6:54 · Butacas rojas con banderitas (China, Japón); personaje de "BIG TECH".
- 7:04 · Columna de ladrillos con bandera china; LED "$563.9B", cinta "NEARLY -20% IN 12 MONTHS".
- 7:13 · Sótano con telarañas, lingotes de oro con bandera rusa bajo foco.
- 7:23 · Despacho nocturno: funcionario con maletín "US TREASURIES".
- 7:33 · Butacas: ¥ en círculo, ladrillos rojos.
- 7:43 · **Mapa** de papel pergamino (Atlántico) con marco marrón: estilo atlas antiguo plano.
- 7:53 · Subasta: Tío Sam en el estrado, menos ladrillos.
- 8:03 · Sala con ventanales cálidos, "15 YEARS", carretilla azul con dinero.
- 8:13 · Pantalla partida: "US T-BILLS" (dinero dormido con antifaz y ZZZ) vs. calle de rascacielos con "TENS OF BILLIONS".
- 8:23 · Puesto con neón "AI BONDS" y "BALANCE SHEET", cola de compradores.
- 8:32 · **Tarjeta negra** ("Fewer bidders. Trillion…").
- 8:42 · Pizarra con gráfico de escalera, Tío Sam con cinta de subasta.
- 8:52 · Fachada "TREASURY" convertida en marquesina de casino con $ y bombillas.

**Capítulo 5 - Yo soy la banca**
- 9:02 · Calle de tarde con autobús, carteles "VOTE", marcador LED gigante "$40T", fecha "AUG 2026".
- 9:12 · Sala de máquinas: manómetros, tuberías rojas, dos palancas "BUYBACKS / YEN", secretario del Tesoro.
- 9:22 · Máquina con dial "$5B-$6B PER ROUND", estantería "10-30 YEARS".
- 9:32 · **Tarjeta negra** ("Uncle Sam had walked into his own half-empty auctio…").
- 9:41 · Butacas rojas: Tío Sam con **bigote postizo** pujando, piruleta de puja · gag visual.
- 9:51 · Palancas otra vez, ahora con luz roja de alarma.
- 10:01 · Espacio azul con estrellas: globo "US YIELDS" en órbita y satélite (metáfora literal "en órbita").
- 10:11 · Subasta + puesto "AI BONDS" compitiendo.
- 10:21 · Mesa de póker verde "YEN UP / YEN DOWN", placa "HOUSE", lámpara colgante con gráfico "10-YEAR".
- 10:31 · Atardecer: surtidor "CPI STICKY 3.8%", faro-termómetro.
- 10:41 · Vuelta a la escalerilla del avión con reporteros (cita real).
- 10:50 · Pasillo con alfombra roja hacia bóveda, retrato enmarcado de dos personajes.
- 11:00 · Despacho de la bóveda: presidente de la Fed caricaturizado, LED "OCT INFLATION 3.8%", extintor y billete en llamas.
- 11:10 · **Tarjeta negra** ("Treasury pushing down. The Fed…").
- 11:20 · Ring de boxeo de noche, primera ministra con guante rojo entrando por la derecha.
- 11:30-12:59 · **Patrocinio**: cocina de Ohio (dos personajes con portátil) → capturas reales de la app con títulos manuscritos "EVERY SHOT / EVERY SOUND EFFECT" → mosaico "20+ STYLES" → etiqueta de precio colgante "$147/MONTH" tachado → velocímetro "300 MEMBERS" → "0% risk" "14 VIDEOS IN 30 DAYS" → portátil con la URL.

**Capítulo 6 - El puñetazo**
- 12:59 · **Tarjeta negra de capítulo** ("Punched by Mike Tyson").
- 13:09 · Sala de bar/parlamento de madera cálida, estanterías de botellas, cartel "RATES".
- 13:18 · Pizarra verde "US DEFICIT", tribuna con público, papeles en el suelo.
- 13:28 · Ring en penumbra: silueta "BOND MARKET" con guante, foco azul.
- 13:38 · Ring delante del número 10, fecha "LONDON 23 SEPT 2022", flecha verde "GROWTH".
- 13:48 · Caricatura con cartel amarillo "£45B TAX CUTS" y nota "THE TAB".
- 13:58 · Sala roja: cubos "SELL", balanza "BRITISH BONDS".
- 14:08 · Torre de cajas "PENSIONS" tambaleándose, etiqueta "LOAN".
- 14:18 · Ring vacío, atril abandonado (dimisión).
- 14:27 · Museo con obuses y bono enmarcado (cita "más gobiernos que obuses").
- 14:37 · Cabina de camión: obrero con casco y móvil viendo el Capitolio.
- 14:47 · Fondo claro: casita con línea de 10 años, corcho con fotos de casas.
- 14:57-15:17 · Cocina de Ohio: dos personajes, tabla de hipoteca, cartel "$400,000", calculadora, gráfico rojo en la ventana · sketch.
- 15:27 · Barrio residencial: pila de cajas "MORTGAGE / CREDIT CARDS / SMALL BUSINESS / CAR LOANS / TREASURIES".
- 15:36 · Aula: estrellas "AAA" en el corcho, Tío Sam pequeño en pupitre (le quitan la nota).

**Capítulo 7 - 1946 (sepia)**
- 15:46 · Tío Sam con paneles rojos de alarma detrás (fin de la parte "catástrofe").
- 15:56 · Desfile **sepia** "1946", pancarta "WAR IS OVER", multitud.
- 16:06 · **Pantalla partida 1946 (sepia) | 2026 (color)**: pilas de ladrillos "120% OF GDP" idénticas.
- 16:16 · Sepia: Tío Sam empujando carretilla de ladrillos "GDP" hacia el obelisco.
- 16:26 · Cafetería años 50: suelo de damero, máquina recreativa, helado.
- 16:36 · **Tarjeta negra** ("Uncle Sam escaped using four giant cheat cod…").
- 16:46 · Sepia: vagoneta que baja, sello rojo "-75%", etiqueta "1946".
- 16:55 · Gráfico manuscrito sobre papel "GOVT SPENDING (% OF GDP)" 40 % → 11 %, sello rojo "-75%" + personaje cortando presupuesto con motosierra; HUD de "trucos" (4 luces) arriba a la derecha.
- 17:05 · Salón sepia con racionamiento "RATION", bonos de guerra.
- 17:15 · Partida: sepia (ahorros) | color (buzón lleno de facturas "MORTGAGE / AUTO LOAN").
- 17:25 · Estación de tren: población activa, panel "LABOR FORCE".
- 17:35 · **Tarjeta negra** ("the US labor force is projected to…").
- 17:45-18:14 · Sepia: máquina-dial "T-BILL RATE 0.375%" con candado, personajes con gafas de sol y sombrero (sketch "trampa financiera"), calendario "1945".

**Capítulo 8 - Las cuatro puertas**
- 18:24 · **Tarjeta negra** ("In…").
- 18:34 · Bóveda: presidente de la Fed junto a dial con candado (independencia).
- 18:44 · Pasillo con 4 puertas "DOOR 1-4", luces "EXIT", ladrillos "$40T".
- 18:54 · Mitin frente al Capitolio con globos rojos y azules, cartel "GROW OUT".
- 19:04 · Rueda de prensa con sello presidencial y banderas.
- 19:13 · Cinta de correr "POSTWAR MIRACLE GROWTH" con pared de ladrillos.
- 19:23 · **Tarjeta negra** "Door One slams shut".
- 19:33 · Lupa sobre la pirámide de ladrillos "$40T" (quién la tiene).
- 19:43-19:53 · Gala con lámparas de araña y telón rojo, ricos con copas (los tenedores).
- 20:03 · **Tarjeta negra** "Door Two".
- 20:13-20:23 · Sala roja: botón rojo "DUMP $560B", despertador "MON", bandera china, medidor "BOND PRICE".
- 20:32 · Libro abierto con texto subrayado en amarillo "INTERNATIONAL EMERGENCY ECONOMIC POWERS ACT (IEEPA)".
- 20:42 · Museo: cubo de hielo (activos congelados) con cordón.
- 20:52 · Sala de control con mapa mundial y alarmas.
- 21:02 · **Tarjeta negra** "The soft…".
- 21:12-21:32 · Imprenta verde de dinero, Tío Sam con billete gigante "$40 TRILLION · PAID IN FULL" y sello rojo, "5 YEARS FROM NOW".
- 21:41 · Panadería: Tío Sam mira escaparate, persona con carrito.
- 21:51 · Pared clara con etiqueta de precio colgante y huevo (inflación cotidiana).
- 22:01-22:21 · Sala de control: cohete rojo "10-YEAR YIELD" que se enciende, palanca "CUT RATES", ventana "BOND BUYERS".
- 22:31 · **Tarjeta negra** "Long-term…".
- 22:41 · Espiral 3D de alambre con etiquetas "MORE PRINTING → BIGGER DEFICIT → INFLATION FEAR → HIGHER LONG-TERM YIELDS" (círculo vicioso).
- 22:50 · Ancianita recibe el billete "PAID IN FULL" en la subasta.
- 23:00 · Caja registradora con LED verde "TOTAL" y tomates (frase final "se paga en la caja").
- 23:10-23:20 · CTA del patrocinio sobre papel claro, letra manuscrita azul.
- 23:30-23:50 · **Pantalla final** negra: "SUBSCRIBE" + círculo blanco, "WATCH THIS NEXT" + marco verde fino, Tío Sam y otro personaje de pie con bolsa de la compra.

## Miniatura
Estilo distinto al vídeo: render 3D brillante (tipo IA) de un objeto-metáfora (hucha-cerdo con bandera de EE. UU.,
ojos en X, grietas que sangran petróleo, billetes en el charco) + manguera verde neón "FED" + fondo degradado azul a
violeta con viñeta + **título 2-4 palabras en sans negrita blanca enorme** arriba ("48 HOURS LEFT"), sin borde, ~16 %
del alto. Un solo objeto, contraste máximo, nada de personajes planos.
