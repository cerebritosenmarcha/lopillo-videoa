# ¡Lo Pillo! — motor de producción de vídeos

Este repositorio produce los vídeos de **¡Lo Pillo!** (Instagram @lopillociencia, YouTube @lopillo, TikTok). Una tarea programada abre una sesión nueva cada día que sigue este documento para crear un vídeo y dejarlo programado en Metricool con publicación automática.

## La marca

- **Promesa:** «Lo que nadie te explica, en 60 segundos». Curiosidades, mitos, noticias, dinero, ciencia y salud, explicados tan fácil que el espectador diga «¡lo pillo!».
- **Público:** general, 16–45 años, España.
- **Tono:** cercano, alegre, con intriga. Nunca alarmista ni con bulos.
- **Idioma:** español de España.

## El estilo de vídeo (decidido con el dueño, no cambiar sin que lo pida)

**Estilo de historia encadenada** (aprobado por el dueño el 17/11/2026). Referencias: `videos/003-alarma`, `004-deja-vu`, `005-horas-sueno`, `002-movil-una-semana` y, para historias del deporte, `006-fosbury` (el protagonista es el deportista, el escenario evoluciona alrededor y el salto/movimiento se anima con `pose()`), todos con `story.html` y `plan.md`.

1. **Vertical 1080×1920, 30 fps. Duración (cambiada el 22/11 por los datos, con permiso del dueño: «haz lo que sea necesario» para llegar a millones): entre 30 y 40 s, y nunca más de 45 s.** La gente ve de media 20–33 s, así que un vídeo más corto se ve entero más veces y el algoritmo lo reparte más. Menos escenas (unas 7–8), sin relleno.
2. **Un protagonista:** «tú», el muñeco naranja (`human(0xff9a4a,1.6)` con ojos), el mismo en todos los vídeos y durante todo el vídeo. Todo le pasa a él.
3. **Reacción en cadena:** cada escena **provoca** la siguiente (el reloj interno da la orden → sale la hormona → viaja por la sangre…). Nada aparece sin causa. Unas **7–8 escenas** de unos 4–5 s.
4. **Una sola toma continua:** sin cortes ni destellos. La cámara se mueve siempre y conecta las escenas con travelling, seguimiento, zoom continuo o transformación. Los escenarios evolucionan; no se salta de un sitio a otro sin mostrar cómo se llega.
   - **Entrar en el cuerpo o la cabeza:** zoom continuo. La cabeza se vuelve transparente, dentro hay una copia en miniatura del interior (escala `KM=0.05`), la cámara se acerca de forma exponencial y, en el instante en que encaja, pasa al interior a tamaño real (mira `dive`/`camIn` en `003-alarma/story.html`).
   - **Salir:** el zoom inverso (`LOUT`, como en el 004 y el 002) o un fundido de la energía que llena la pantalla (003).
   - **Revelar:** alejar la cámara y descubrir que el sitio era otro, como la habitación que resulta ser el laboratorio del 003.
5. **Objetos reales y reconocibles** que actúan según la frase; nada de formas abstractas. Los textos que explican van superpuestos (cifra grande arriba y subtítulo de una palabra), no dentro de la animación.
6. **Look:** fondo casi negro, foco cálido, colores vivos solo en lo importante, sin halo (nitidez del paso 8). Dentro del cuerpo, fondo granate o morado oscuro.
7. **Sin marcas (pedido del dueño el 18/11):** ni el distintivo «¡LO PILLO!» ni el átomo en pantalla, tampoco en la tarjeta final.
8. **Texto:** subtítulo de una palabra (palabras clave en amarillo) y cifras grandes arriba. **No se pone la fuente en pantalla** (pedido del dueño): las fuentes van solo en el texto de la publicación y en `fuentes.md`.
9. **Gancho en el primer segundo** (afirmación que choca o cifra imposible) y bucle abierto en los primeros 10 s.
10. **Cierre:** pregunta para comentarios (burbujas), «¿Lo pillas?» (sin átomo), y la última frase vuelve al plano del principio para que el vídeo haga bucle.
11. **Sonido:** música de `engine/audio.py`, «whoosh» en cada escena del plan, golpe suave en los datos y «clin» en la revelación.

### Estilo épico (pedido del dueño el 18/11/2026: «mucho más espectaculares y emocionantes»)

Combina todo esto en los momentos clave de cada vídeo (referencias: `videos/008-kanakuri` y `009-comaneci`):
- **Guion con suspense:** frases muy cortas, pausas («Te sientas. Solo un momento. Pero ya no te levantas.») y el dato clave guardado hasta el clímax.
- **Sonido épico** (`engine/audio.py`, se activa con `epic=` en `make(...)` de `build.py`):
  - `climax`: subida, redoble y golpe; la música pasa a la parte épica.
  - `heart`: latidos entre dos claves.
  - `roar`: rugido del público.
  - `hit`: golpe grave.
