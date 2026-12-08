# Hilos & Estilos — guía rápida

## 1. Personalizar
Edita **`js/config.js`**: WhatsApp, correo, Instagram/Facebook, dirección, horario.
Lo que dejes vacío no se muestra. Si pones WhatsApp aparece un botón flotante.

## 2. Formulario
- Con `endpointFormulario` (ej. Formspree) se envía directo.
  Si usas otro dominio, cámbialo en `connect-src` y `form-action` de la CSP de cada .html.
- Sin endpoint pero con `email`, abre el correo del cliente con el mensaje listo.
- Sin ninguno de los dos, muestra un error (no finge el envío).

## 3. Publicar
- Publicado en Vercel: https://hilosyestilossena.vercel.app/ (cada `git push` lo actualiza).
- Netlify / Cloudflare Pages: usa `_headers`. Apache/cPanel: usa `.htaccess`.
- SEO listo: `<title>`, meta descripción, Open Graph con URL absoluta, `canonical`,
  `sitemap.xml` y `robots.txt`. Si cambias el dominio, actualiza esas URL.

## 4. Analítica (Google Analytics 4 + Search Console)
1. En analytics.google.com crea una propiedad y un flujo web con la URL del sitio.
2. Copia el ID de medición (`G-...`) en `ga4` dentro de `js/config.js` y haz `git push`.
   `js/analytics.js` lo carga en las 4 páginas (la CSP ya permite los dominios de Google).
3. Revisa Informes → Tiempo real. Eventos que se registran solos:
   `generate_lead` (formulario enviado), `clic_whatsapp`, `clic_correo`, `clic_red_social`.
4. En Search Console agrega la propiedad "Prefijo de la URL", pega la etiqueta
   `google-site-verification` donde indica el comentario en `index.html`, publica,
   verifica y envía `sitemap.xml`.

## 5. Fotos
Reemplaza `assetes/imagenes/maniqui.jpg` y `maquina.jpg` por fotos propias (son de stock).
