# TaskBoard - Gestión de Tareas Moderna

Nota Importante: La carpeta node_modules no esta en este repositorio por la cantidad de archivos que conlleva pero se instala sola al instalar react (si da algun proplema de ejecucion, habria que buscar el modulo necesario, el cual seria facil instalar)

TaskBoard es una aplicación de gestión de tareas construida con React y Redux, con un diseño moderno y funcionalidades útiles para organizar tus tareas diarias.

## 🚀 Características

### Diseño Moderno
- Tema oscuro con acentos en púrpura y turquesa
- Interfaz limpia y minimalista
- Diseño responsivo con grid layout
- Animaciones y transiciones suaves
- Tipografía optimizada (Inter)

### Funcionalidades
- Crear, completar y eliminar tareas
- Filtrar tareas por estado (todas/pendientes/completadas)
- Búsqueda de tareas en tiempo real
- Contador de progreso con barra visual
- Persistencia automática (localStorage)
- Ordenamiento inteligente (tareas pendientes primero)

## 💻 Tecnologías

- React
- Redux para gestión de estado
- Vite como bundler
- CSS moderno (variables, gradientes, animations)

## 🏃‍♂️ Cómo ejecutar

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar en modo desarrollo:
```bash
npm run dev
```

3. Abrir http://localhost:5173 en tu navegador

## 🎨 Decisiones de diseño

### Paleta de colores
- Fondo: Navy profundo (#0f172a)
- Acento primario: Púrpura (#7c3aed)
- Acento secundario: Turquesa (#0ea5a4)
- Texto: Blanco suave (#e6eef8)
- Muted: Gris azulado (#94a3b8)

### UX/UI
- Layout de dos columnas en desktop para mejor organización
- Tarjetas con efecto glassmorphism sutil
- Botones con gradientes y sombras suaves
- Feedback visual en interacciones
- Mensajes contextuales según filtros/búsqueda

### Arquitectura
- Componentes modulares
- Estado centralizado en Redux
- Persistencia automática con localStorage
- CSS modular con clases reutilizables
