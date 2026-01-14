# Koralek Varela - Academia de Brazilian Jiu-Jitsu 🥋

Sitio web moderno y profesional para la academia de BJJ "Koralek Varela". Diseñado con un estilo agresivo, minimalista y deportivo.

## 🎨 Características

- **Design System Completo**
  - Paleta de colores oscura y agresiva (Negro #0B0B0B, Rojo #C1121F, Blanco #FFFFFF)
  - Tipografía deportiva (Bebas Neue + Inter)
  - Animaciones suaves con Framer Motion
  - Diseño responsive (Mobile First)

- **Secciones del Sitio**
  - ✅ Header fijo con menú responsive
  - ✅ Hero section con llamado a la acción
  - ✅ Sobre la academia (valores y filosofía)
  - ✅ Clases para todos los niveles
  - ✅ Horarios semanales en tabla estilizada
  - ✅ Equipo de entrenadores
  - ✅ Testimonios con carrusel
  - ✅ Contacto con formulario funcional
  - ✅ Footer completo con enlaces y redes sociales

## 🚀 Stack Tecnológico

- **React 18** - Librería de UI
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de CSS utility-first
- **Framer Motion** - Animaciones fluidas
- **Google Fonts** - Bebas Neue & Inter

## 📦 Instalación

### Requisitos previos
- Node.js 16+ 
- npm o yarn

### Pasos de instalación

1. **Clonar o navegar al directorio del proyecto**
```bash
cd koralekvarela
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Ejecutar en modo desarrollo**
```bash
npm run dev
```

El sitio estará disponible en `http://localhost:5173`

4. **Compilar para producción**
```bash
npm run build
```

5. **Previsualizar build de producción**
```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
koralekvarela/
├── public/              # Archivos estáticos
├── src/
│   ├── components/      # Componentes React
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Classes.jsx
│   │   ├── Schedule.jsx
│   │   ├── Trainers.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── data/
│   │   └── mockData.js  # Datos de horarios, entrenadores, testimonios
│   ├── App.jsx          # Componente principal
│   ├── main.jsx         # Punto de entrada
│   └── index.css        # Estilos globales
├── index.html
├── package.json
├── tailwind.config.js   # Configuración de Tailwind
├── vite.config.js       # Configuración de Vite
└── README.md
```

## 🎨 Paleta de Colores

| Color | Hex | Uso |
|-------|-----|-----|
| Negro BJJ | `#0B0B0B` | Fondo principal |
| Rojo BJJ | `#C1121F` | Acentos y CTAs |
| Blanco | `#FFFFFF` | Textos principales |

## 🔧 Personalización

### Cambiar datos de contacto
Edita el archivo `src/components/Contact.jsx` y actualiza:
- Dirección
- Teléfono / WhatsApp
- Email
- Enlaces de redes sociales

### Modificar horarios
Edita el archivo `src/data/mockData.js` en la sección `scheduleData`

### Agregar/modificar entrenadores
Edita el archivo `src/data/mockData.js` en la sección `trainersData`

### Cambiar testimonios
Edita el archivo `src/data/mockData.js` en la sección `testimonialsData`

## 🎯 Características UI/UX

- **Smooth Scrolling** - Navegación fluida entre secciones
- **Hover Effects** - Efectos interactivos en rojo
- **Animaciones** - Transiciones suaves con Framer Motion
- **Formulario Funcional** - Validación y feedback visual
- **Carrusel de Testimonios** - Navegación manual y por puntos
- **Menú Móvil** - Hamburger menu animado
- **Scrollbar Personalizada** - Estilo acorde al diseño
- **Back to Top Button** - Botón flotante para volver arriba

## 📱 Responsive Design

El sitio está optimizado para:
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Large Desktop (1280px+)

## 🔗 Enlaces Importantes

Para conectar el formulario de contacto a un backend real, modifica la función `handleSubmit` en `src/components/Contact.jsx`

## 🚀 Deploy

Este proyecto puede ser desplegado en:
- Vercel
- Netlify
- GitHub Pages
- Firebase Hosting
- Cualquier servicio de hosting estático

### Deploy en Vercel (recomendado)
```bash
npm install -g vercel
vercel
```

### Deploy en Netlify
```bash
npm run build
# Luego arrastra la carpeta 'dist' a Netlify
```

## 📝 Notas

- Las imágenes de los entrenadores usan placeholders. Reemplázalas con fotos reales.
- El formulario de contacto muestra un mensaje de éxito localmente. Conecta con un backend para funcionalidad real.
- Los enlaces de redes sociales apuntan a "#". Actualízalos con las URLs reales.

## 🎓 Créditos

Desarrollado como sitio web profesional para academias de Brazilian Jiu-Jitsu.

---

**Koralek Varela** - Domina el combate. Domina tu mente. 🥋🔥
