# checkAir - Contexto y Reglas para Agentes (AGENTS.md)

Este archivo sirve como referencia de contexto y reglas para cualquier agente de IA o desarrollador que trabaje en el proyecto **checkAir Verificador de Aire**.

## 1. Contexto del Proyecto
**checkAir** es una aplicación web (Dashboard) para monitorizar la calidad del aire del municipio de Chinchiná, Caldas. La aplicación está dividida visualmente en dos secciones:
*   **Panel Izquierdo:** Estadísticas, indicadores y gráficas históricas de calidad de aire.
*   **Panel Derecho:** Mapa interactivo con las ubicaciones de los sensores (estaciones) y sus mediciones.

## 2. Stack Tecnológico
*   **Core:** React + Vite.
*   **Estilos:** CSS puro / nativo (sin Tailwind ni librerías de UI externas).
*   **Mapas:** `react-leaflet` y `leaflet`.
*   **Gráficas:** `recharts`.
*   **Iconos:** `lucide-react`.

## 3. Directrices de Diseño y UI (¡Importante!)
*   **Estética Premium y Glassmorphism:** La aplicación utiliza un diseño con temática predominantemente oscura (`--bg-main: #0f172a`), utilizando transparencias y desenfoques (*backdrop-filter: blur*) para lograr un efecto de cristal (Glassmorphism). Las tarjetas deben usar la clase `.glass-card`.
*   **Paleta de Colores ICA:** La escala del Índice de Calidad del Aire (ICA) dicta los colores a utilizar en marcadores y textos. Estos están definidos en variables CSS en `index.css`:
    *   Bueno (0-50): Verde (`--aqi-good`)
    *   Moderado (51-100): Amarillo (`--aqi-moderate`)
    *   Perjudicial (101-150): Naranja (`--aqi-unhealthy`)
    *   Peligroso (151+): Rojo (`--aqi-hazardous`)
*   **Tipografía:** Se utiliza `Inter` importada desde Google Fonts.

## 4. Arquitectura de Componentes
*   `src/App.jsx`: Coordina el layout principal.
*   `src/components/DashboardPanel.jsx`: Contiene los contadores de estaciones activas y la leyenda del ICA.
*   `src/components/TrendChart.jsx`: Contiene la gráfica del historial de 8 días.
*   `src/components/AirQualityMap.jsx`: El mapa. Cuenta con un selector de capas (Capas: Mapa Oscuro por defecto, Mapa Claro y Vista Satelital).
*   `src/data/mockData.js`: Contiene datos simulados temporales para pintar la interfaz mientras no exista una API en tiempo real conectada.

## 5. Reglas para Futuros Cambios
1.  **Mantener la consistencia visual:** Cualquier nuevo componente que se añada al dashboard debe integrarse visualmente con el diseño de cristal (clase `.glass-card`).
2.  **No romper el layout principal:** La pantalla completa se gestiona con Flexbox (`.app-container` con `100vh` y `100vw`).
3.  **Lógica del mapa:** Si se agregan nuevos tipos de capas o mapas base, asegurarse de inyectarlos adecuadamente en el componente `LayersControl` de `react-leaflet`.
4.  **No usar Tailwind:** La estructura base fue diseñada con CSS nativo de manera explícita para control total sobre el Glassmorphism.