- **Efectos** (módulo `FX` de `engine/scene_lib.html`, todo depende solo de `t`): `FX.burst('confetti'|'sparks'|'dust', posMundo, t0)`, `FX.ring(...)` para las ondas, `FX.beam(...)` para los focos, `FX.flashField(puntos)` para los flashes del público y `FX.update(t,{cine,vig,beams,flash})` en cada fotograma.
- **Cámara de cine:** bandas negras (`cine`) y viñeta (`vig`) en los clímax, cámara lenta en el momento clave, planos muy cerca o en contrapicado, más sacudida en los impactos y un zoom (FOV) que se cierra justo antes del clímax.
- **Retención hasta el final:** promete en el gancho que el final merece la pena («quédate hasta el final»), abre preguntas que solo se responden al final, sube la tensión en escalera (cifras que crecen, cuenta atrás, latidos) y guarda el clímax más grande para los últimos 15 s.
- Sigue sin haber destellos blancos ni cortes: la toma es continua y la nitidez no cambia.

## La voz

- Voz del **Narrador** en ElevenLabs (ID en `assets/voces.json`, clave `narrador`): chico de unos 24 años, alegre y simpático.
- Modelo `eleven_v3`, después acelerado un **25 %** (`TEMPO = 1.25` en `tts.py`). El narrador va rápido y con frases densas.
- La clave de ElevenLabs la inyecta el proxy del entorno: no hace falta ni se debe escribir en ningún archivo.
- Guion: frases cortas, como se habla («Tranquilo, que te lo explico»), muchas cosas concretas por frase para que haya figuras que mostrar. Con `eleven_v3` + 25 % de velocidad salen unos 21 caracteres por segundo: apunta a **620–800 caracteres** (30–40 s) y **nunca más de 900** (45 s). Comprueba la duración real que imprime `tts.py`; si pasa de 45 s, recorta el guion y vuelve a generar la voz.

## Rigor (obligatorio)

- **Cada dato se comprueba en internet** antes de grabar la voz: abre al menos dos fuentes fiables (organismos oficiales, medios serios, estudios). Nada de cifras de memoria.
- **Salud:** nunca diagnósticos, dosis ni tratamientos; siempre fuente y «no sustituye la consulta médica».
- **Dinero:** «contenido divulgativo, no es asesoramiento financiero».
- Anota las fuentes con su enlace en `videos/NNN-slug/fuentes.md` y resúmelas en el texto de la publicación.

## Cómo se hace un vídeo

1. **Elige el tema:** el primero de la «Cola de producción» de `temas.md` que no esté en `publicados.md` (ahora mismo, la serie de deportes; la investigación de cada historia está en `deportes.md`, y en esa serie «tú» eres el deportista protagonista, como Fosbury en `videos/006-fosbury`). Respeta el orden; la reserva solo cuando la cola se acabe. La cola está ordenada por lo que más visualizaciones consigue en este tipo de vídeos (ver «Qué funciona» abajo). Si el tema que toca es de la misma familia que los dos vídeos anteriores (por ejemplo, un tercero seguido sobre sueño), salta al siguiente y deja ese para después.
2. Crea `videos/NNN-slug/` copiando `tts.py` de `videos/003-alarma/`. **Si ya existe una carpeta de ese tema con trabajo hecho** (por ejemplo `tts.py`, `voz.mp3`, `fuentes.md`, `story.html` o `plan.md`, como pasa con `010-baumgartner` y `011-isner-mahut`), no empieces de cero: revísala, comprueba de nuevo los datos, corrige lo que haga falta y sigue desde ahí.
3. **Investiga** y escribe `fuentes.md`.
4. **Guion encadenado** en `tts.py` (lista `SEG`): escrito para que cada frase cause la siguiente, en segunda persona («tú»). Ejecuta `python3 tts.py` → `voz.mp3` y `align.json`.
5. **`plan.md`** antes de animar: una tabla con frase, qué pasa, causa → efecto que lleva a la siguiente, cámara y qué se conserva.
6. **`build.py`** (como el del 003): `SCENES` con una entrada por escena del plan (dan los «whoosh»), `CUES` con las palabras que disparan cada acción, `PUNCH` y `DING`. **`story.html`** = `engine/scene_lib.html` con el código de la historia antes de `window.ready=true;` (construye el mundo en `buildStory()` y lo anima en `window.render(t)` con los `TL.cues`). Toma como base el `story.html` del vídeo de referencia más parecido. Trampas conocidas:
   - **Coordenadas:** lo que añadas a `room` va en coordenadas locales; lo que se coloca con posiciones del mundo (`getWorldPosition`) va en `S`.
   - **Nombres:** no llames `R` a ninguna variable dentro de `render`, porque es el renderizador.
   - **Manchas negras:** dentro del cuerpo desactiva el resplandor (`bloom.enabled=!inside`) y oculta las luces que no se usen (`visible=false`, no `intensity=0`). Si no, aparecen manchas negras.
   - **Cerebro en miniatura:** no puede quedar dentro de la almohada ni de otro objeto. Quita sus sombras.
   - **Demo:** `CUT=25 python3 build.py` genera una versión recortada para enseñar.
