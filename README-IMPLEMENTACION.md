# Actualización de presentación DEPI·IA Lab
Base: etiqueta v2.3.0-pre.2. No añade dependencias ni cambia el esquema JSON, lógica de geometría, revisión, evolución o comparador.

## Instalación del parche
1. Detener Vite con Ctrl+C. Conservar los JSON personales exportados y el respaldo Git previo.
2. Descomprimir el ZIP y copiar su contenido sobre la raíz de ai-architecture-lab, fusionando las carpetas existentes (no reemplazar la carpeta src completa). No borrar .git ni node_modules. Alternativamente usar `unzip -o /ruta/al/zip` desde la raíz del repositorio.
3. Con Node 24 activo, ejecutar `npm test`, `npm run build` y `npm run dev`.
4. Abrir la URL que indica Vite. En la raíz aparece el portal; `/#/mass` continúa disponible.

## Cambios
- Portal DEPI·IA Lab y micrositios ARQ·IA Lab y COMP·IA Lab. Sección Acerca de.
- Logotipos originales proporcionados por la responsable (TecNM PNG, IT Colima SVG). Sin Educación.
- Identidad azul cielo para Arquitectura, azul tecnológico para Computación. Los colores funcionales de los modelos y alertas conservan su significado.
- Créditos, adscripción y derechos de autor en pie compartido. Sin número de versión visible ni leyenda Laboratorio de Investigación Aplicada.
- Navegación sin numeración curricular. Aplicación académica GIC-2601 en página de ARQ; futuro espacio DRO. COMP, Renderizado y Recorrido virtual aún no implementados.
- Rutas /mass, /render y /walkthrough conservadas. Las pestañas internas de Masa se conservan.

## Verificación
15/15 pruebas Node aprobadas en entorno de preparación. Scripts Vue verificados con node --check. Compilación Vue y revisión visual pendientes: faltan dependencias en caché y Node local es 22.16, no 24.
1. Inicio: revisar ambos logos y créditos.
2. Entrar a ARQ y Masa: revisar azul cielo, navegación, visor y apertura de un JSON de prueba local. Exportar los cambios antes de salir del laboratorio; no se añadió persistencia de pestañas ni estado transitorio.
3. Volver a ARQ y al inicio; abrir COMP y Acerca de. Verificar que los módulos pendientes no se presentan como implementados.
4. Comprobar vista con menú colapsado. Después de validar, revisar git status y registrar commit.

No se incluyen archivos arquitectónicos reales. No se cambia la etiqueta Git previa ni se despliega automáticamente. El aviso de autoría no acredita registro de derechos ni titularidad patrimonial institucional.
