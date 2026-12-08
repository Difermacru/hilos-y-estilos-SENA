/* ==========================================================
   HILOS & ESTILOS — Google Analytics 4
   Se activa solo si hay un ID de medición en js/config.js (ga4: "G-XXXXXXXXXX").
   Va en un archivo aparte porque la CSP del sitio no permite scripts en línea.
   ========================================================== */
(function () {
    "use strict"; // modo estricto

    const CFG = window.SITIO_CONFIG || {}; // configuración del sitio
    const ID = String(CFG.ga4 || "").trim(); // ID de medición de GA4

    // Función vacía por defecto: así el resto del sitio puede llamar a registrarEvento sin errores
    window.registrarEvento = function () {};

    // Si el ID no tiene el formato de GA4 (G-XXXXXXX), no cargamos nada
    if (!/^G-[A-Z0-9]+$/.test(ID)) return;

    // Cola de datos que usa Google (se crea antes de cargar la librería)
    window.dataLayer = window.dataLayer || [];
    // Función gtag estándar: guarda cada llamada en la cola
    window.gtag = function () { window.dataLayer.push(arguments); };

    window.gtag("js", new Date()); // marca el inicio de la medición
    window.gtag("config", ID); // registra la visita a la página (page_view)

    // Carga la librería oficial de Google de forma asíncrona (no frena la página)
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ID);
    document.head.appendChild(s);

    // Permite registrar eventos propios desde script.js (ej. cotización enviada)
    window.registrarEvento = function (nombre, parametros) {
        window.gtag("event", nombre, parametros || {});
    };

    // Registra los clics a WhatsApp, correo y redes sociales (enlaces creados después también)
    document.addEventListener("click", function (e) {
        const enlace = e.target.closest ? e.target.closest("a") : null; // enlace clicado
        if (!enlace) return;
        const href = enlace.getAttribute("href") || "";
        if (href.indexOf("https://wa.me/") === 0) {
            window.registrarEvento("clic_whatsapp"); // contacto por WhatsApp
        } else if (href.indexOf("mailto:") === 0) {
            window.registrarEvento("clic_correo"); // contacto por correo
        } else if (/instagram\.com|facebook\.com/.test(href)) {
            window.registrarEvento("clic_red_social", { red: href.indexOf("instagram") > -1 ? "instagram" : "facebook" });
        }
    });
})();
