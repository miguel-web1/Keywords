# Comparador de Precios por Keyword – Chrome Extension (MV3)

## 📌 Descripción
Extensión de Chrome desarrollada bajo **Manifest V3** que permite comparar precios de productos
asociados a una **keyword** entre **Falabella** y **MercadoLibre**, obteniendo productos similares,
normalizando la información y permitiendo identificar oportunidades de ahorro.

El proyecto fue desarrollado como parte de un **reto técnico**, siguiendo buenas prácticas de
arquitectura, control de versiones y comunicación persistente entre scripts.

---

## ⚙️ Funcionalidades
- Gestión de keywords persistentes (`chrome.storage.local`)
- Scraping independiente por keyword y por sitio
- Soporte para MercadoLibre y Falabella
- Comunicación persistente usando `tabs.connect`
- Estados de ejecución: *Idle, Running, Done*
- Scraping tolerante a cambios de DOM
- Normalización de datos de productos

---

## 🧠 Estructura de Datos
Cada producto se almacena con la siguiente estructura:

- site
- keyword
- timestamp
- position
- title
- priceText
- price (numérico)
- url

Los campos no disponibles se almacenan como `null`.

---

## 📊 Criterio de Similitud
Los productos se consideran similares cuando:
- Comparten palabras clave principales en el título
- Se normaliza el texto (minúsculas, sin símbolos)

**Limitación:**  
No se identifican modelos exactos ni variantes técnicas profundas (RAM, SKU, etc.).

---

## 🛠️ Tecnologías Usadas
- JavaScript (Vanilla)
- Chrome Extensions API (Manifest V3)
- Service Workers
- Content Scripts
- Git & GitHub

---

## 🚀 Instalación
1. Clonar el repositorio
2. Abrir `chrome://extensions`
3. Activar **Modo desarrollador**
4. Seleccionar **Cargar sin empaquetar**
5. Elegir la carpeta del proyecto

---

## 👤 Autor
**Miguel Cesar Sanchez Pacheco**  
Bachiller en Ingeniería Eléctrica  
Interés en desarrollo web, automatización y telecomunicaciones  

