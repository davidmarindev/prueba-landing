# CoderHub Academy · Propuesta de landing

Sitio estático en español construido con HTML, CSS y JavaScript. Presenta la ruta Software Developer con IA, la metodología, la formación presencial y virtual, preguntas frecuentes y contacto. Todos los recursos de la interfaz se sirven desde esta carpeta.

## Ejecutar

Abre una terminal en esta carpeta y ejecuta:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

En Windows, usa `py -3 -m http.server 8000 --bind 127.0.0.1`. Abre [http://127.0.0.1:8000](http://127.0.0.1:8000). También puedes abrir `index.html` directamente si el navegador permite los recursos locales. Detén el servidor con Ctrl+C.

## Contacto y contenido

- `config.js` contiene `whatsappNumber` (prefijo internacional seguido del número, solo dígitos) y `whatsappMessage`. El número por defecto corresponde a la web institucional.
- El formulario valida los campos, muestra confirmación y limpia la entrada. No hace solicitudes de red ni persiste datos. El botón independiente de WhatsApp abre ese canal únicamente cuando se pulsa.
- Los niveles 2 y 3 figuran en preparación. El CTA de cada oferta permite preseleccionar el tema del formulario.
- El correo y el Instagram proceden de la [web institucional](https://www.coderhub.com.ve/). El perfil `@coderhub.academy` figura también en el kit de marca.

## Recursos visuales

`assets/codigo-en-cristal.webp` es una ilustración original generada con la herramienta de imágenes integrada y optimizada para la web. El encargo visual fue una escultura diagonal de vidrio violeta facetado acompañada por dos ángulos geométricos abiertos con bordes turquesa. La composición cuadrada usa un fondo azul oscuro, una retícula técnica en perspectiva, iluminación de estudio y partículas discretas. El recurso queda libre de texto, marcas e interfaz.

La familia Montserrat y JetBrains Mono se sirve localmente con sus licencias OFL. El logotipo horizontal blanco y el favicon provienen de los originales de CoderHub.

## Validación

Se probó en Chrome con servidor local a 1440, 768, 390 y 320 píxeles de ancho. Se verificaron los enlaces internos, el menú responsive y Escape, el acordeón, la precarga del asunto, los campos obligatorios, el rechazo de texto compuesto solo de espacios y la confirmación del formulario. Las fuentes e imágenes cargaron sin errores ni solicitudes externas y la página se mantuvo dentro del viewport.

[Captura de escritorio](capturas/escritorio.png) · [Captura móvil](capturas/movil.png)

<details>
<summary>Prompt de la ilustración</summary>

Use case: stylized concept for a modern coding academy homepage. Create a single original high-end 3D editorial illustration for the right half of a dark web hero. A monumental levitating diagonal slash built from translucent faceted violet glass, surrounded by two separate thin open geometric angle-bracket structures in clear dark glass with subtle cyan edge lighting. Abstract sculpture suggesting code, growth and building, theatrically photographed at a slight oblique angle. A fine perspective technical grid and scattered restrained bits of luminous dust behind the object, dark midnight background exactly in the family of #0B0430 with smooth almost-black violet corners. Saturated #6440FB as the primary light, #16C8BE accents. Use glossy realistic material, sculptural lighting, and strong readable geometry at small size. Square composition, artwork centered with comfortable framing and empty outer edges. No copy, no typography, no watermark, no company logo, no extra objects, no dashboard UI. This will be a locally stored illustration behind no text.

</details>
