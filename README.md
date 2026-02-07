# TaxAudit - Sistema de Gestión de Tiempos para Consultoría Tributaria

![Version](https://img.shields.io/badge/version-1.0.0-emerald)
![React](https://img.shields.io/badge/React-18+-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue)
![License](https://img.shields.io/badge/license-MIT-green)

Sistema moderno de gestión de tiempos diseñado específicamente para firmas de consultoría tributaria en Chile. Permite el registro, seguimiento y aprobación de horas de trabajo con clasificación facturable/no facturable y flujo de aprobación integrado.

## 🌟 Características Principales

### ✅ Registro de Tiempo Completo
- **Entrada de tiempo detallada** con fecha, cliente, proyecto y actividad
- **Tipos de servicio chilenos**: Auditoría, Impuestos, Contabilidad, Asesoría, Consultoría
- **Cálculo automático de duración** entre hora inicio y fin
- **Clasificación facturable/no facturable** para análisis de rentabilidad
- **Notas internas** para observaciones adicionales

### 📊 Dashboard de Estadísticas
- **Total de horas** registradas en el período
- **Horas facturables** con porcentaje de utilización
- **Tasa de utilización** visual con indicadores de rendimiento
- **Aprobaciones pendientes** para supervisores
- **Desglose visual** de horas facturables vs. no facturables

### 🔄 Flujo de Aprobación
- **3 estados**: Borrador → Enviado → Aprobado
- **Control de acceso basado en roles** (Usuario/Admin)
- **Edición solo en estado borrador** para integridad de datos
- **Aprobación/Rechazo** exclusivo para administradores
- **Auditoría completa** con timestamps y aprobadores

### 🎨 Interfaz Moderna
- **Diseño responsive** optimizado para desktop, tablet y mobile
- **Modo oscuro/claro** con persistencia de preferencias
- **Paleta Verde Esmeralda** (#10B981) para estética financiera profesional
- **Animaciones suaves** y transiciones fluidas
- **Componentes reutilizables** con sistema de diseño consistente

### 🔍 Filtrado Avanzado
- **Rango de fechas** personalizable
- **Filtro por estado** (Borrador/Enviado/Aprobado)
- **Búsqueda por cliente** y proyecto
- **Actualización en tiempo real** de resultados

## 🚀 Tecnologías

### Core
- **React 18+** - Biblioteca UI moderna
- **TypeScript 5+** - Tipado estático para mayor seguridad
- **Vite** - Build tool ultra-rápido

### Estado y Datos
- **Zustand** - Gestión de estado ligera y eficiente
- **Zod** - Validación de esquemas con TypeScript
- **LocalStorage Persistence** - Persistencia automática de datos

### UI/UX
- **Tailwind CSS** - Framework CSS utility-first
- **Lucide React** - Iconos modernos y consistentes
- **Custom Design System** - Componentes reutilizables (Button, Card, Input, Badge)

### Routing
- **React Router DOM v6** - Navegación SPA moderna
- **Protected Routes** - Rutas protegidas por autenticación

## 📦 Instalación

### Prerrequisitos
- Node.js 18+ 
- npm o yarn

### Pasos

1. **Clonar el repositorio**
```bash
git clone https://github.com/lcontreraslf/Taxaudit.git
cd Taxaudit
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

4. **Abrir en el navegador**
```
http://localhost:5173
```

## 🔐 Credenciales de Prueba

### Usuario Administrador
- **Email**: `admin@taxaudit.cl`
- **Contraseña**: `admin123`
- **Permisos**: Aprobar/Rechazar entradas, gestión completa

### Usuario Estándar
- **Email**: `user@taxaudit.cl`
- **Contraseña**: `user123`
- **Permisos**: Crear y editar propias entradas

## 📁 Estructura del Proyecto

```
Tax-A/
├── src/
│   ├── components/
│   │   ├── layout/           # Componentes de layout (Sidebar, Header, Dashboard)
│   │   ├── sections/         # Secciones de página (Timesheet, Stats)
│   │   └── ui/              # Componentes UI reutilizables (Button, Card, Input)
│   ├── pages/
│   │   ├── dashboard/       # Páginas del dashboard
│   │   ├── HomePage.tsx     # Página pública de inicio
│   │   └── LoginPage.tsx    # Página de autenticación
│   ├── store/               # Zustand stores (auth, timesheet, theme, UI)
│   ├── lib/                 # Utilidades y schemas (Zod validation)
│   ├── types/               # Definiciones TypeScript
│   ├── App.tsx              # Componente raíz con routing
│   └── main.tsx             # Entry point
├── public/                  # Assets estáticos
├── tailwind.config.js       # Configuración Tailwind (colores personalizados)
├── vite.config.ts          # Configuración Vite
└── package.json            # Dependencias y scripts
```

## 🎯 Módulos Implementados

### ✅ Registro de Tiempo (Timesheet)
- **Componentes**: `TimesheetPage`, `TimesheetForm`, `TimesheetList`, `TimesheetStats`
- **Store**: `timesheetStore.ts` con CRUD completo
- **Validación**: `timesheetSchema.ts` con mensajes en español
- **Ruta**: `/time`

### ✅ Dashboard Principal
- **Componente**: `DashboardPage`
- **Métricas**: Estadísticas generales del sistema
- **Ruta**: `/dashboard`

### ✅ Autenticación
- **Componentes**: `LoginPage`
- **Store**: `authStore.ts` con persistencia
- **Protección**: Rutas protegidas con `ProtectedRoute`

### 🔜 Módulos Planificados
- Gestión de Clientes (CRM)
- Gestión de Proyectos
- Gestión de Usuarios
- Reportes y Exportación

## 🎨 Paleta de Colores

### Colores Principales
- **Emerald Primary**: `#10B981` - Botones, estados activos, éxito
- **Emerald Hover**: `#059669` - Estados hover/focus
- **Emerald Light**: `#34D399` - Variantes claras

### Colores de Fondo (Dark Mode)
- **Corporate Dark**: `#0B1C2D` - Fondo principal
- **Corporate Darker**: `#111827` - Fondo de cards y modales

### Colores de Texto
- **Text Primary**: `#F9FAFB` - Texto principal
- **Text Secondary**: `#D1D5DB` - Texto secundario
- **Text Muted**: `#9CA3AF` - Texto deshabilitado

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Compila para producción
npm run preview      # Preview de build de producción

# Linting
npm run lint         # Ejecuta ESLint
```

## 📝 Estándares de Código

### TypeScript
- **Strict mode** habilitado
- **Interfaces explícitas** para todos los componentes
- **Type safety** en stores y validaciones

### Componentes React
- **Functional components** con hooks
- **Props typing** con TypeScript
- **Naming convention**: PascalCase para componentes

### Estilos
- **Tailwind utility classes** como primera opción
- **Custom classes** solo cuando sea necesario
- **Responsive design** mobile-first

## 🌐 Características de Internacionalización

- **Interfaz en español** completa
- **Mensajes de validación** en español
- **Formatos de fecha** chilenos (DD/MM/YYYY)
- **Tipos de servicio** específicos para Chile

## 🔒 Seguridad

- **Autenticación basada en roles** (Usuario/Admin)
- **Rutas protegidas** con React Router
- **Validación de datos** con Zod en frontend
- **Persistencia segura** en localStorage

## 📱 Responsive Design

### Breakpoints
- **Mobile**: < 768px (diseño vertical, cards)
- **Tablet**: 768px - 1024px (diseño híbrido)
- **Desktop**: > 1024px (diseño completo con tabla)

### Características Responsive
- **Sidebar colapsable** en desktop
- **Menú hamburguesa** en mobile
- **Tablas → Cards** en mobile
- **Grid adaptativo** en formularios

## 🚧 Roadmap

### Versión 1.1 (Próximamente)
- [ ] Integración con backend (API REST)
- [ ] Exportación a Excel/PDF
- [ ] Gráficos avanzados con Chart.js
- [ ] Notificaciones en tiempo real

### Versión 1.2
- [ ] Módulo de Clientes completo
- [ ] Módulo de Proyectos
- [ ] Gestión de Usuarios
- [ ] Reportes personalizables

### Versión 2.0
- [ ] Aplicación móvil (React Native)
- [ ] Integración con sistemas contables
- [ ] API pública
- [ ] Multi-tenancy

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👥 Autores

- **Luis Contreras** - *Desarrollo Inicial* - [@lcontreraslf](https://github.com/lcontreraslf)

## 🙏 Agradecimientos

- Diseñado específicamente para firmas de consultoría tributaria en Chile
- Inspirado en las mejores prácticas de gestión de tiempo profesional
- Construido con las tecnologías más modernas de React

---

**Desarrollado con ❤️ para la industria de consultoría tributaria chilena**
