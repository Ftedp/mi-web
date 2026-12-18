// =============================================================
//  CONTENIDO DE LA WEB
//  Editá solo este archivo para cambiar los textos de la página.
//  Fuente: repo facu (perfil/, proyectos/portfolio.md), según
//  facu/carrera/web-personal/proyecto.md.
// =============================================================

const DATA = {
  nombre: "Facundo Torino",
  iniciales: "FT",
  rol: "Inteligencia artificial, automatizaciones y datos",
  bajada:
    "Implemento soluciones de IA para empresas desde Remanso IA · Tecnicatura Universitaria en Inteligencia Artificial, UNR.",
  foto: "img/perfil.png", // vacío = se muestran las iniciales

  sobreMi: [
    "Soy de Rosario y hoy me dedico a la inteligencia artificial y los datos. Fundé Remanso IA, desde donde implemento soluciones de IA para empresas: agentes, sistemas multiagente y automatizaciones. También hago análisis de datos, y curso la Tecnicatura Universitaria en Inteligencia Artificial en la UNR.",
    "Soy Martillero Público, Corredor Inmobiliario y Tasador, y tengo más de 7 años de experiencia en ventas.",
  ],

  datos: [
    { etiqueta: "Ubicación", valor: "Rosario, Santa Fe, Argentina" },
    { etiqueta: "Formación", valor: "Tecnicatura en IA · FCEIA, UNR" },
    { etiqueta: "Idiomas", valor: "Español nativo · Inglés avanzado" },
  ],

  queHago: [
    {
      icono: "◆",
      titulo: "Análisis de datos",
      texto: "Modelado de bases de datos, consultas y tableros.",
    },
    {
      icono: "●",
      titulo: "Tecnicatura en IA",
      texto: "Curso la Tecnicatura Universitaria en Inteligencia Artificial en la FCEIA (UNR). Llevo el 60% de la carrera, con foco en bases de datos y ciencia de datos.",
    },
    {
      icono: "✦",
      titulo: "Automatizaciones",
      texto: "Automatizo procesos con IA: agentes y sistemas multiagente con Claude, y flujos con n8n.",
    },
  ],

  // Experiencia laboral, de más reciente a más antigua
  experiencia: [
    { periodo: "2026 — hoy", titulo: "Fundador e implementador de IA", lugar: "Remanso IA", url: "https://remansoia.com.ar", texto: "Emprendimiento propio: relevo los procesos de cada empresa y diseño e implemento soluciones con IA, como agentes, sistemas multiagente y automatizaciones con n8n, además de capacitaciones para equipos." },
    { periodo: "dic 2026 — hoy", titulo: "Analista de datos", lugar: "Cáritas Rosario", texto: "Tablero en Looker Studio para seguir las donaciones de la sede central." },
    { periodo: "feb 2025 — hoy", titulo: "Ejecutivo comercial", lugar: "Diesel Rectificaciones", texto: "Venta de repuestos en mostrador y por teléfono, presupuestos, seguimiento hasta el cierre y registro de cada reparación en una base de datos hasta la entrega." },
    { periodo: "mar — dic 2024", titulo: "SDR (Sales Development Representative)", lugar: "Syloper · Polo Tecnológico Rosario", texto: "Prospección y calificación de leads para software a medida, contacto por llamadas, mail y WhatsApp, y coordinación de reuniones exploratorias." },
    { periodo: "dic 2021 — oct 2023", titulo: "Agente de ventas", lugar: "Century 21 Inmobiliaria", texto: "Prospección, visitas y reuniones con compradores y propietarios, negociación entre partes y acompañamiento del cliente en todo el proceso." },
    { periodo: "may 2019 — ene 2021", titulo: "Agente de ventas", lugar: "Altimus Inmobiliaria", texto: "Captación de propiedades y clientes por redes y portales, análisis de mercado y seguimiento de la cartera." },
  ],

  // Estudios, de más reciente a más antiguo
  estudios: [
    { periodo: "nov — dic 2026", titulo: "Curso Implementador de IA", lugar: "Fundación-D / Equipo CRIA · Bolsa de Comercio de Rosario", texto: "10 jornadas presenciales, con cierre presentando un agente propio funcionando." },
    { periodo: "2024 — hoy", titulo: "Tecnicatura Universitaria en Inteligencia Artificial", lugar: "FCEIA · Universidad Nacional de Rosario", texto: "60% de la carrera aprobada, promedio 7,87. Foco en bases de datos, análisis y ciencia de datos." },
    { periodo: "2018 — 2020", titulo: "Martillero Público, Corredor Inmobiliario y Tasador", lugar: "Universidad Católica Argentina (UCA)", texto: "Graduado, con matrícula de Corredor Inmobiliario." },
  ],

  proyectos: [
    {
      titulo: "Data Warehouse end-to-end",
      texto: "Esquema estrella y ETL con SSIS que integra cinco fuentes (SQL Server, MySQL, Excel, XML y TXT): 1,7 millones de filas y un dashboard de 17 reportes en Power BI sobre las ventas de una empresa de bebidas.",
      imagen: "img/data-warehouse.jpg",
      etiquetas: ["SQL Server", "SSIS", "Power BI", "Modelado dimensional"],
      links: [{ texto: "Código", url: "https://github.com/Ftedp/BBDD2_Trabajo_Practico_Final" }],
    },
    {
      titulo: "Análisis de la Línea 144",
      texto: "Análisis exploratorio de unas 80.000 llamadas a la línea de atención por violencia de género. Hecho junto con Rocío Quispe.",
      imagen: "img/linea-144.png",
      etiquetas: ["Python", "Pandas", "Análisis exploratorio"],
      links: [{ texto: "Código", url: "https://github.com/Ftedp/ProyectoFinalProg-2024-Llamadas-X-Violencia_ARG" }],
    },
    {
      titulo: "Conteo de dados en video",
      texto: "Visión por computadora: segmentación en CIELAB y detección de movimiento para contar dados en video. Parte de una serie de trabajos que incluye detección de patentes y clasificación de pastillas.",
      imagen: "img/conteo-dados.png",
      etiquetas: ["Python", "OpenCV", "Visión por computadora"],
      links: [{ texto: "Código", url: "https://github.com/Ftedp/Conteo_de_dados_en_video_TP3_PDI" }],
    },
    {
      titulo: "Base de datos IoT",
      texto: "Base de datos en SQL Server normalizada a tercera forma normal, con vistas, stored procedures y funciones de ventana.",
      imagen: "", // el repo no tiene imágenes; el diagrama está en TP2_BD1.drawio.pdf
      etiquetas: ["SQL Server", "T-SQL"],
      links: [{ texto: "Código", url: "https://github.com/Ftedp/Tp_Final_BasesdeDatos_1" }],
    },
  ],

  contacto: {
    texto: "¿Tenés una propuesta, un proyecto o una pregunta? Escribime y lo charlamos.",
    email: "contacto@remansoia.com.ar",
    redes: [
      { nombre: "Remanso IA", url: "https://remansoia.com.ar" },
      { nombre: "LinkedIn", url: "https://linkedin.com/in/facundo-torino" },
      { nombre: "GitHub", url: "https://github.com/Ftedp" },
    ],
  },
};