7. Revisa fotogramas sueltos con `SCENE=story.html PORT=8780 SS=1 node ../../engine/render.js 1.5,10,20` (crea `check_*.png`), sobre todo en mitad de cada transición, y corrige encuadres antes del render completo.
8. Render completo: **borra antes `frames/`** (el render reutiliza los fotogramas que ya existen) y lanza `SCENE=story.html engine/make_par.sh videos/NNN-slug 4` → `video.mp4` (4 procesos a la vez, unos 25–30 min). Calidad estándar: supermuestreo 1,5× (`SS=1.5`, se reduce a 1080×1920 con lanczos), sombras suaves (`key.castShadow`, `S.traverse` que activa `castShadow/receiveShadow`) y CRF 16. No uses `RoomEnvironment` como mapa de entorno: lava los colores y triplica el tiempo. **Nitidez (pedido del dueño):** brillo contenido — bloom 0.18/0.3/0.85, `emissiveIntensity` bajo (0.05 en iconos, 0.02 en personas), exposición 0.95 y `unsharp` en el encode. No vuelvas a subir el brillo: las figuras deben verse nítidas, sin halo.
9. **Sube el vídeo** a la rama `media` del repositorio (rama huérfana solo para mp4; las *releases* de GitHub no están permitidas en estas sesiones):
   `git clone --depth 1 --branch media https://github.com/cerebritosenmarcha/lopillo-videoa /home/user/lopillo-media`, copia `video.mp4` como `NNN-slug.mp4`, commit y push.
   URL pública: `https://raw.githubusercontent.com/cerebritosenmarcha/lopillo-videoa/media/NNN-slug.mp4`.
   Metricool copia el vídeo a su propio almacenamiento al programarlo, así que después puedes borrar de `media` los mp4 de vídeos ya programados para que la rama no crezca.
10. **Programa en Metricool** (ver abajo) y añade una línea a `publicados.md`.
11. Commit y push de la carpeta del vídeo (sin `frames/` ni el mp4).

## Qué funciona (para elegir y escribir temas)

**Datos reales (22/11/2026, Metricool).** Visualizaciones en Instagram:

| Vídeo | Instagram | TikTok | Tiempo medio visto |
|---|---|---|---|
| Bradbury («el más lento ganó el oro») | **17.576** | 4.985 | 32 s |
| Kanakuri | 2.031 | — | 25 s |
| Fosbury | 1.795 | — | 33 s |
| Tenis | 1.729 | 217 | 20 s |
| Roberto Carlos | 1.679 | 856 | 18 s |

**Revisión del 30/11:**
- **Bradbury** sigue disparado: 18.056 vistas en Instagram y **24.588 en TikTok**, donde ha seguido creciendo.
- **El resto** está entre 1.300 y 2.800 en Instagram; Comăneci es el segundo, con 2.831.
- **Formato corto (maratón 1904 y Douglas):** 1.605 y 1.432 vistas, con 12–13 s de tiempo medio, cerca del 37 % del vídeo, parecido a los largos. Pero el **salto en los 3 primeros segundos sube al 28–30 %**, frente al 20 % de Bradbury: el primer segundo todavía no engancha bastante.
- **Siguiente prueba:** abrir con la imagen del momento absurdo (el coche adelantando, Tyson cayendo), con el personaje grande y en movimiento desde el fotograma 1, y el texto de 3 o 4 palabras como mucho.
- **Pendiente:** del 24 al 30/11 no se pudo programar nada, porque Metricool pedía una aprobación que nadie respondía. Redmond y Estambul están renderizados y esperando.

