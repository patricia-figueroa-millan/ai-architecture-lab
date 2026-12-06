# AI Architecture Lab 2.3.0-pre.2 — consolidación del módulo 4.1

Actualización sobre la versión 2.3.0-pre.1 validada por la autora. No añade dependencias ni implementa todavía los módulos 4.2 y 4.3.

## Instalación
1. Detén Vite con Ctrl+C y conserva el ZIP anterior y los JSON de respaldo.
2. Descomprime este paquete y copia su contenido sobre la raíz del repositorio existente, incluyendo `src`, `tests`, `package.json` y `package-lock.json`. No borres `.git`, `node_modules` ni tus archivos propios.
3. Con Node 24 activo, ejecuta `npm test`, `npm run build` y `npm run dev`. Si faltan dependencias, usa `npm ci`.
4. No publiques hasta que la comprobación breve en navegador sea satisfactoria.

## Ajustes incluidos
- Ayuda contextual por pestaña, clasificación del ejemplo inicial y controles más legibles.
- El filtro por nivel y visibilidad actualiza la composición y limpia la selección oculta. Contornos en planta y leyenda opcional. Los indicadores permanecen globales y se identifican como tales.
- Comparador: estilos y cámaras separados, nombre y justificación juntos, acciones de guardado/recuperación a la derecha en pantallas amplias, visores equivalentes, filtro compartido de nivel y sombras. Advertencias de terrenos incompatibles.
- Evolución: tarjetas con encabezados alineados, intención desplegable, edición bajo demanda, ampliación, confirmación de eliminación y referencia a etapa de origen mediante IDs. Los registros manuales derivados de una etapa conservan su vínculo. Los archivos antiguos con instantáneas y sin referencias explícitas no inventan una genealogía.
- Asistente: proveedor seleccionable, Gemini primero, conservación del contexto de prompts nuevos, tres estrategias de refinamiento, informe al lado de la vista previa, selección de alertas para resaltarlas y acciones de importación visibles antes del visor.
- Importación: aplicar al proyecto actual conserva alternativas únicamente con terreno y orientación iguales; crear nuevo proyecto reinicia alternativas; recuperar proyecto completo restaura los datos almacenados. Se conserva explícitamente el origen activo de una etapa en las nuevas exportaciones. Los archivos históricos se restauran fielmente, aunque contengan alternativas de otro terreno, y se muestra una advertencia.
- Documentación: supuestos originales separados de justificaciones de IA; evaluación manual de cada alerta con texto y estado. Las alertas justificadas no desaparecen. Las evaluaciones de geometrías anteriores se conservan como historial, sin certificar su resolución. Metadatos híbridos al modificar manualmente un modelo de IA. Si el contexto original es desconocido, el prompt lo declara en vez de usar un texto predeterminado.

## Comprobaciones realizadas
- 15 pruebas automatizadas de Node: 9 originales y 6 nuevas (importación aislada, recuperación de alternativas y etapas, restricciones de terreno, refinamiento y evaluación de alertas).
- Comprobaciones de regresión con los JSON de validación A/B y P04 proporcionados por la autora. Los archivos reales de proyectos no se incluyen en el paquete para evitar incorporarlos accidentalmente al repositorio público.
- Scripts Vue verificados sintácticamente mediante Node y comprobación de balance de etiquetas de plantillas. Esto no sustituye la compilación Vue.
- No se pudo compilar aquí: `npm ci --offline` no dispone de todas las dependencias y el Node local de preparación es 22.16, inferior al requerido por varias dependencias. Verificar con Node 24 en el Mac.

## Comprobación final breve en navegador
1. Abrir Comparador A/B tras recuperar `proyecto_validacionab.json`; verificar nombres, notas, disposición de controles, cambio de vista y filtro PB/PA.
2. Importar `P04_Evolucion_Volumetrica_Gemini.json` como nuevo proyecto; verificar cinco etapas y alternativas vacías. Recuperar etapa 3, modificar altura del ala frontal y registrar nueva etapa; verificar vínculo de origen y etiqueta manual.
3. En la propuesta P03, comprobar cinco alertas y sus justificaciones; seleccionar una alerta, registrar criterio y verificar que no desaparezca. Generar prompt de corrección y comprobar que no aparezca el texto predeterminado de otro proyecto.
4. Exportar y recuperar un proyecto nuevo para comprobar que las referencias de etapas y evaluaciones persisten.

## Límites y decisiones de cierre
- Clasificación semántica y niveles de archivos antiguos son heurísticos y editables. No se reconstruyen retrospectivamente proveedores, restricciones ni linajes que no fueron almacenados. La procedencia de nuevos prompts se registra con el proveedor seleccionado; los metadatos históricos se conservan.
- Las justificaciones de IA se muestran separadamente y el estudiante vincula su evaluación manual a una advertencia concreta; no existe asociación automática fiable de textos libres a alertas, ni clasificación automática de contradicciones textuales. Las alertas resueltas se comprueban por ausencia en el análisis vigente; el historial no certifica resolución estructural.
- No se incorporan láminas, análisis de contactos laterales, árboles gráficos de evolución, patios automáticos, persistencia local ni exportación BIM. Se mantiene el alcance educativo conceptual.
- No hay validación estructural, normativa ni ambiental. El cálculo de huella es geométrico, no COS normativo.
