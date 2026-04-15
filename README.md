# 🏥 Clínicas Privadas del Perú — Landing Page

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

Landing page institucional para una clínica privada, desarrollada con HTML5, CSS3 y JavaScript puro (Vanilla JS), sin dependencias externas ni frameworks.

---

## 📋 Tabla de Contenidos

- [Vista previa](#-vista-previa)
- [Características](#-características)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Secciones](#-secciones)
- [Funcionalidades JavaScript](#-funcionalidades-javascript)
- [Cómo usar](#-cómo-usar)
- [Personalización](#-personalización)
- [Tecnologías](#-tecnologías)

---

## 🖼️ Vista previa

> Página web estática, responsiva y lista para producción. Compatible con todos los navegadores modernos.

| Sección     | Descripción                              |
| ----------- | ---------------------------------------- |
| Hero        | Banner principal con estadísticas clave  |
| Servicios   | Grid de 8 especialidades médicas         |
| Cita Online | Formulario con validación en tiempo real |
| Médicos     | Cards del equipo con CMP y especialidad  |
| Proceso     | Pasos de atención estilo stepper         |
| Noticias    | Artículos de salud y bienestar           |
| Contacto    | Información y mapa referencial           |

---

## ✨ Características

- ✅ **100% estático** — no requiere servidor backend ni base de datos
- ✅ **Responsivo** — adaptado para escritorio, tablet y móvil
- ✅ **Sin dependencias** — HTML, CSS y JS puro
- ✅ **Validación de formulario** — cliente-side con mensajes de error
- ✅ **Animaciones CSS** — fade-in al scroll con `IntersectionObserver`
- ✅ **Header sticky** — navegación fija con sombra dinámica al scroll
- ✅ **Smooth scroll** — desplazamiento suave entre secciones
- ✅ **Botón WhatsApp** — FAB flotante con enlace directo
- ✅ **Toast notifications** — alertas visuales sin `alert()`
- ✅ **Paleta institucional** — basada en la identidad visual del sistema `tramite.css`

---

## 📁 Estructura del proyecto

```
clinica/
│
├── index.html          # Estructura principal de la página
│
├── styles.css      # Estilos globales, variables CSS y responsive
│
└── main.js         # Lógica: validación, animaciones, scroll, toast
```

---

## 📄 Secciones

### Header

Barra de navegación sticky con logo, enlaces a secciones ancla y botón CTA de solicitud de cita.

### Hero

Banner principal con gradiente institucional, título con highlight, descripción y tres tarjetas de estadísticas (+25 especialidades, +80 médicos, +50k pacientes).

### Servicios

Grid responsivo con 8 especialidades: Cardiología, Neumología, Traumatología, Neurología, Oftalmología, Pediatría, Laboratorio Clínico y Emergencias 24h. Cada card incluye efecto hover con borde superior animado.

### Solicitar Cita

Formulario de dos columnas con los campos: nombres, DNI, teléfono, correo, especialidad y fecha preferida. Incluye validación completa en el lado del cliente.

### Médicos

Cards con avatar, número CMP, especialidad y descripción de 4 médicos especialistas del equipo.

### Proceso

Stepper visual de 4 pasos (Solicitar → Confirmación → Atención → Seguimiento), reutilizando el componente `progress-bar` del proyecto de referencia.

### Noticias

Grid de 3 artículos de salud con imagen, categoría, título, descripción y metadatos (autor y fecha).

### CTA Banner

Banner de urgencias con número de teléfono de emergencias y enlace al formulario de citas.

### Contacto

Información de la sede (dirección, teléfono, correo, horarios) y mapa referencial.

### Footer

Footer completo con logo, descripción institucional y tres columnas de navegación (Servicios, Pacientes, Institución).

---

## ⚙️ Funcionalidades JavaScript

Todas las funciones están en `js/main.js`:

| Función                   | Descripción                                                  |
| ------------------------- | ------------------------------------------------------------ |
| `solicitarCita()`         | Valida el formulario y muestra toast de confirmación o error |
| `mostrarToast(msg, tipo)` | Muestra notificación flotante (success / error)              |
| `initScrollHeader()`      | Aumenta sombra del header al hacer scroll                    |
| `initActiveNav()`         | Marca el enlace activo según la sección visible              |
| `initFadeIn()`            | Anima la entrada de cards con `IntersectionObserver`         |
| `initSmoothScroll()`      | Scroll suave para todos los enlaces ancla                    |
| `initFechaMinima()`       | Bloquea fechas pasadas en el input date                      |

---

## 🚀 Cómo usar

### 1. Clonar el repositorio

```bash
git clone https://github.com/jquper/UNMSM-261DSW-G4-HOME-PAGE-CLINICA.git
cd UNMSM-261DSW-G4-HOME-PAGE-CLINICA
```

### 2. Abrir en el navegador

Abre directamente el archivo `index.html` en tu navegador:

```bash
# En Linux/macOS
open index.html

# En Windows
start index.html
```

> No se requiere servidor local, pero si deseas usar uno:

```bash
# Con Python
python -m http.server 8000

# Con Node.js (npx)
npx serve .
```

Luego visita `http://localhost:8000`.

---

## 🎨 Personalización

### Variables de color

Todas las variables globales están al inicio de `css/styles.css`:

```css
:root {
  --primary-color: #701130; /* Burdeos principal */
  --secondary-color: #91123a; /* Hover de botones */
  --accent-color: #ff4c00; /* Punto de badge */
  --bg-light: #f9f9f9; /* Fondo general */
  --border-color: #ddd; /* Bordes */
  --text-dark: #333; /* Texto principal */
  --white: #ffffff;
  --primary-light: #f5e8ec; /* Fondo formulario */
}
```

### Número de WhatsApp

En `index.html`, busca y reemplaza el número en el botón flotante:

```html
<a href="https://wa.me/51XXXXXXXXX" ...></a>
```

### Especialidades del formulario

En `index.html`, dentro del `<select id="especialidad">`:

```html
<option>Cardiología</option>
<option>Tu Nueva Especialidad</option>
```

---

## 🛠️ Tecnologías

| Tecnología      | Uso                                            |
| --------------- | ---------------------------------------------- |
| HTML5           | Estructura semántica de la página              |
| CSS3            | Estilos, variables, grid, flexbox, animaciones |
| JavaScript ES6+ | Validación, DOM, IntersectionObserver, eventos |

---

## 📝 Licencia

Este proyecto es de uso académico y educativo.  
Desarrollado como parte del curso de **DESARROLLO DE APLICACIONES WEB** — Ingeniería de Sistemas.

---

> Desarrollado por **
> 13200176 - Jesús Erick Alejandro Quispe Pérez
> 23200232 - Nathaly Soledad Yanac Espinoza
> 22200173 - Jesus Angel Huajardo Caceres
> ** · Ingeniería de Sistemas