Lo que tiene Bradbury y conviene repetir en cada vídeo:
- **Premisa de una frase, absurda y comprensible sin saber nada del deporte.** «El más lento ganó el oro». Si el tema no se puede contar así, busca el ángulo que sí se pueda o deja el tema para más tarde.
- **El texto grande del primer segundo dice esa premisa tal cual**, por ejemplo «EL MÁS LENTO… GANÓ EL ORO». No pongas una cifra suelta que no se entiende sin contexto.
- **Pregunta de debate al final**, de las que dividen a la gente y provocan comentarios: «¿Mérito o suerte?», «¿Lo celebrarías o te daría vergüenza?». Evita preguntas abiertas y flojas como «¿Qué opinas?».
- **Perdedor que gana, suerte o giro emocional.** Pesa más que lo épico o lo técnico.
- **Portada:** pasa `videoCoverMilliseconds` en `createScheduledPost` con el fotograma más impactante, con el personaje y el texto grande a la vista.


Revisado el 17/11/2026 con búsquedas sobre los Shorts, Reels y TikTok de curiosidades y ciencia sin cara. No hay rankings oficiales, así que se trata como orientación, y manda nuestra propia analítica en cuanto haya datos.
- **Formatos que más se repiten entre los vídeos virales:**
  - «¿Qué pasaría si…?» (hipótesis imposibles de física o del espacio).
  - «¿Qué le pasa a tu cuerpo si…?».
  - Mitos que casi todo el mundo cree.
  - Física que parece imposible.
  - Espacio.
  - Datos de psicología y cerebro.
- **Títulos que responden a una pregunta concreta** («¿Por qué…?», «¿Qué pasa si…?», «¿Cómo…?»): además del feed, se encuentran por búsqueda.
- **Gancho en los 3 primeros segundos** y un dato sorprendente o una cifra imposible antes del segundo 10.
- **Variedad:** no repetir la misma familia (sueño, cerebro, espacio…) más de dos días seguidos. En la serie de deportes, la familia es el deporte: nunca dos vídeos seguidos del mismo deporte.
- **Revisión semanal:** cuando el dueño lo pida, o en una sesión con Metricool conectado, consulta la analítica de los vídeos publicados (visualizaciones, retención, compartidos y guardados). Sube en la cola los temas parecidos a los que mejor funcionen y anota aquí lo aprendido.

## Publicación en Metricool

- Marca `blogId` **8128189**, zona horaria **Europe/Madrid**.
- Redes: Instagram (`type: REEL`), TikTok y YouTube (`type: short`, `madeForKids: false`, categoría `EDUCATION`).
- Marca siempre el contenido como generado con IA: `isAiGenerated` (Instagram), `isAigc` (TikTok), `isAiGeneratedContent` (YouTube).
- **Hora:** consulta `getBestTimeToPostByNetwork` para la semana; las mejores franjas son **10:00** y **18:00** (datos de Instagram del 22/11).
- **Publicación automática (pedido del dueño el 19/11):** usa `createScheduledPost` con `draft: false` y **`autoPublish: true`**, así Metricool publica solo a la hora programada. En TikTok, si la cuenta lo exige, el vídeo puede quedar «esperando confirmación» en la app. Antes publicaba él a mano, pero el aviso al móvil no llegó a publicar nada.
- Texto de la publicación (corto: la primera línea es lo único que se ve sin desplegar):
  1. La premisa en una frase con un emoji.
  2. La pregunta de debate.
  3. «📚 Fuentes:» con 2 o 3 fuentes.
  4. El aviso.
  5. De 4 a 5 hashtags (uno amplio como #deportes, otro del deporte y otro del protagonista).
- Título de YouTube: la premisa en forma de pregunta o afirmación imposible, sin terminar en «(y su física)» ni en coletillas parecidas.

## Cadencia y capacidad

- **Dos vídeos al día (desde el 23/11, para tener más oportunidades de que uno se haga viral): a las 10:00 y a las 18:00** (Reels + TikTok + Shorts), mientras lo permita el cupo de ElevenLabs. Con vídeos de 30–40 s cada uno gasta unos 800 caracteres.
- **Margen de 3 días (pedido del dueño el 18/11):** siempre debe haber unos 3 vídeos programados por delante. La tarea diaria produce dos vídeos nuevos cada día para los siguientes huecos libres (10:00 o 18:00) de `publicados.md`.
- Antes de grabar la voz, consulta los caracteres disponibles (`curl -sS https://api.elevenlabs.io/v1/user/subscription`: `character_limit - character_count`). Si quedan menos de 2.000, no produzcas: avisa en el resumen de que el cupo del mes se ha agotado y de la fecha de renovación (`next_character_count_reset_unix`).
- Más adelante, 2 vídeos largos de YouTube por semana (pendiente de definir formato).
