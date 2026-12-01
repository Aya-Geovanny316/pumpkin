# 31 Days of You — ampliación del calendario existente

Actúa como desarrollador senior React/TypeScript y diseñador de experiencias interactivas. Inspecciona el repositorio actual antes de editar. Conserva exactamente el regalo del 30 de noviembre, su imagen, composición, rutas y progreso. No reconstruyas el sitio desde cero ni sustituyas su identidad visual. Usa references/current-calendar.png como referencia. Amplía a 31 días de diciembre de 2026, con prólogo independiente. No agregues flores ni pingüinos; usa ratitas. La lámina concept-only.png es inspiración, no un sprite sheet ni una especificación: prevalecen este prompt y calendar.json.

## Integración
- Adapta el stack existente; si usa React/Vite conserva sus dependencias. No migres sin necesidad. Copia assets a la ruta pública adecuada y ajusta URLs con BASE_URL. Los SVG son ilustraciones independientes editables, no renders 3D. Usa los fondos como capas, no como pantallas completas.
- Mantén la estética nocturna rosa, vino y azul del calendario actual, la cuadrícula y el prólogo. Añade estados cerrado/disponible/abierto, navegación accesible, modal o escena de regalo con regreso y animación de apertura. En móvil usa 3 o 4 columnas según ancho, sin scroll horizontal. Carga cada escena bajo demanda.
- Desbloqueo a medianoche America/Guatemala, con Intl.DateTimeFormat y fecha civil; conserva los regalos anteriores. El día 30 de noviembre es prólogo, no día 1. Si se requiere impedir acceso anticipado, valida en Netlify Functions y sirve contenido privado desde almacenamiento protegido; no publiques archivos secretos en public. LocalStorage solo para progreso, con versión y migración sin perder datos. Modo preview solo en desarrollo o autenticado.
- Usa config/calendar.json como fuente de verdad y personal-content.json como plantilla. No inventes recuerdos, fechas, fotografías ni audios personales. Muestra un estado de configuración pendiente solo en editor; en producción no anuncies como listo un regalo sin contenido. Permite editar contenido mediante JSON o editor local. No expongas credenciales.
- Implementa efectos de sonido WAV incluidos, opcionales, con volumen y mute persistente. No reproduzcas música sin gesto del usuario. Respeta reduced-motion y pausa animaciones al ocultar la pestaña.

## Experiencias por día
1. **Una carta para comenzar** — Sobre con sello que se abre y revela una carta editable.
2. **Mis ratitas** — Dos ratitas con bufandas se acercan y se abrazan al tocar la pantalla.
3. **Recuerdos favoritos** — Polaroids giratorias con fotografías personales y mensajes.
4. **Una canción para ti** — Tocadiscos interactivo con audio local.
5. **Tú completas mi corazón** — Rompecabezas táctil con una fotografía personal.
6. **Crepusulona challenge** — Quiz de Crepúsculo con certificado al finalizar.
7. **Quemando al diablito** — Diablito animado que se disuelve en chispas y revela una dedicatoria.
8. **La Luna de aquella noche** — Fase lunar calculada a partir de una fecha configurable.
9. **Cupones de amor** — Vales editables y canjeables.
10. **Nuestro mundo en una esfera** — Bola de nieve interactiva con fotografía.
11. **En busca de ti** — Minijuego de plataformas con controles táctiles.
12. **The Divine Feminine** — Espejo ASCII que se transforma en letra sincronizada, sin flores.
13. **Ábreme cuando…** — Sobres con cartas para distintos momentos.
14. **Te regalaría las estrellas** — Constelación interactiva con mensajes.
15. **El museo de nosotros** — Galería de recuerdos personales.
16. **Nuestra ratita virtual** — Mascota ratita con accesorios y acciones sin penalizaciones.
17. **Érase una vez nosotros** — Libro digital con páginas animadas.
18. **Escúchame cuando me extrañes** — Reproductor de voz con onda animada.
19. **Todos los caminos me llevan a ti** — Mapa de recuerdos con ubicaciones configurables.
20. **Una cita en Forks** — Entrada de cine personalizada y selección de película.
21. **Mariposas en el estómago** — Mariposas interactivas que revelan mensajes.
22. **Nuestro futuro hogar** — Casa ilustrada con habitaciones interactivas.
23. **Una sorpresa misteriosa** — Caja con acertijos configurables.
24. **Mi mejor Navidad** — Montaje de fotos y video personal con carta.
25. **El verdadero regalo** — Caja que revela un regalo real o invitación.
26. **Nuestra banda sonora** — Colección de canciones locales y dedicatorias.
27. **¿Cuánto nos conocemos?** — Quiz personal con preguntas editables.
28. **Noticias de última hora** — Periódico humorístico del Día de los Inocentes.
29. **Nuestros deseos** — Linternas animadas con deseos escritos.
30. **Cápsula del tiempo** — Carta exportable y fecha de reapertura 2027-12-31.
31. **Te elegiría otra vez** — Cuenta regresiva, fuegos artificiales y carta final.

## Detalles obligatorios
Día 2: usa rats.svg como ilustración inicial; para animar separa los grupos de cada ratita o crea componentes SVG independientes. Acercamiento, abrazo, corazón y carta; no uses pingüinos. Día 6: preguntas editables con respuestas verificadas, sin inventar datos. Día 7: calcula fase lunar solo con fecha real proporcionada. Día 12: reutiliza el motor ASCII existente si está disponible, pero empieza con el espejo/portada y no con flores. Usa el audio local del usuario y marcas verificadas; audio.currentTime es reloj maestro. No inventes sincronización. Si falta, habilita calibración y marca pendiente. Día 16: mascota ratita sin castigos. Día 28: periódico ficticio claramente humorístico. Día 30: exporta la cápsula para conservarla; bloqueo local no es seguridad. Día 31: cuenta regresiva al 1 de enero de 2027 en Guatemala; permite ver la carta sin esperar medianoche si se configura.

## Coleccionables opcionales
Cada regalo entrega su icono como objeto de una habitación virtual. Construye una vista ligera con 31 posiciones, sin obligar a usar Three.js. Guarda progreso y permite volver a abrir regalos. No dupliques objetos.

## Validación
Implementa realmente, ejecuta npm run build y las pruebas disponibles. Verifica fechas 30 nov, 1, 24, 25, 31 dic y 1 ene, medianoche GT, recarga, migración, rutas y audio. Prueba 390x844, 430x932 y 1366x768. Usa Playwright si está disponible y captura prólogo, día 2, calendario, día 12 y final. No declares pruebas no ejecutadas. Entrega reporte de cambios, archivos pendientes, limitaciones y pasos Netlify. Prioriza prólogo intacto y primeros regalos funcionales antes de efectos adicionales.
