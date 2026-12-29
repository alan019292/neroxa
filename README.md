# NEXORA DIGITAL STUDIO

Sitio oficial en HTML5, CSS3 y JavaScript puro. Sin base de datos, APIs de pago ni instalación.

## Arquitectura

```
nexora/
├── index.html          Página principal (todas las secciones)
├── style.css           Estilos; los colores de marca están al inicio
├── script.js           Menú, WhatsApp, formularios y filtros
├── README.md
├── assets/
│   ├── logo.svg
│   ├── favicon.svg
│   └── images/         Capturas optimizadas e imagen para redes
└── demos/              Tres proyectos conceptuales
    ├── restaurante.html
    ├── boutique.html
    ├── servicios.html
    └── demo.css
```

## Probar en tu computadora

Descomprime el ZIP y abre `index.html`. Opcional, con Python: `python -m http.server 8000` dentro de `nexora` y abre http://localhost:8000.

## Publicar en GitHub Pages

1. Crea una cuenta en https://github.com.
2. Toca **+** > **New repository**. Nombre: `nexora`. Elige **Public** y crea el repositorio.
3. En el repositorio, entra a **uploading an existing file** (o **Add file** > **Upload files**).
4. Desde una computadora, arrastra **el contenido** de la carpeta `nexora` (no la carpeta). `index.html` debe quedar en la raíz.
5. Confirma con **Commit changes**.
6. Ve a **Settings** > **Pages**. En **Source** elige **Deploy from a branch**; rama `main`, carpeta `/ (root)`, y **Save**.
7. Espera unos minutos. Tu dirección será `https://TU-USUARIO.github.io/nexora/`.

GitHub Pages limita su uso como alojamiento gratuito para operar comercio electrónico o software como servicio. Sirve para presentar la agencia; para tiendas de clientes revisa sus condiciones u otro proveedor.

## Después de publicar (SEO)

En `index.html`:

- Cambia `og:image` a `https://TU-USUARIO.github.io/nexora/assets/images/redes.jpg`.
- Agrega en `<head>`: `<link rel="canonical" href="https://TU-USUARIO.github.io/nexora/">`
- Registra la dirección en Google Search Console.

Las demostraciones tienen `noindex` para que los negocios ficticios no salgan en buscadores.

## Cambiar datos

- **WhatsApp:** `script.js`, constante `WHATSAPP`. El número visible está en `index.html` (contacto y datos estructurados).
- **Precios:** `index.html`, sección `planes`; también en las preguntas frecuentes y en los mensajes `data-wa`.

## Pendiente antes de captar clientes

- Publica un aviso de privacidad y enlázalo en el formulario.
- Define qué incluye cada plan (páginas, productos, cambios, tiempos) y entrégalo por escrito en cada cotización.
- Las imágenes de las demostraciones son ilustraciones. Si usas fotografías, que sean propias o con licencia, en formato WebP.
