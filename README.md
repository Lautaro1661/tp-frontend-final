# MateA — Migración a React

Migración del proyecto **MateA** (cursos en línea) de HTML/CSS estático a una
aplicación **React** con componentes, estado y navegación, usando **Vite**.

## 🚀 Cómo ejecutar el proyecto

1. Cloná el repositorio:
   ```bash
   git clone <URL-DEL-REPO>
   cd matea-react
   ```
2. Instalá las dependencias:
   ```bash
   npm install
   ```
3. Levantá el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abrí en el navegador la URL que muestra la terminal (por defecto
   `http://localhost:5173`).

## 📁 Estructura del proyecto

```
src/
├── components/    → Navbar, Layout, Cards, Gallery, Contact, Footer
├── pages/         → Home, Cursos, Categorias, Ingresar
├── styles/        → un CSS por componente/página
├── assets/        → imágenes del sitio
└── hooks/         → useScrollTop (custom hook)
```

## 🧩 Componentes

| Componente | Descripción |
|---|---|
| **Navbar** | Barra de navegación con links activos (React Router `NavLink`). |
| **Layout** | Contenedor principal: renderiza Navbar + Footer y el contenido dinámico de cada página vía `<Outlet />`. |
| **Cards** | Componente reutilizable para mostrar información (imagen opcional, título, texto). Usado en Home ("Razones para elegirnos") y en Cursos. |
| **Gallery** | Muestra las tarjetas de categorías con imagen, etiqueta y link a Cursos. |
| **Contact** | Formulario de registro controlado con `useState`, maneja submit/reset. |
| **Footer** | Pie de página reutilizable en todas las vistas. |

## ⚡ Interactividad

El formulario de la página **Ingresar** (`Contact.jsx`) usa `useState` para
manejar todos los campos. Al enviar, se previene el comportamiento por
defecto y los datos se muestran por consola. El botón "Resetear" limpia el
estado del formulario.

## 🛣️ Navegación

Se usa **React Router v6** con las siguientes rutas:

- `/` → Inicio
- `/cursos` → Cursos más vendidos
- `/categorias` → Categorías
- `/ingresar` → Registro

## 🪝 Custom Hook

`useScrollTop`: lleva el scroll al tope de la página cada vez que cambia la
ruta, para que la navegación entre páginas se sienta prolija.

## 🛠️ Tecnologías

- React 18 + Vite
- React Router DOM v6
- Bootstrap 5 (vía CDN, para el carrusel de la Home)
