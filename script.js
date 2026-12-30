/* ==========================================================================
   ALCOR MUEBLES S.A.S. · Lógica del sitio (JavaScript puro)
   Contenido:
     1. Configuración de WhatsApp
     2. Utilidades
     3. Header, tema claro/oscuro y navegación móvil
     4. Scrollspy, animaciones de aparición y año del footer
     5. Portafolio: filtros + lightbox
     6. Reproductores de video: solo reproducir/pausar y silenciar
     7. Historias: visor estilo Instagram
     8. Cotizador rápido → WhatsApp
   ========================================================================== */

(() => {
  "use strict";

  /* ========================================================================
     1. CONFIGURACIÓN DE WHATSAPP
     ------------------------------------------------------------------------
     Reemplaza el número por el de Alcor Muebles (formato internacional,
     sin "+", sin espacios ni guiones). Ejemplo: "573001234567".
     Todos los botones del sitio se actualizan desde esta constante.
     ======================================================================== */
  const WHATSAPP_NUMBER = "573017175563";

  const MEDIA_LIBRARY = [{"type":"image","src":"assets/img/2021-04-22_22-46-43_UTC_1.jpg","label":"2021-04-22_22-46-43_UTC_1"},{"type":"image","src":"assets/img/2021-04-22_22-46-43_UTC_2.jpg","label":"2021-04-22_22-46-43_UTC_2"},{"type":"image","src":"assets/img/2021-06-21_16-16-23_UTC_1.jpg","label":"2021-06-21_16-16-23_UTC_1"},{"type":"image","src":"assets/img/2021-06-21_16-16-23_UTC_2.jpg","label":"2021-06-21_16-16-23_UTC_2"},{"type":"image","src":"assets/img/2021-06-21_16-30-08_UTC_1.jpg","label":"2021-06-21_16-30-08_UTC_1"},{"type":"image","src":"assets/img/2021-06-21_16-30-08_UTC_2.jpg","label":"2021-06-21_16-30-08_UTC_2"},{"type":"image","src":"assets/img/2021-06-22_17-22-21_UTC.jpg","label":"2021-06-22_17-22-21_UTC"},{"type":"image","src":"assets/img/2021-06-22_17-28-52_UTC.jpg","label":"2021-06-22_17-28-52_UTC"},{"type":"image","src":"assets/img/2021-06-22_21-58-31_UTC_1.jpg","label":"2021-06-22_21-58-31_UTC_1"},{"type":"image","src":"assets/img/2021-06-22_21-58-31_UTC_2.jpg","label":"2021-06-22_21-58-31_UTC_2"},{"type":"image","src":"assets/img/2021-06-22_22-03-12_UTC_1.jpg","label":"2021-06-22_22-03-12_UTC_1"},{"type":"image","src":"assets/img/2021-06-22_22-03-12_UTC_2.jpg","label":"2021-06-22_22-03-12_UTC_2"},{"type":"image","src":"assets/img/2021-06-22_22-03-12_UTC_3.jpg","label":"2021-06-22_22-03-12_UTC_3"},{"type":"image","src":"assets/img/2021-09-23_00-51-50_UTC_1.jpg","label":"2021-09-23_00-51-50_UTC_1"},{"type":"image","src":"assets/img/2021-09-23_00-51-50_UTC_2.jpg","label":"2021-09-23_00-51-50_UTC_2"},{"type":"image","src":"assets/img/2021-09-23_00-51-50_UTC_3.jpg","label":"2021-09-23_00-51-50_UTC_3"},{"type":"image","src":"assets/img/2021-09-23_00-51-50_UTC_4.jpg","label":"2021-09-23_00-51-50_UTC_4"},{"type":"image","src":"assets/img/2021-10-18_20-39-46_UTC_1.jpg","label":"2021-10-18_20-39-46_UTC_1"},{"type":"image","src":"assets/img/2021-10-18_20-39-46_UTC_2.jpg","label":"2021-10-18_20-39-46_UTC_2"},{"type":"image","src":"assets/img/2021-10-18_20-39-46_UTC_3.jpg","label":"2021-10-18_20-39-46_UTC_3"},{"type":"image","src":"assets/img/2021-10-18_20-44-54_UTC_1.jpg","label":"2021-10-18_20-44-54_UTC_1"},{"type":"image","src":"assets/img/2021-10-18_20-44-54_UTC_2.jpg","label":"2021-10-18_20-44-54_UTC_2"},{"type":"image","src":"assets/img/2021-10-18_20-44-54_UTC_3.jpg","label":"2021-10-18_20-44-54_UTC_3"},{"type":"image","src":"assets/img/2021-10-18_20-55-22_UTC_1.jpg","label":"2021-10-18_20-55-22_UTC_1"},{"type":"image","src":"assets/img/2021-10-18_20-55-22_UTC_2.jpg","label":"2021-10-18_20-55-22_UTC_2"},{"type":"image","src":"assets/img/2021-10-18_20-55-22_UTC_3.jpg","label":"2021-10-18_20-55-22_UTC_3"},{"type":"image","src":"assets/img/2021-10-18_21-04-53_UTC_1.jpg","label":"2021-10-18_21-04-53_UTC_1"},{"type":"image","src":"assets/img/2021-10-18_21-04-53_UTC_2.jpg","label":"2021-10-18_21-04-53_UTC_2"},{"type":"image","src":"assets/img/2021-10-18_21-19-42_UTC_1.jpg","label":"2021-10-18_21-19-42_UTC_1"},{"type":"image","src":"assets/img/2021-10-18_21-19-42_UTC_2.jpg","label":"2021-10-18_21-19-42_UTC_2"},{"type":"image","src":"assets/img/2021-10-18_21-25-10_UTC_1.jpg","label":"2021-10-18_21-25-10_UTC_1"},{"type":"image","src":"assets/img/2021-10-18_21-25-10_UTC_2.jpg","label":"2021-10-18_21-25-10_UTC_2"},{"type":"image","src":"assets/img/2021-10-18_21-25-10_UTC_3.jpg","label":"2021-10-18_21-25-10_UTC_3"},{"type":"image","src":"assets/img/2021-10-18_21-28-53_UTC.jpg","label":"2021-10-18_21-28-53_UTC"},{"type":"image","src":"assets/img/2021-10-18_21-50-40_UTC.jpg","label":"2021-10-18_21-50-40_UTC"},{"type":"image","src":"assets/img/2021-10-18_22-25-41_UTC_1.jpg","label":"2021-10-18_22-25-41_UTC_1"},{"type":"image","src":"assets/img/2021-10-18_22-25-41_UTC_2.jpg","label":"2021-10-18_22-25-41_UTC_2"},{"type":"image","src":"assets/img/2021-10-18_22-25-41_UTC_3.jpg","label":"2021-10-18_22-25-41_UTC_3"},{"type":"image","src":"assets/img/2022-05-04_02-59-57_UTC.webp","label":"2022-05-04_02-59-57_UTC"},{"type":"image","src":"assets/img/2022-05-04_03-00-59_UTC.webp","label":"2022-05-04_03-00-59_UTC"},{"type":"image","src":"assets/img/2022-05-04_03-21-14_UTC.jpg","label":"2022-05-04_03-21-14_UTC"},{"type":"image","src":"assets/img/2022-05-04_03-25-28_UTC.webp","label":"2022-05-04_03-25-28_UTC"},{"type":"image","src":"assets/img/2022-05-04_03-51-48_UTC_1.webp","label":"2022-05-04_03-51-48_UTC_1"},{"type":"image","src":"assets/img/2022-05-04_03-51-48_UTC_2.webp","label":"2022-05-04_03-51-48_UTC_2"},{"type":"image","src":"assets/img/2022-05-04_03-51-48_UTC_3.webp","label":"2022-05-04_03-51-48_UTC_3"},{"type":"image","src":"assets/img/2022-05-04_03-51-48_UTC_4.webp","label":"2022-05-04_03-51-48_UTC_4"},{"type":"image","src":"assets/img/2022-05-04_03-51-48_UTC_5.webp","label":"2022-05-04_03-51-48_UTC_5"},{"type":"image","src":"assets/img/2022-05-04_03-51-48_UTC_6.webp","label":"2022-05-04_03-51-48_UTC_6"},{"type":"image","src":"assets/img/2022-05-06_19-59-47_UTC_1.webp","label":"2022-05-06_19-59-47_UTC_1"},{"type":"image","src":"assets/img/2022-05-06_19-59-47_UTC_2.webp","label":"2022-05-06_19-59-47_UTC_2"},{"type":"image","src":"assets/img/2022-05-13_21-48-56_UTC.jpg","label":"2022-05-13_21-48-56_UTC"},{"type":"image","src":"assets/img/2022-05-13_23-30-25_UTC_1.webp","label":"2022-05-13_23-30-25_UTC_1"},{"type":"image","src":"assets/img/2022-05-13_23-30-25_UTC_2.webp","label":"2022-05-13_23-30-25_UTC_2"},{"type":"image","src":"assets/img/2022-05-16_21-25-17_UTC.jpg","label":"2022-05-16_21-25-17_UTC"},{"type":"image","src":"assets/img/2022-05-19_17-39-11_UTC.webp","label":"2022-05-19_17-39-11_UTC"},{"type":"image","src":"assets/img/2022-05-19_18-06-27_UTC.webp","label":"2022-05-19_18-06-27_UTC"},{"type":"image","src":"assets/img/2022-05-19_21-58-37_UTC.jpg","label":"2022-05-19_21-58-37_UTC"},{"type":"image","src":"assets/img/2022-05-20_01-16-47_UTC.jpg","label":"2022-05-20_01-16-47_UTC"},{"type":"image","src":"assets/img/2022-05-21_01-10-25_UTC.jpg","label":"2022-05-21_01-10-25_UTC"},{"type":"image","src":"assets/img/2022-05-22_19-18-04_UTC.jpg","label":"2022-05-22_19-18-04_UTC"},{"type":"image","src":"assets/img/2022-05-22_19-25-24_UTC_1.jpg","label":"2022-05-22_19-25-24_UTC_1"},{"type":"image","src":"assets/img/2022-05-22_19-25-24_UTC_2.jpg","label":"2022-05-22_19-25-24_UTC_2"},{"type":"image","src":"assets/img/2022-05-28_02-15-11_UTC.jpg","label":"2022-05-28_02-15-11_UTC"},{"type":"image","src":"assets/img/2022-05-29_20-07-46_UTC.jpg","label":"2022-05-29_20-07-46_UTC"},{"type":"image","src":"assets/img/2022-05-30_18-50-57_UTC.jpg","label":"2022-05-30_18-50-57_UTC"},{"type":"image","src":"assets/img/2022-06-02_02-46-25_UTC.jpg","label":"2022-06-02_02-46-25_UTC"},{"type":"image","src":"assets/img/2022-06-02_02-57-40_UTC_1.webp","label":"2022-06-02_02-57-40_UTC_1"},{"type":"image","src":"assets/img/2022-06-02_02-57-40_UTC_2.webp","label":"2022-06-02_02-57-40_UTC_2"},{"type":"image","src":"assets/img/2022-06-02_02-57-40_UTC_3.webp","label":"2022-06-02_02-57-40_UTC_3"},{"type":"image","src":"assets/img/2022-06-02_03-31-56_UTC.jpg","label":"2022-06-02_03-31-56_UTC"},{"type":"image","src":"assets/img/2022-06-02_23-44-20_UTC.jpg","label":"2022-06-02_23-44-20_UTC"},{"type":"image","src":"assets/img/2022-06-10_17-24-57_UTC.jpg","label":"2022-06-10_17-24-57_UTC"},{"type":"image","src":"assets/img/2022-06-17_00-35-27_UTC.jpg","label":"2022-06-17_00-35-27_UTC"},{"type":"image","src":"assets/img/2022-06-23_23-35-11_UTC.jpg","label":"2022-06-23_23-35-11_UTC"},{"type":"image","src":"assets/img/2022-06-23_23-58-18_UTC.jpg","label":"2022-06-23_23-58-18_UTC"},{"type":"image","src":"assets/img/2022-07-05_00-14-33_UTC.jpg","label":"2022-07-05_00-14-33_UTC"},{"type":"image","src":"assets/img/2022-07-05_00-26-24_UTC.jpg","label":"2022-07-05_00-26-24_UTC"},{"type":"image","src":"assets/img/2022-07-08_20-47-07_UTC.webp","label":"2022-07-08_20-47-07_UTC"},{"type":"image","src":"assets/img/2022-08-07_00-53-29_UTC.jpg","label":"2022-08-07_00-53-29_UTC"},{"type":"image","src":"assets/img/2022-08-07_01-03-31_UTC.jpg","label":"2022-08-07_01-03-31_UTC"},{"type":"image","src":"assets/img/2022-08-18_22-30-52_UTC.jpg","label":"2022-08-18_22-30-52_UTC"},{"type":"image","src":"assets/img/2022-08-18_22-44-26_UTC.jpg","label":"2022-08-18_22-44-26_UTC"},{"type":"image","src":"assets/img/2022-08-21_22-23-23_UTC.jpg","label":"2022-08-21_22-23-23_UTC"},{"type":"image","src":"assets/img/2022-08-21_22-30-06_UTC_1.jpg","label":"2022-08-21_22-30-06_UTC_1"},{"type":"image","src":"assets/img/2022-08-21_22-30-06_UTC_2.jpg","label":"2022-08-21_22-30-06_UTC_2"},{"type":"image","src":"assets/img/2022-08-21_22-30-06_UTC_3.jpg","label":"2022-08-21_22-30-06_UTC_3"},{"type":"image","src":"assets/img/2022-08-21_22-30-06_UTC_4.jpg","label":"2022-08-21_22-30-06_UTC_4"},{"type":"image","src":"assets/img/2022-08-21_22-30-06_UTC_5.jpg","label":"2022-08-21_22-30-06_UTC_5"},{"type":"image","src":"assets/img/2022-10-12_15-57-12_UTC.jpg","label":"2022-10-12_15-57-12_UTC"},{"type":"image","src":"assets/img/2022-11-05_20-22-51_UTC_1.jpg","label":"2022-11-05_20-22-51_UTC_1"},{"type":"image","src":"assets/img/2022-11-05_20-22-51_UTC_2.jpg","label":"2022-11-05_20-22-51_UTC_2"},{"type":"image","src":"assets/img/2022-11-05_20-22-51_UTC_3.jpg","label":"2022-11-05_20-22-51_UTC_3"},{"type":"image","src":"assets/img/2022-11-05_20-22-51_UTC_4.jpg","label":"2022-11-05_20-22-51_UTC_4"},{"type":"image","src":"assets/img/2022-11-05_20-22-51_UTC_5.jpg","label":"2022-11-05_20-22-51_UTC_5"},{"type":"image","src":"assets/img/2022-11-05_20-22-51_UTC_6.jpg","label":"2022-11-05_20-22-51_UTC_6"},{"type":"image","src":"assets/img/2022-11-07_15-40-45_UTC.jpg","label":"2022-11-07_15-40-45_UTC"},{"type":"image","src":"assets/img/2022-11-07_15-58-44_UTC_1.jpg","label":"2022-11-07_15-58-44_UTC_1"},{"type":"image","src":"assets/img/2022-11-07_15-58-44_UTC_2.jpg","label":"2022-11-07_15-58-44_UTC_2"},{"type":"image","src":"assets/img/2022-11-07_15-58-44_UTC_3.jpg","label":"2022-11-07_15-58-44_UTC_3"},{"type":"image","src":"assets/img/2022-12-13_21-57-44_UTC.jpg","label":"2022-12-13_21-57-44_UTC"},{"type":"image","src":"assets/img/2023-01-03_03-47-48_UTC_1.jpg","label":"2023-01-03_03-47-48_UTC_1"},{"type":"image","src":"assets/img/2023-01-03_03-47-48_UTC_2.jpg","label":"2023-01-03_03-47-48_UTC_2"},{"type":"image","src":"assets/img/2023-01-03_03-47-48_UTC_3.jpg","label":"2023-01-03_03-47-48_UTC_3"},{"type":"image","src":"assets/img/2023-01-03_03-47-48_UTC_4.jpg","label":"2023-01-03_03-47-48_UTC_4"},{"type":"image","src":"assets/img/2023-01-03_03-47-48_UTC_5.jpg","label":"2023-01-03_03-47-48_UTC_5"},{"type":"image","src":"assets/img/2023-01-03_03-47-48_UTC_6.jpg","label":"2023-01-03_03-47-48_UTC_6"},{"type":"image","src":"assets/img/2023-01-03_20-08-05_UTC.jpg","label":"2023-01-03_20-08-05_UTC"},{"type":"image","src":"assets/img/2023-02-08_15-24-56_UTC.jpg","label":"2023-02-08_15-24-56_UTC"},{"type":"image","src":"assets/img/2023-06-17_03-03-22_UTC.jpg","label":"2023-06-17_03-03-22_UTC"},{"type":"image","src":"assets/img/2023-06-17_03-14-30_UTC_1.jpg","label":"2023-06-17_03-14-30_UTC_1"},{"type":"image","src":"assets/img/2023-06-17_03-14-30_UTC_2.jpg","label":"2023-06-17_03-14-30_UTC_2"},{"type":"image","src":"assets/img/2023-06-17_03-14-30_UTC_3.jpg","label":"2023-06-17_03-14-30_UTC_3"},{"type":"image","src":"assets/img/2023-06-17_03-14-30_UTC_4.jpg","label":"2023-06-17_03-14-30_UTC_4"},{"type":"image","src":"assets/img/2023-06-17_03-14-30_UTC_5.jpg","label":"2023-06-17_03-14-30_UTC_5"},{"type":"image","src":"assets/img/2023-06-17_03-14-30_UTC_6.jpg","label":"2023-06-17_03-14-30_UTC_6"},{"type":"image","src":"assets/img/2023-06-17_03-33-18_UTC.jpg","label":"2023-06-17_03-33-18_UTC"},{"type":"image","src":"assets/img/2023-07-26_15-36-52_UTC.jpg","label":"2023-07-26_15-36-52_UTC"},{"type":"image","src":"assets/img/2023-07-26_20-03-05_UTC_1.jpg","label":"2023-07-26_20-03-05_UTC_1"},{"type":"image","src":"assets/img/2023-07-26_20-03-05_UTC_2.jpg","label":"2023-07-26_20-03-05_UTC_2"},{"type":"image","src":"assets/img/2023-07-26_20-16-01_UTC_1.jpg","label":"2023-07-26_20-16-01_UTC_1"},{"type":"image","src":"assets/img/2023-07-26_20-16-01_UTC_2.jpg","label":"2023-07-26_20-16-01_UTC_2"},{"type":"image","src":"assets/img/2023-07-26_20-45-54_UTC.jpg","label":"2023-07-26_20-45-54_UTC"},{"type":"image","src":"assets/img/2023-08-21_15-37-44_UTC.jpg","label":"2023-08-21_15-37-44_UTC"},{"type":"image","src":"assets/img/2023-09-14_15-02-00_UTC_1.jpg","label":"2023-09-14_15-02-00_UTC_1"},{"type":"image","src":"assets/img/2023-09-14_15-02-00_UTC_2.jpg","label":"2023-09-14_15-02-00_UTC_2"},{"type":"image","src":"assets/img/2023-09-14_15-02-00_UTC_3.jpg","label":"2023-09-14_15-02-00_UTC_3"},{"type":"image","src":"assets/img/2023-09-14_15-48-10_UTC.jpg","label":"2023-09-14_15-48-10_UTC"},{"type":"image","src":"assets/img/2023-12-06_18-58-00_UTC.jpg","label":"2023-12-06_18-58-00_UTC"},{"type":"image","src":"assets/img/2024-05-30_00-21-44_UTC.jpg","label":"2024-05-30_00-21-44_UTC"},{"type":"image","src":"assets/img/2024-05-30_00-30-46_UTC_1.jpg","label":"2024-05-30_00-30-46_UTC_1"},{"type":"image","src":"assets/img/2024-05-30_00-30-46_UTC_2.jpg","label":"2024-05-30_00-30-46_UTC_2"},{"type":"image","src":"assets/img/2024-05-30_00-30-46_UTC_3.jpg","label":"2024-05-30_00-30-46_UTC_3"},{"type":"image","src":"assets/img/2024-06-03_15-55-37_UTC.jpg","label":"2024-06-03_15-55-37_UTC"},{"type":"image","src":"assets/img/2024-06-13_14-09-50_UTC.jpg","label":"2024-06-13_14-09-50_UTC"},{"type":"image","src":"assets/img/2024-06-13_14-29-33_UTC.jpg","label":"2024-06-13_14-29-33_UTC"},{"type":"image","src":"assets/img/2024-06-13_14-50-16_UTC.jpg","label":"2024-06-13_14-50-16_UTC"},{"type":"image","src":"assets/img/2024-06-13_16-25-28_UTC.jpg","label":"2024-06-13_16-25-28_UTC"},{"type":"image","src":"assets/img/2024-06-21_15-22-09_UTC_1.jpg","label":"2024-06-21_15-22-09_UTC_1"},{"type":"image","src":"assets/img/2024-06-21_15-22-09_UTC_2.jpg","label":"2024-06-21_15-22-09_UTC_2"},{"type":"image","src":"assets/img/2024-06-21_15-22-09_UTC_3.jpg","label":"2024-06-21_15-22-09_UTC_3"},{"type":"image","src":"assets/img/2024-06-21_15-22-09_UTC_4.jpg","label":"2024-06-21_15-22-09_UTC_4"},{"type":"image","src":"assets/img/2024-06-21_15-22-09_UTC_5.jpg","label":"2024-06-21_15-22-09_UTC_5"},{"type":"image","src":"assets/img/2024-06-21_15-22-09_UTC_6.jpg","label":"2024-06-21_15-22-09_UTC_6"},{"type":"image","src":"assets/img/2025-03-26_14-07-24_UTC.jpg","label":"2025-03-26_14-07-24_UTC"},{"type":"image","src":"assets/img/2025-03-26_14-23-59_UTC.jpg","label":"2025-03-26_14-23-59_UTC"},{"type":"image","src":"assets/img/2025-03-26_16-21-17_UTC.jpg","label":"2025-03-26_16-21-17_UTC"},{"type":"image","src":"assets/img/2025-06-02_14-28-55_UTC.jpg","label":"2025-06-02_14-28-55_UTC"},{"type":"image","src":"assets/img/2026-03-13_02-11-02_UTC_profile_pic.jpg","label":"2026-03-13_02-11-02_UTC_profile_pic"},{"type":"image","src":"assets/img/cotizar-proyecto.jpg","label":"cotizar-proyecto"},{"type":"image","src":"assets/img/hero-alcor.jpg","label":"hero-alcor"},{"type":"image","src":"assets/img/icon2.png","label":"icon2"},{"type":"image","src":"assets/img/og-alcor.jpg","label":"og-alcor"},{"type":"image","src":"assets/img/porque-alcor.jpg","label":"porque-alcor"},{"type":"image","src":"assets/img/proyecto-centro-tv-madera.jpg","label":"proyecto-centro-tv-madera"},{"type":"image","src":"assets/img/proyecto-closet-esquinero.jpg","label":"proyecto-closet-esquinero"},{"type":"image","src":"assets/img/proyecto-cocina-barra.jpg","label":"proyecto-cocina-barra"},{"type":"image","src":"assets/img/proyecto-cocina-blanca.jpg","label":"proyecto-cocina-blanca"},{"type":"image","src":"assets/img/proyecto-cocina-gris.jpg","label":"proyecto-cocina-gris"},{"type":"image","src":"assets/img/proyecto-estudio-madera.jpg","label":"proyecto-estudio-madera"},{"type":"image","src":"assets/img/proyecto-muro-tv-lamas.jpg","label":"proyecto-muro-tv-lamas"},{"type":"image","src":"assets/img/proyecto-muro-tv-marmol.jpg","label":"proyecto-muro-tv-marmol"},{"type":"image","src":"assets/img/proyecto-vanitorio-doble.jpg","label":"proyecto-vanitorio-doble"},{"type":"image","src":"assets/img/proyecto-vanitorio-luz.jpg","label":"proyecto-vanitorio-luz"},{"type":"image","src":"assets/img/proyecto-vestier-espejo.jpg","label":"proyecto-vestier-espejo"},{"type":"image","src":"assets/img/proyecto-vestier-madera.jpg","label":"proyecto-vestier-madera"},{"type":"image","src":"assets/img/video-01.jpg","label":"video-01"},{"type":"image","src":"assets/img/video-02.jpg","label":"video-02"},{"type":"image","src":"assets/img/video-03.jpg","label":"video-03"},{"type":"image","src":"assets/img/video-04.jpg","label":"video-04"},{"type":"video","src":"assets/vid/2022-05-04_03-21-14_UTC.mp4","label":"2022-05-04_03-21-14_UTC"},{"type":"video","src":"assets/vid/2022-05-13_21-48-56_UTC.mp4","label":"2022-05-13_21-48-56_UTC"},{"type":"video","src":"assets/vid/2022-05-20_01-16-47_UTC.mp4","label":"2022-05-20_01-16-47_UTC"},{"type":"video","src":"assets/vid/2022-05-21_01-10-25_UTC.mp4","label":"2022-05-21_01-10-25_UTC"},{"type":"video","src":"assets/vid/2022-05-22_19-18-04_UTC.mp4","label":"2022-05-22_19-18-04_UTC"},{"type":"video","src":"assets/vid/2022-05-29_20-07-46_UTC.mp4","label":"2022-05-29_20-07-46_UTC"},{"type":"video","src":"assets/vid/2022-05-30_18-50-57_UTC.mp4","label":"2022-05-30_18-50-57_UTC"},{"type":"video","src":"assets/vid/2022-06-02_02-46-25_UTC.mp4","label":"2022-06-02_02-46-25_UTC"},{"type":"video","src":"assets/vid/2022-06-02_03-31-56_UTC.mp4","label":"2022-06-02_03-31-56_UTC"},{"type":"video","src":"assets/vid/2022-06-02_23-44-20_UTC.mp4","label":"2022-06-02_23-44-20_UTC"},{"type":"video","src":"assets/vid/2022-06-10_17-24-57_UTC.mp4","label":"2022-06-10_17-24-57_UTC"},{"type":"video","src":"assets/vid/2022-06-17_00-35-27_UTC.mp4","label":"2022-06-17_00-35-27_UTC"},{"type":"video","src":"assets/vid/2022-06-23_23-35-11_UTC.mp4","label":"2022-06-23_23-35-11_UTC"},{"type":"video","src":"assets/vid/2022-08-07_00-53-29_UTC.mp4","label":"2022-08-07_00-53-29_UTC"},{"type":"video","src":"assets/vid/2022-08-07_01-03-31_UTC.mp4","label":"2022-08-07_01-03-31_UTC"},{"type":"video","src":"assets/vid/2022-08-18_22-30-52_UTC.mp4","label":"2022-08-18_22-30-52_UTC"},{"type":"video","src":"assets/vid/2022-08-18_22-44-26_UTC.mp4","label":"2022-08-18_22-44-26_UTC"},{"type":"video","src":"assets/vid/2022-08-21_22-23-23_UTC.mp4","label":"2022-08-21_22-23-23_UTC"},{"type":"video","src":"assets/vid/2022-10-12_15-57-12_UTC.mp4","label":"2022-10-12_15-57-12_UTC"},{"type":"video","src":"assets/vid/2022-11-07_15-40-45_UTC.mp4","label":"2022-11-07_15-40-45_UTC"},{"type":"video","src":"assets/vid/2022-12-13_21-57-44_UTC.mp4","label":"2022-12-13_21-57-44_UTC"},{"type":"video","src":"assets/vid/2023-01-03_20-08-05_UTC.mp4","label":"2023-01-03_20-08-05_UTC"},{"type":"video","src":"assets/vid/2023-02-08_15-24-56_UTC.mp4","label":"2023-02-08_15-24-56_UTC"},{"type":"video","src":"assets/vid/2023-06-17_03-03-22_UTC.mp4","label":"2023-06-17_03-03-22_UTC"},{"type":"video","src":"assets/vid/2023-06-17_03-33-18_UTC.mp4","label":"2023-06-17_03-33-18_UTC"},{"type":"video","src":"assets/vid/2023-07-26_15-36-52_UTC.mp4","label":"2023-07-26_15-36-52_UTC"},{"type":"video","src":"assets/vid/2023-07-26_20-45-54_UTC.mp4","label":"2023-07-26_20-45-54_UTC"},{"type":"video","src":"assets/vid/2023-08-21_15-37-44_UTC.mp4","label":"2023-08-21_15-37-44_UTC"},{"type":"video","src":"assets/vid/2023-09-14_15-02-00_UTC_3.mp4","label":"2023-09-14_15-02-00_UTC_3"},{"type":"video","src":"assets/vid/2023-09-14_15-48-10_UTC.mp4","label":"2023-09-14_15-48-10_UTC"},{"type":"video","src":"assets/vid/2023-12-06_18-58-00_UTC.mp4","label":"2023-12-06_18-58-00_UTC"},{"type":"video","src":"assets/vid/2024-05-30_00-21-44_UTC.mp4","label":"2024-05-30_00-21-44_UTC"},{"type":"video","src":"assets/vid/2024-06-03_15-55-37_UTC.mp4","label":"2024-06-03_15-55-37_UTC"},{"type":"video","src":"assets/vid/2024-06-13_14-09-50_UTC.mp4","label":"2024-06-13_14-09-50_UTC"},{"type":"video","src":"assets/vid/2024-06-13_14-29-33_UTC.mp4","label":"2024-06-13_14-29-33_UTC"},{"type":"video","src":"assets/vid/2024-06-13_14-50-16_UTC.mp4","label":"2024-06-13_14-50-16_UTC"},{"type":"video","src":"assets/vid/2025-03-26_14-07-24_UTC.mp4","label":"2025-03-26_14-07-24_UTC"},{"type":"video","src":"assets/vid/2025-03-26_16-21-17_UTC.mp4","label":"2025-03-26_16-21-17_UTC"},{"type":"video","src":"assets/vid/2025-06-02_14-28-55_UTC.mp4","label":"2025-06-02_14-28-55_UTC"}];

  const DEFAULT_WA_MESSAGE =
    "Hola, Alcor Muebles. Vi su página web y quiero información sobre muebles a la medida.";

  const PREFERS_REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Historias: cada categoría agrupa sus imágenes y videos en orden. */
  const STORIES = [
    {
      "id": "muebles-tv",
      "name": "Muebles TV",
      "cover": "assets/historias/portada-muebles-tv.jpg",
      "items": [
        {
          "type": "video",
          "src": "assets/historias/muebles-tv/item-01.mp4"
        },
        {
          "type": "image",
          "src": "assets/historias/muebles-tv/item-02.jpg"
        },
        {
          "type": "video",
          "src": "assets/historias/muebles-tv/item-03.mp4"
        }
      ]
    },
    {
      "id": "closet",
      "name": "Clóset",
      "cover": "assets/historias/portada-closet.jpg",
      "items": [
        {
          "type": "image",
          "src": "assets/historias/closet/item-01.webp"
        },
        {
          "type": "image",
          "src": "assets/historias/closet/item-02.webp"
        },
        {
          "type": "image",
          "src": "assets/historias/closet/item-03.webp"
        },
        {
          "type": "image",
          "src": "assets/historias/closet/item-04.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/closet/item-05.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/closet/item-06.jpg"
        }
      ]
    },
    {
      "id": "cocina",
      "name": "Cocina",
      "cover": "assets/historias/portada-cocina.jpg",
      "items": [
        {
          "type": "image",
          "src": "assets/historias/cocina/item-01.jpg"
        },
        {
          "type": "video",
          "src": "assets/historias/cocina/item-02.mp4"
        },
        {
          "type": "image",
          "src": "assets/historias/cocina/item-03.webp"
        },
        {
          "type": "video",
          "src": "assets/historias/cocina/item-04.mp4"
        },
        {
          "type": "video",
          "src": "assets/historias/cocina/item-05.mp4"
        },
        {
          "type": "video",
          "src": "assets/historias/cocina/item-06.mp4"
        },
        {
          "type": "image",
          "src": "assets/historias/cocina/item-07.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/cocina/item-08.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/cocina/item-09.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/cocina/item-10.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/cocina/item-11.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/cocina/item-12.jpg"
        }
      ]
    },
    {
      "id": "oficinas",
      "name": "Oficinas",
      "cover": "assets/historias/portada-oficinas.jpg",
      "items": [
        {
          "type": "video",
          "src": "assets/historias/oficinas/item-01.mp4"
        }
      ]
    },
    {
      "id": "disenos",
      "name": "Diseños",
      "cover": "assets/historias/portada-disenos.jpg",
      "items": [
        {
          "type": "image",
          "src": "assets/historias/disenos/item-01.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-02.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-03.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-04.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-05.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-06.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-07.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-08.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-09.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-10.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-11.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-12.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-13.jpg"
        },
        {
          "type": "image",
          "src": "assets/historias/disenos/item-14.jpg"
        }
      ]
    }
  ];

  /* ========================================================================
     2. UTILIDADES
     ======================================================================== */
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
  const padTwo = (value) => String(value).padStart(2, "0");

  /** Limpia el número y arma el enlace oficial de WhatsApp con el mensaje codificado. */
  function buildWhatsAppUrl(message = DEFAULT_WA_MESSAGE) {
    const digits = String(WHATSAPP_NUMBER).replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
  }

  /** Da formato legible al número: 573001234567 → +57 300 123 4567 */
  function formatWhatsAppDisplay() {
    const digits = String(WHATSAPP_NUMBER).replace(/\D/g, "");
    if (digits.length === 12 && digits.startsWith("57")) {
      return `+57 ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
    }
    return `+${digits}`;
  }

  /** Abre un enlace externo en una pestaña nueva sin perder la página actual. */
  function openExternalUrl(url) {
    const link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  /* ========================================================================
     3. TEMA CLARO / OSCURO
     ------------------------------------------------------------------------
     El <head> fija data-theme antes del primer pintado para evitar parpadeos.
     Aquí se sincroniza el botón, el color de barra del navegador, la
     preferencia del sistema y otras pestañas abiertas.
     ======================================================================== */
  const THEME_STORAGE_KEY = "alcor-theme";
  const THEME_COLORS = { light: "#f8f5ef", dark: "#0d1714" };

  function getStoredTheme() {
    try {
      const value = window.localStorage.getItem(THEME_STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (error) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      // Sin almacenamiento disponible: el tema solo dura esta visita.
    }
  }

  function initThemeToggle() {
    const root = document.documentElement;
    const toggle = $("[data-theme-toggle]");
    const themeColorMeta = $('meta[name="theme-color"]');
    const systemDark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

    const applyTheme = (theme, { persist = false } = {}) => {
      const next = theme === "dark" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      if (themeColorMeta) themeColorMeta.setAttribute("content", THEME_COLORS[next]);
      if (persist) storeTheme(next);

      if (toggle) {
        const label = next === "dark" ? "Activar modo claro" : "Activar modo oscuro";
        toggle.setAttribute("aria-label", label);
        toggle.setAttribute("title", label);
      }
    };

    applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

    if (toggle) {
      toggle.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next, { persist: true });
      });
    }

    // Si la persona aún no elige manualmente, se respeta el cambio del sistema.
    if (systemDark) {
      const handleSystemChange = (event) => {
        if (getStoredTheme()) return;
        applyTheme(event.matches ? "dark" : "light");
      };

      if (typeof systemDark.addEventListener === "function") {
        systemDark.addEventListener("change", handleSystemChange);
      } else if (typeof systemDark.addListener === "function") {
        systemDark.addListener(handleSystemChange);
      }
    }

    // Mantiene sincronizadas otras pestañas del mismo sitio.
    window.addEventListener("storage", (event) => {
      if (event.key !== THEME_STORAGE_KEY) return;
      if (event.newValue === "light" || event.newValue === "dark") {
        applyTheme(event.newValue);
      } else {
        applyTheme(systemDark && systemDark.matches ? "dark" : "light");
      }
    });
  }

  /* ========================================================================
     3b. HEADER, PROGRESO DE LECTURA Y NAVEGACIÓN MÓVIL
     ======================================================================== */
  function initHeaderScroll() {
    const header = $(".site-header");
    const progressBar = $("[data-scroll-progress]");
    const hero = $(".hero");
    const waFloat = $(".wa-float");
    if (!header) return;

    let ticking = false;

    const update = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      header.classList.toggle("is-scrolled", scrollY > 24);

      // El botón flotante de WhatsApp aparece cuando el hero ya casi no se ve,
      // así nunca tapa las cifras ni los botones principales en móvil y tablet.
      if (waFloat && hero) {
        const heroBottom = hero.getBoundingClientRect().bottom;
        waFloat.classList.toggle("is-active", heroBottom < window.innerHeight * 0.82);
      }

      if (progressBar) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;
        progressBar.style.transform = `scaleX(${progress})`;
      }

      ticking = false;
    };

    const requestUpdate = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();
  }

  /** Oculta el botón flotante mientras la sección de videos está en pantalla
      para que nunca tape los controles de reproducción ni el silencio. */
  function initFloatingWhatsAppGuard() {
    const waFloat = $(".wa-float");
    const videosSection = $("#videos");
    if (!waFloat || !videosSection || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          waFloat.classList.toggle("is-suppressed", entry.isIntersecting);
        });
      },
      { threshold: 0 }
    );

    observer.observe(videosSection);
  }

  function initMobileNav() {
    const nav = $("#primary-nav");
    const toggle = $(".nav-toggle");
    const backdrop = $(".nav-backdrop");
    if (!nav || !toggle || !backdrop) return;

    const body = document.body;
    const desktopQuery = window.matchMedia("(min-width: 961px)");
    const focusableSelector = 'a[href], button:not([disabled])';
    let isOpen = false;

    const isVisible = (element) => {
      if (element.getClientRects().length === 0) return false;
      return window.getComputedStyle(element).visibility !== "hidden";
    };

    const getFocusable = () => [toggle, ...$$(focusableSelector, nav)].filter(isVisible);

    const syncInert = () => {
      if (desktopQuery.matches || isOpen) {
        nav.removeAttribute("inert");
      } else {
        nav.setAttribute("inert", "");
      }
    };

    const openNav = () => {
      if (desktopQuery.matches || isOpen) return;
      isOpen = true;
      body.classList.add("nav-open");
      nav.classList.add("is-open");
      backdrop.classList.add("is-visible");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Cerrar menú");
      syncInert();

      const firstLink = $("a[href]", nav);
      if (firstLink) {
        window.setTimeout(() => firstLink.focus({ preventScroll: true }), 140);
      }
    };

    const closeNav = ({ returnFocus = true } = {}) => {
      if (!isOpen) return;
      isOpen = false;
      body.classList.remove("nav-open");
      nav.classList.remove("is-open");
      backdrop.classList.remove("is-visible");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      syncInert();
      if (returnFocus) toggle.focus({ preventScroll: true });
    };

    toggle.addEventListener("click", () => {
      if (isOpen) closeNav();
      else openNav();
    });

    backdrop.addEventListener("click", () => closeNav());

    // Al elegir un enlace, se cierra el panel y el navegador hace el scroll suave.
    nav.addEventListener("click", (event) => {
      if (event.target.closest("a[href]")) closeNav({ returnFocus: false });
    });

    // Escape cierra y Tab mantiene el foco dentro del menú abierto.
    document.addEventListener("keydown", (event) => {
      if (!isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeNav();
        return;
      }

      if (event.key === "Tab") {
        // Ciclo completo: botón de menú → enlaces del panel → botón de menú.
        const focusables = getFocusable();
        if (!focusables.length) return;

        const currentIndex = focusables.indexOf(document.activeElement);
        const step = event.shiftKey ? -1 : 1;
        const nextIndex =
          currentIndex === -1
            ? event.shiftKey
              ? focusables.length - 1
              : 0
            : (currentIndex + step + focusables.length) % focusables.length;

        event.preventDefault();
        focusables[nextIndex].focus();
      }
    });

    // Si se pasa a escritorio, se restablece el menú.
    const handleBreakpoint = () => {
      if (desktopQuery.matches) {
        if (isOpen) {
          isOpen = false;
          body.classList.remove("nav-open");
          nav.classList.remove("is-open");
          backdrop.classList.remove("is-visible");
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Abrir menú");
        }
        nav.removeAttribute("inert");
      } else {
        syncInert();
      }
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", handleBreakpoint);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(handleBreakpoint);
    }

    handleBreakpoint();
  }

  function initScrollSpy() {
    const links = $$(".nav__link");
    if (!links.length) return;

    const sections = links
      .map((link) => {
        const href = link.getAttribute("href") || "";
        return href.startsWith("#") ? document.getElementById(href.slice(1)) : null;
      })
      .filter(Boolean);

    const setActive = (id) => {
      links.forEach((link) => {
        const isActive = link.getAttribute("href") === `#${id}`;
        link.classList.toggle("is-active", isActive);
        if (isActive) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    if (!sections.length || !("IntersectionObserver" in window)) {
      setActive("inicio");
      return;
    }

    // Una franja fina en el centro de la pantalla detecta la sección visible.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-38% 0px -56% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ========================================================================
     3.1 ANIMACIONES DE APARICIÓN, ENLACES WHATSAPP Y AÑO ACTUAL
     ======================================================================== */
  function initReveal() {
    const items = $$(".reveal");
    if (!items.length) return;

    if (PREFERS_REDUCED_MOTION || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -7% 0px" }
    );

    items.forEach((item) => observer.observe(item));
  }

  function initWhatsAppLinks() {
    // Actualiza TODOS los enlaces [data-wa] con el número y mensaje configurados.
    $$("[data-wa]").forEach((link) => {
      const message = link.dataset.waMessage || DEFAULT_WA_MESSAGE;
      link.href = buildWhatsAppUrl(message);
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    });

    $$("[data-whatsapp-display]").forEach((element) => {
      element.textContent = formatWhatsAppDisplay();
    });
  }

  function initCurrentYear() {
    const yearElement = $("#current-year");
    if (yearElement) yearElement.textContent = String(new Date().getFullYear());
  }

  /* ========================================================================
     4b. GALERÍA COMPLETA DE FOTOS Y VIDEOS
     ======================================================================== */
  function initMediaLibrary() {
    const grid = $("#media-library-grid");
    if (!grid || !MEDIA_LIBRARY.length) return;

    const filters = $$('[data-media-filter]');
    const status = $("#media-library-status");

    /*
     * Las fotos reales vienen con fecha y, cuando pertenecen al mismo trabajo,
     * terminan en _1, _2, _3...  La galería debe mostrar el trabajo como una
     * sola tarjeta, no cada archivo por separado.
     */
    const datedMedia = MEDIA_LIBRARY.filter((item) =>
      /^\d{4}-\d{2}-\d{2}_\d{2}-\d{2}-\d{2}_UTC(?:_\d+)?$/i.test(item.label),
    );
    const groups = new Map();

    datedMedia.forEach((item) => {
      const groupKey = item.label.replace(/_\d+$/i, "");
      if (!groups.has(groupKey)) groups.set(groupKey, []);
      groups.get(groupKey).push(item);
    });

    const groupedMedia = [...groups.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, items], index) => ({
        key,
        index: index + 1,
        items,
        types: new Set(items.map((item) => item.type)),
        cover: items.find((item) => item.type === "image") || items[0],
      }));

    const render = (filter = "all") => {
      const items = groupedMedia.filter((group) => filter === "all" || group.types.has(filter));
      const fragment = document.createDocumentFragment();

      grid.replaceChildren();
      items.forEach((group) => {
        const card = document.createElement("article");
        card.className = "media-library__card";

        const media = document.createElement("div");
        media.className = "media-library__media";

        if (group.cover.type === "video") {
          const video = document.createElement("video");
          video.muted = true;
          video.playsInline = true;
          video.preload = "none";
          video.src = group.cover.src;
          video.setAttribute("aria-label", `Video del proyecto ${group.index}`);
          media.append(video);
        } else {
          const image = document.createElement("img");
          image.src = group.cover.src;
          image.alt = `Proyecto realizado por Alcor Muebles ${group.index}`;
          image.loading = "lazy";
          image.decoding = "async";
          media.append(image);
        }

        const caption = document.createElement("div");
        caption.className = "media-library__caption";
        const type = document.createElement("span");
        type.className = "media-library__type";
        const photoCount = group.items.filter((item) => item.type === "image").length;
        const videoCount = group.items.filter((item) => item.type === "video").length;
        type.textContent = `Proyecto ${String(group.index).padStart(2, "0")}`;
        const summary = [];
        if (photoCount) summary.push(`${photoCount} ${photoCount === 1 ? "foto" : "fotos"}`);
        if (videoCount) summary.push(`${videoCount} ${videoCount === 1 ? "video" : "videos"}`);
        caption.append(type, summary.join(" · "));
        card.append(media, caption);
        fragment.append(card);
      });

      grid.append(fragment);
      if (status) {
        const label = filter === "all" ? "proyectos" : filter === "video" ? "proyectos con video" : "proyectos con fotos";
        status.textContent = `${items.length} ${label}.`;
      }
    };

    filters.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.mediaFilter || "all";
        filters.forEach((item) => {
          const active = item === button;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-pressed", String(active));
        });
        render(filter);
      });
    });

    render();
  }

  /* ========================================================================
     4. PORTAFOLIO: FILTROS + LIGHTBOX
     ======================================================================== */
  function initPortfolio() {
    const grid = $("#projects-grid");
    if (!grid) return;

    const cards = $$(".project-card", grid);
    const filterButtons = $$(".filter");
    const statusElement = $("#projects-status");
    if (!cards.length) return;

    const CATEGORY_NAMES = {
      cocinas: "Cocinas Integrales",
      closets: "Clósets y Vestiers",
      tv: "Centros de TV",
      banos: "Baños y Estudios",
    };

    const projectMessage = (title) =>
      `Hola, Alcor Muebles. Me interesa un proyecto como «${title}» que vi en su portafolio. ¿Podemos hablar?`;

    // Rellena suavemente los laterales del marco 4:3 sin deformar la foto o el video.
    cards.forEach((card) => {
      const media = $(".project-card__media", card);
      const source = $("img, video", media);
      if (!media || !source) return;

      const sourceUrl = source.tagName === "VIDEO"
        ? source.getAttribute("poster")
        : source.getAttribute("src");

      if (sourceUrl) {
        media.style.setProperty("--project-media-bg", `url("${sourceUrl}")`);
      }
    });

    const getVisibleCards = () => cards.filter((card) => !card.hidden);

    /* ------------------------- Filtros ------------------------- */
    let activeFilter = "all";

    const applyFilter = (filter) => {
      activeFilter = filter;

      filterButtons.forEach((button) => {
        const isActive = button.dataset.filter === filter;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
      });

      let visibleCount = 0;

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.hidden = !matches;
        card.classList.remove("is-filtering");

        if (!matches) return;

        // Las tarjetas que aún no se habían revelado se muestran de inmediato.
        card.classList.add("is-visible");
        card.style.setProperty("--order", String(visibleCount));

        // Reinicia la animación de entrada al cambiar de filtro.
        void card.offsetWidth;
        card.classList.add("is-filtering");
        visibleCount += 1;
      });

      if (statusElement) {
        const label = filter === "all" ? "en total" : `en ${CATEGORY_NAMES[filter] || "la categoría seleccionada"}`;
        statusElement.textContent = `Mostrando ${visibleCount} ${visibleCount === 1 ? "proyecto" : "proyectos"} ${label}.`;
      }
    };

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.dataset.filter || "all";
        if (filter === activeFilter) return;
        applyFilter(filter);
      });
    });

    /* ------------------------- Lightbox ------------------------- */
    const lightbox = $("#lightbox");
    if (!lightbox) return;

    const lightboxImage = $("#lightbox-img");
    const lightboxVideo = $("#lightbox-video");
    const lightboxTitle = $("#lightbox-title");
    const lightboxDesc = $("#lightbox-desc");
    const lightboxCategory = $("#lightbox-category");
    const lightboxCounter = $("#lightbox-counter");
    const lightboxWa = $("#lightbox-wa");
    const lightboxPrev = $("#lightbox-prev");
    const lightboxNext = $("#lightbox-next");
    const lightboxClose = $(".lightbox__close", lightbox);
    const lightboxMedia = $(".lightbox__media", lightbox);

    // Regiones que quedan inertes mientras el modal está abierto.
    const backgroundRegions = [$(".site-header"), $("main"), $(".site-footer"), $(".wa-float")].filter(Boolean);

    let visibleCards = [];
    let currentIndex = 0;
    let lastFocusedElement = null;
    let touchStartX = null;

    const setBackgroundInert = (state) => {
      backgroundRegions.forEach((region) => {
        if (state) region.setAttribute("inert", "");
        else region.removeAttribute("inert");
      });
    };

    const renderLightbox = () => {
      const card = visibleCards[currentIndex];
      if (!card) return;

      const title = card.dataset.title || "Proyecto Alcor Muebles";
      const description = card.dataset.description || "";
      const category = CATEGORY_NAMES[card.dataset.category] || "";
      const cardMedia = $("img, video", card);

      lightboxTitle.textContent = title;
      lightboxDesc.textContent = description;
      lightboxCategory.textContent = category;
      lightboxCounter.textContent = `${padTwo(currentIndex + 1)} / ${padTwo(visibleCards.length)}`;
      lightboxWa.href = buildWhatsAppUrl(projectMessage(title));

      if (cardMedia) {
        const isVideo = cardMedia.tagName === "VIDEO";
        lightboxImage.hidden = isVideo;
        if (lightboxVideo) lightboxVideo.hidden = !isVideo;

        // Fuerza la proporción natural del medio dentro del visor.
        lightboxImage.style.setProperty("width", "auto", "important");
        lightboxImage.style.setProperty("height", "auto", "important");
        lightboxImage.style.setProperty("max-width", "100%", "important");
        lightboxImage.style.setProperty("max-height", "100%", "important");
        lightboxImage.style.setProperty("object-fit", "contain", "important");
        if (lightboxVideo) {
          lightboxVideo.style.setProperty("width", "auto", "important");
          lightboxVideo.style.setProperty("height", "auto", "important");
          lightboxVideo.style.setProperty("max-width", "100%", "important");
          lightboxVideo.style.setProperty("max-height", "100%", "important");
          lightboxVideo.style.setProperty("object-fit", "contain", "important");
        }

        if (isVideo && lightboxVideo) {
          const source = $("source", cardMedia);
          const nextSrc = source?.getAttribute("src") || cardMedia.currentSrc || "";
          if (lightboxVideo.getAttribute("src") !== nextSrc) {
            lightboxVideo.pause();
            lightboxVideo.src = nextSrc;
            lightboxVideo.poster = cardMedia.getAttribute("poster") || "";
            lightboxVideo.load();
          }
          lightboxVideo.setAttribute("aria-label", cardMedia.getAttribute("aria-label") || `Video del proyecto ${title}`);
        } else {
          const nextSrc = cardMedia.getAttribute("src") || "";
          const srcChanged = lightboxImage.getAttribute("src") !== nextSrc;

          lightboxImage.removeAttribute("width");
          lightboxImage.removeAttribute("height");
          lightboxImage.classList.remove("is-switching");
          if (srcChanged) {
            lightboxImage.src = nextSrc;
            void lightboxImage.offsetWidth;
            lightboxImage.classList.add("is-switching");
          }
          lightboxImage.alt = cardMedia.getAttribute("alt") || `Proyecto ${title} realizado por Alcor Muebles`;
        }
      }

      const onlyOne = visibleCards.length < 2;
      lightboxPrev.hidden = onlyOne;
      lightboxNext.hidden = onlyOne;
    };

    const openLightbox = (card, trigger) => {
      visibleCards = getVisibleCards();
      currentIndex = Math.max(0, visibleCards.indexOf(card));
      if (!visibleCards.length) return;

      lastFocusedElement = trigger || document.activeElement;
      renderLightbox();

      lightbox.hidden = false;
      document.body.classList.add("modal-open");
      setBackgroundInert(true);

      if (lightboxClose) lightboxClose.focus({ preventScroll: true });
    };

    const closeLightbox = () => {
      if (lightbox.hidden) return;

      lightbox.hidden = true;
      if (lightboxVideo) lightboxVideo.pause();
      document.body.classList.remove("modal-open");
      setBackgroundInert(false);

      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus({ preventScroll: true });
      }
    };

    const stepLightbox = (direction) => {
      if (visibleCards.length < 2) return;
      currentIndex = (currentIndex + direction + visibleCards.length) % visibleCards.length;
      renderLightbox();
    };

    // Abrir al hacer clic en la foto de cualquier proyecto.
    grid.addEventListener("click", (event) => {
      // Los controles del video deben seguir funcionando dentro de la tarjeta.
      if (event.target.closest("video")) return;
      const trigger = event.target.closest("[data-lightbox]");
      if (!trigger) return;

      const card = trigger.closest(".project-card");
      if (card) openLightbox(card, trigger);
    });

    // Cerrar con la X o haciendo clic en el fondo.
    lightbox.addEventListener("click", (event) => {
      if (event.target.closest("[data-lightbox-close]")) closeLightbox();
    });

    lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    lightboxNext.addEventListener("click", () => stepLightbox(1));

    // Teclado: Escape cierra, flechas navegan y Tab queda atrapado en el modal.
    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepLightbox(-1);
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        stepLightbox(1);
        return;
      }

      if (event.key === "Tab") {
        const focusables = $$("button:not([hidden]), a[href]", lightbox).filter((element) => {
          if (element.getClientRects().length === 0) return false;
          return window.getComputedStyle(element).visibility !== "hidden";
        });

        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    // Gesto táctil: desliza a izquierda/derecha para cambiar de proyecto.
    if (lightboxMedia) {
      lightboxMedia.addEventListener(
        "touchstart",
        (event) => {
          touchStartX = event.changedTouches[0].clientX;
        },
        { passive: true }
      );

      lightboxMedia.addEventListener(
        "touchend",
        (event) => {
          if (touchStartX === null) return;
          const deltaX = event.changedTouches[0].clientX - touchStartX;
          touchStartX = null;
          if (Math.abs(deltaX) > 45) stepLightbox(deltaX < 0 ? 1 : -1);
        },
        { passive: true }
      );
    }
  }

  /* ========================================================================
     8. COTIZADOR RÁPIDO → WHATSAPP
     ======================================================================== */
  function initQuoteForm() {
    const form = $("#quote-form");
    if (!form) return;

    const statusElement = $("#form-status");
    const fallbackElement = $("#form-fallback");
    const fallbackLink = $("#form-fallback-link");
    const submitButton = $("#quote-submit");
    const medidasInput = $("#medidas");

    const fields = {
      nombre: {
        element: $("#nombre"),
        validate: (value) => value.trim().length >= 2,
        message: "Por favor escribe tu nombre (mínimo 2 caracteres).",
      },
      tipo: {
        element: $("#tipo"),
        validate: (value) => value.trim() !== "",
        message: "Selecciona el tipo de mueble que necesitas.",
      },
      ubicacion: {
        element: $("#ubicacion"),
        validate: (value) => value.trim().length >= 2,
        message: "Indica tu barrio y ciudad para orientarte mejor.",
      },
    };

    let isSubmitting = false;

    const setFieldError = (name, hasError) => {
      const { element, message } = fields[name];
      const errorElement = document.getElementById(`${name}-error`);
      const wrapper = element.closest(".form-field");

      if (wrapper) wrapper.classList.toggle("has-error", hasError);
      if (hasError) element.setAttribute("aria-invalid", "true");
      else element.removeAttribute("aria-invalid");

      if (errorElement) {
        errorElement.textContent = hasError ? message : "";
        errorElement.hidden = !hasError;
      }
    };

    const validateField = (name) => {
      const { element, validate } = fields[name];
      const isValid = validate(element.value);
      setFieldError(name, !isValid);
      return isValid;
    };

    const clearStatus = () => {
      if (statusElement) {
        statusElement.textContent = "";
        statusElement.classList.remove("is-error");
      }
      if (fallbackElement) fallbackElement.hidden = true;
    };

    const clean = (value) => value.replace(/\s+/g, " ").trim();

    // Validación progresiva: solo corrige en vivo si el campo ya tenía error.
    Object.keys(fields).forEach((name) => {
      const { element } = fields[name];
      const liveEvent = element.tagName === "SELECT" ? "change" : "input";

      element.addEventListener(liveEvent, () => {
        const wrapper = element.closest(".form-field");
        if (wrapper && wrapper.classList.contains("has-error")) validateField(name);
        clearStatus();
      });

      element.addEventListener("blur", () => {
        if (element.value.trim() !== "") validateField(name);
      });
    });

    if (medidasInput) medidasInput.addEventListener("input", clearStatus);

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      clearStatus();

      const invalidNames = Object.keys(fields).filter((name) => !validateField(name));

      if (invalidNames.length > 0) {
        fields[invalidNames[0]].element.focus();
        if (statusElement) {
          statusElement.textContent = "Revisa los campos marcados para continuar.";
          statusElement.classList.add("is-error");
        }
        return;
      }

      const nombre = clean(fields.nombre.element.value);
      const tipo = clean(fields.tipo.element.value);
      const espacio = medidasInput ? clean(medidasInput.value) : "";
      const ubicacion = clean(fields.ubicacion.element.value);

      // Mensaje estructurado con formato de WhatsApp (*negrita*).
      const message = [
        "Hola, Alcor Muebles. Quiero solicitar una cotización.",
        "",
        `*Nombre:* ${nombre}`,
        `*Tipo de mueble:* ${tipo}`,
        `*Medidas o idea del espacio:* ${espacio || "Aún no tengo medidas exactas; quiero asesoría."}`,
        `*Barrio / Ciudad:* ${ubicacion}`,
        "",
        "Quedo atento(a) a su respuesta. ¡Gracias!",
      ].join("\n");

      const url = buildWhatsAppUrl(message);

      // Enlace de respaldo por si el navegador bloquea la apertura automática.
      if (fallbackLink) fallbackLink.href = url;
      if (fallbackElement) fallbackElement.hidden = false;

      if (statusElement) {
        statusElement.textContent = "Abriendo WhatsApp con tu solicitud lista para enviar…";
        statusElement.classList.remove("is-error");
      }

      isSubmitting = true;
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.style.opacity = "0.8";
      }

      openExternalUrl(url);

      // Evita envíos duplicados durante un instante.
      window.setTimeout(() => {
        isSubmitting = false;
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.style.opacity = "";
        }
      }, 1200);
    });
  }

  /* ========================================================================
     6. REPRODUCTORES DE VIDEO · CONTROLES PROPIOS
     ------------------------------------------------------------------------
     Sin controles nativos ni texto debajo: solo reproducir/pausar, una barra
     de progreso informativa y silenciar/activar sonido. Los videos arrancan
     silenciados, en bucle y solo mientras están visibles en pantalla.
     ======================================================================== */
  function initVideoPlayers() {
    const players = $$("[data-video-player]");
    if (!players.length) return;

    const entries = [];

    const syncPlayState = (entry) => {
      const { video, root, toggles } = entry;
      const paused = video.paused;
      root.classList.toggle("is-paused", paused);
      toggles.forEach((button) => {
        const label = paused ? "Reproducir video" : "Pausar video";
        button.setAttribute("aria-label", label);
        button.setAttribute("title", label);
      });
    };

    const updateProgress = (entry) => {
      const { video, progress } = entry;
      if (!progress) return;
      const duration = video.duration;
      const fraction = Number.isFinite(duration) && duration > 0 ? Math.min(Math.max(video.currentTime / duration, 0), 1) : 0;
      progress.style.transform = `scaleX(${fraction.toFixed(4)})`;
    };

    const setMuted = (entry, muted) => {
      const { video, root, muteButton } = entry;
      video.muted = muted;
      video.defaultMuted = muted;
      root.classList.toggle("is-muted", muted);
      const label = muted ? "Activar sonido" : "Silenciar";
      muteButton.setAttribute("aria-label", label);
      muteButton.setAttribute("title", label);
    };

    const startProgressLoop = (entry) => {
      if (entry.rafId) return;
      const step = () => {
        entry.rafId = null;
        updateProgress(entry);
        if (!entry.video.paused && !entry.video.ended) {
          entry.rafId = window.requestAnimationFrame(step);
        }
      };
      entry.rafId = window.requestAnimationFrame(step);
    };

    const playEntry = (entry, { user = false } = {}) => {
      if (user) entry.userPaused = false;
      const attempt = entry.video.play();
      if (attempt && typeof attempt.catch === "function") {
        attempt.catch(() => syncPlayState(entry));
      }
    };

    const pauseEntry = (entry, { user = false } = {}) => {
      if (user) entry.userPaused = true;
      entry.video.pause();
      syncPlayState(entry);
    };

    players.forEach((player) => {
      const video = $("video", player);
      const muteButton = $("[data-video-mute]", player);
      if (!video || !muteButton) return;

      const entry = {
        root: player,
        video,
        muteButton,
        toggles: $$("[data-video-toggle]", player),
        progress: $("[data-video-progress]", player),
        userPaused: false,
        visible: false,
        rafId: null,
      };
      entries.push(entry);

      // Estado inicial: silenciado, en bucle y sin controles nativos.
      video.muted = true;
      video.defaultMuted = true;
      video.loop = true;
      video.playsInline = true;
      video.playbackRate = 1;
      video.controls = false;
      setMuted(entry, true);
      syncPlayState(entry);
      updateProgress(entry);

      entry.toggles.forEach((button) => {
        button.addEventListener("click", () => {
          if (video.paused) playEntry(entry, { user: true });
          else pauseEntry(entry, { user: true });
        });
      });

      muteButton.addEventListener("click", () => {
        const willMute = !video.muted;
        // Solo un video puede sonar a la vez.
        if (!willMute) {
          entries.forEach((other) => {
            if (other !== entry) setMuted(other, true);
          });
        }
        setMuted(entry, willMute);
        syncPlayState(entry);
      });

      video.addEventListener("play", () => {
        syncPlayState(entry);
        startProgressLoop(entry);
      });
      video.addEventListener("pause", () => {
        syncPlayState(entry);
        updateProgress(entry);
      });
      video.addEventListener("timeupdate", () => updateProgress(entry));
      video.addEventListener("loadedmetadata", () => updateProgress(entry));
      video.addEventListener("seeked", () => updateProgress(entry));
      video.addEventListener("error", () => syncPlayState(entry));
    });

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (visibleEntries) => {
        visibleEntries.forEach((visibleEntry) => {
          const entry = entries.find((item) => item.root === visibleEntry.target);
          if (!entry) return;
          entry.visible = visibleEntry.isIntersecting;

          if (visibleEntry.isIntersecting) {
            if (!PREFERS_REDUCED_MOTION && !entry.userPaused) playEntry(entry);
          } else if (!entry.video.paused && !entry.userPaused) {
            entry.video.pause();
          }
        });
      },
      { threshold: 0.55 }
    );

    entries.forEach((entry) => observer.observe(entry.root));

    // Al cambiar de pestaña se pausa; al volver, continúa solo lo visible.
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        entries.forEach((entry) => {
          if (!entry.video.paused) entry.video.pause();
        });
        return;
      }
      if (PREFERS_REDUCED_MOTION) return;
      entries.forEach((entry) => {
        if (entry.visible && !entry.userPaused) playEntry(entry);
      });
    });
  }

  /* ========================================================================
     7. HISTORIAS · VISOR ESTILO INSTAGRAM
     ------------------------------------------------------------------------
     Cinco categorías con sus imágenes y videos. Barra de progreso segmentada,
     avance automático, toque izquierdo/derecha, mantener presionado para
     pausar, deslizar abajo para cerrar y botón de sonido (inicia silenciado).
     ======================================================================== */
  function initStories() {
    const viewer = $("#story-viewer");
    const media = $("#story-media");
    const zone = $("#story-zone");
    const progress = $("#story-progress");
    const categoryLabel = $("#story-category");
    const closeButton = $("#story-close");
    const muteButton = $("#story-mute");
    const prevButton = $("#story-prev");
    const nextButton = $("#story-next");
    const stage = $(".story-viewer__stage", viewer);
    const triggers = $$("[data-story]");

    if (!viewer || !media || !zone || !progress || !categoryLabel || !closeButton || !muteButton) return;
    if (typeof STORIES === "undefined" || !Array.isArray(STORIES) || !STORIES.length) return;

    const IMAGE_DURATION = 5200;
    const backgroundRegions = [$(".site-header"), $("main"), $(".site-footer"), $(".wa-float"), $("#lightbox"), $(".nav-backdrop")].filter(Boolean);

    let isOpen = false;
    let categoryIndex = 0;
    let itemIndex = 0;
    let lastFocusedElement = null;
    let currentMedia = null;
    let progressFills = [];
    let renderToken = 0;
    let rafId = null;
    let isPaused = false;
    let isMuted = true;
    let elapsed = 0;
    let segmentStart = null;
    let holdState = null;
    let holdTimer = null;
    let wasPlayingBeforeHide = false;

    const setBackgroundInert = (state) => {
      backgroundRegions.forEach((region) => {
        if (state) region.setAttribute("inert", "");
        else region.removeAttribute("inert");
      });
    };

    const stopTimer = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const buildProgress = (count, activeIndex) => {
      progress.replaceChildren();
      progressFills = [];
      for (let i = 0; i < count; i += 1) {
        const segment = document.createElement("span");
        segment.className = "story-viewer__segment";
        const fill = document.createElement("span");
        fill.className = "story-viewer__fill";
        fill.style.transform = i < activeIndex ? "scaleX(1)" : "scaleX(0)";
        segment.appendChild(fill);
        progress.appendChild(segment);
        progressFills.push(fill);
      }
    };

    const setProgress = (fraction) => {
      const fill = progressFills[itemIndex];
      if (fill) fill.style.transform = `scaleX(${Math.min(Math.max(fraction, 0), 1).toFixed(4)})`;
    };

    const syncMuteUI = () => {
      viewer.classList.toggle("is-muted", isMuted);
      const label = isMuted ? "Activar sonido" : "Silenciar";
      muteButton.setAttribute("aria-label", label);
      muteButton.setAttribute("title", label);
      if (currentMedia && currentMedia.tagName === "VIDEO") {
        currentMedia.muted = isMuted;
      }
    };

    const startTimer = () => {
      stopTimer();
      if (!isOpen || isPaused || !currentMedia) return;
      const token = renderToken;
      if (currentMedia.tagName !== "VIDEO" && segmentStart === null) {
        segmentStart = performance.now();
      }

      const tick = (now) => {
        rafId = null;
        if (!isOpen || isPaused || token !== renderToken || !currentMedia) return;

        if (currentMedia.tagName === "VIDEO") {
          const duration = currentMedia.duration;
          if (Number.isFinite(duration) && duration > 0) {
            setProgress(currentMedia.currentTime / duration);
          }
          if (currentMedia.ended) {
            goNext();
            return;
          }
        } else {
          const total = elapsed + (now - segmentStart);
          setProgress(total / IMAGE_DURATION);
          if (total >= IMAGE_DURATION) {
            goNext();
            return;
          }
        }
        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
    };

    const pauseStory = () => {
      if (!isOpen || isPaused) return;
      isPaused = true;
      stopTimer();
      if (currentMedia && currentMedia.tagName === "VIDEO") {
        currentMedia.pause();
      } else if (segmentStart !== null) {
        elapsed += performance.now() - segmentStart;
        segmentStart = null;
      }
      viewer.classList.add("is-paused");
    };

    const resumeStory = () => {
      if (!isOpen || !isPaused) return;
      isPaused = false;
      viewer.classList.remove("is-paused");
      if (currentMedia && currentMedia.tagName === "VIDEO") {
        const attempt = currentMedia.play();
        if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
      } else if (segmentStart === null) {
        segmentStart = performance.now();
      }
      startTimer();
    };

    const clearCurrentMedia = () => {
      stopTimer();
      if (currentMedia) {
        if (currentMedia.tagName === "VIDEO") {
          currentMedia.pause();
        }
        currentMedia = null;
      }
      media.replaceChildren();
    };

    const preloadUpcoming = () => {
      const category = STORIES[categoryIndex];
      let nextCategory = categoryIndex;
      let nextItem = itemIndex + 1;
      if (nextItem >= category.items.length) {
        nextCategory += 1;
        nextItem = 0;
      }
      if (nextCategory >= STORIES.length) return;
      const upcoming = STORIES[nextCategory].items[nextItem];
      if (upcoming && upcoming.type === "image") {
        const preloaded = new Image();
        preloaded.src = upcoming.src;
      }
    };

    const renderItem = () => {
      clearCurrentMedia();
      renderToken += 1;
      const token = renderToken;
      elapsed = 0;
      segmentStart = null;
      isPaused = false;
      viewer.classList.remove("is-paused");

      const category = STORIES[categoryIndex];
      const item = category.items[itemIndex];
      if (!item) return;

      categoryLabel.textContent = category.name;
      viewer.setAttribute("aria-label", `Historias de Alcor Muebles: ${category.name}`);
      buildProgress(category.items.length, itemIndex);

      if (item.type === "video") {
        const video = document.createElement("video");
        video.className = "story-viewer__asset";
        video.src = item.src;
        video.muted = isMuted;
        video.playsInline = true;
        video.preload = "auto";
        video.setAttribute("playsinline", "");
        video.setAttribute("aria-label", `Historia de ${category.name}, video ${itemIndex + 1} de ${category.items.length}`);
        video.addEventListener("loadedmetadata", () => {
          if (token === renderToken && isOpen && !isPaused) startTimer();
        });
        video.addEventListener("ended", () => {
          if (token === renderToken && isOpen) goNext();
        });
        video.addEventListener("error", () => {
          if (token !== renderToken || !isOpen) return;
          window.setTimeout(() => {
            if (token === renderToken && isOpen) goNext();
          }, 450);
        });
        media.appendChild(video);
        currentMedia = video;
        const attempt = video.play();
        if (attempt && typeof attempt.catch === "function") {
          attempt.catch(() => {
            // Si el navegador bloquea el autoplay con sonido, se mantiene silenciado.
            if (token !== renderToken || !isOpen) return;
            if (!video.muted) {
              isMuted = true;
              syncMuteUI();
              const retry = video.play();
              if (retry && typeof retry.catch === "function") retry.catch(() => {});
            }
          });
        }
      } else {
        const image = new Image();
        image.className = "story-viewer__asset";
        image.src = item.src;
        image.alt = `Historia de ${category.name}: proyecto ${itemIndex + 1} de ${category.items.length}`;
        image.decoding = "async";
        image.draggable = false;
        media.appendChild(image);
        currentMedia = image;
      }

      syncMuteUI();
      startTimer();
      preloadUpcoming();
    };

    const goNext = () => {
      if (!isOpen) return;
      const category = STORIES[categoryIndex];
      if (itemIndex < category.items.length - 1) {
        itemIndex += 1;
        renderItem();
      } else if (categoryIndex < STORIES.length - 1) {
        categoryIndex += 1;
        itemIndex = 0;
        renderItem();
      } else {
        closeViewer();
      }
    };

    const goPrev = () => {
      if (!isOpen) return;
      if (itemIndex > 0) {
        itemIndex -= 1;
        renderItem();
      } else if (categoryIndex > 0) {
        categoryIndex -= 1;
        itemIndex = STORIES[categoryIndex].items.length - 1;
        renderItem();
      } else {
        renderItem(); // Reinicia la primera historia.
      }
    };

    const closeViewer = () => {
      if (!isOpen) return;
      isOpen = false;
      renderToken += 1;
      stopTimer();
      holdState = null;
      if (holdTimer) {
        window.clearTimeout(holdTimer);
        holdTimer = null;
      }
      clearCurrentMedia();
      viewer.hidden = true;
      viewer.classList.remove("is-paused");
      document.body.classList.remove("modal-open", "stories-open");
      setBackgroundInert(false);

      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus({ preventScroll: true });
      }
    };

    const openViewer = (slug, trigger) => {
      const index = STORIES.findIndex((category) => category.id === slug);
      if (index === -1) return;
      if (document.body.classList.contains("modal-open")) return;

      lastFocusedElement = trigger || document.activeElement;
      isOpen = true;
      categoryIndex = index;
      itemIndex = 0;
      isPaused = false;
      viewer.hidden = false;
      document.body.classList.add("modal-open", "stories-open");
      setBackgroundInert(true);
      syncMuteUI();
      renderItem();
      closeButton.focus({ preventScroll: true });
    };

    const toggleMute = () => {
      isMuted = !isMuted;
      syncMuteUI();
      if (!isMuted && currentMedia && currentMedia.tagName === "VIDEO" && currentMedia.paused && !isPaused) {
        const attempt = currentMedia.play();
        if (attempt && typeof attempt.catch === "function") attempt.catch(() => {});
      }
    };

    triggers.forEach((trigger) => {
      trigger.addEventListener("click", () => {
        trigger.classList.remove("is-opening");
        void trigger.offsetWidth;
        trigger.classList.add("is-opening");
        window.setTimeout(() => trigger.classList.remove("is-opening"), 950);
        openViewer(trigger.dataset.story, trigger);
      });
    });

    closeButton.addEventListener("click", closeViewer);
    muteButton.addEventListener("click", toggleMute);
    if (prevButton) prevButton.addEventListener("click", goPrev);
    if (nextButton) nextButton.addEventListener("click", goNext);

    viewer.addEventListener("click", (event) => {
      if (event.target === viewer || (stage && event.target === stage)) closeViewer();
    });

    // Zona de la historia: toque izquierdo/derecho, mantener para pausar y gestos.
    zone.addEventListener("pointerdown", (event) => {
      if (!isOpen) return;
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (holdTimer) window.clearTimeout(holdTimer);
      holdState = { x: event.clientX, y: event.clientY, time: performance.now(), long: false, moved: false };
      try {
        zone.setPointerCapture(event.pointerId);
      } catch (error) {}
      holdTimer = window.setTimeout(() => {
        holdTimer = null;
        if (!holdState) return;
        holdState.long = true;
        pauseStory();
      }, 220);
    });

    zone.addEventListener("pointermove", (event) => {
      if (!holdState || holdState.long) return;
      if (Math.hypot(event.clientX - holdState.x, event.clientY - holdState.y) > 14) {
        holdState.moved = true;
        if (holdTimer) {
          window.clearTimeout(holdTimer);
          holdTimer = null;
        }
      }
    });

    zone.addEventListener("pointerup", (event) => {
      if (!holdState) return;
      const state = holdState;
      holdState = null;
      if (holdTimer) {
        window.clearTimeout(holdTimer);
        holdTimer = null;
      }
      if (state.long) {
        resumeStory();
        return;
      }
      const dx = event.clientX - state.x;
      const dy = event.clientY - state.y;
      const duration = performance.now() - state.time;
      if (Math.abs(dy) > 70 && Math.abs(dy) > Math.abs(dx)) {
        closeViewer();
        return;
      }
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
        if (dx < 0) goNext();
        else goPrev();
        return;
      }
      if (state.moved || duration > 600) return;
      const rect = zone.getBoundingClientRect();
      const localX = event.clientX - rect.left;
      if (localX < rect.width * 0.35) goPrev();
      else goNext();
    });

    zone.addEventListener("pointercancel", () => {
      if (!holdState) return;
      const wasLong = holdState.long;
      holdState = null;
      if (holdTimer) {
        window.clearTimeout(holdTimer);
        holdTimer = null;
      }
      if (wasLong) resumeStory();
    });

    zone.addEventListener("contextmenu", (event) => event.preventDefault());

    document.addEventListener("keydown", (event) => {
      if (!isOpen) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeViewer();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
        return;
      }
      if (event.key === "m" || event.key === "M") {
        toggleMute();
        return;
      }
      if (event.key === " " || event.key === "Spacebar") {
        const target = event.target;
        if (target && typeof target.closest === "function" && target.closest("button")) return;
        event.preventDefault();
        if (isPaused) resumeStory();
        else pauseStory();
        return;
      }
      if (event.key === "Tab") {
        const focusables = $$("button:not([disabled])", viewer).filter((element) => {
          if (element.getClientRects().length === 0) return false;
          return window.getComputedStyle(element).visibility !== "hidden";
        });
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (!isOpen) return;
      if (document.hidden) {
        wasPlayingBeforeHide = !isPaused;
        if (wasPlayingBeforeHide) pauseStory();
      } else if (wasPlayingBeforeHide) {
        wasPlayingBeforeHide = false;
        resumeStory();
      }
    });
  }

  /* ========================================================================
     9. INICIALIZACIÓN
     ======================================================================== */
  function init() {
    initThemeToggle();
    initCurrentYear();
    initMediaLibrary();
    initWhatsAppLinks();
    initHeaderScroll();
    initFloatingWhatsAppGuard();
    initMobileNav();
    initScrollSpy();
    initReveal();
    initPortfolio();
    initVideoPlayers();
    initStories();
    initQuoteForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
