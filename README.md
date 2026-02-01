# 🛒 React E-commerce

E-commerce desarrollado con React + TypeScript + Vite siguiendo buenas prácticas de arquitectura y patrones modernos.

## ✨ Features

### 📦 Productos
- Listado de productos desde Supabase
- Búsqueda con debounce (400ms)
- Paginación (3 items por página)
- Skeleton loading durante la carga
- Filtrado por disponibilidad (inStock)

### 🛒 Carrito de Compras
- Gestión de estado global con Context API
- Persistencia en localStorage
- Agregar/eliminar productos
- Incrementar/decrementar cantidades
- Cálculo automático del total
- Contador de items en Navbar
- Iconos intuitivos (react-icons)

### 🧭 Navegación
- React Router v6
- Layout compartido (MainLayout)
- Rutas:
  - `/` - Listado de productos
  - `/cart` - Carrito de compras
  - `/checkout` - Página de checkout

## 🚀 Tech Stack

- **React 18** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **React Router v6** - Enrutamiento
- **Supabase** - Backend as a Service
- **React Icons** - Biblioteca de iconos
- **CSS Modules** - Estilos por componente

## 🏗️ Arquitectura

### Estructura de Carpetas
```
src/
├── App.tsx              # Componente principal con rutas
├── main.tsx             # Punto de entrada de la app
├── index.css            # Estilos globales
├── components/
│   ├── layout/          # Layouts y navegación
│   │   ├── MainLayout.tsx
│   │   └── Navbar.tsx
│   ├── page/            # Páginas
│   │   └── Cart.tsx
│   └── ui/              # Componentes UI reutilizables
│       ├── ProductSkeleton.tsx
│       └── ProductSkeleton.css
├── context/             # Context API
│   └── CartContext.tsx
├── features/            # Features por dominio
│   └── products/
│       ├── product.types.ts
│       ├── ProductCard.tsx
│       ├── ProductCard.css
│       ├── ProductList.tsx
│       └── ProductList.css
├── hooks/               # Custom hooks
│   ├── useCart.ts       # (deprecated - migrado a CartContext)
│   └── useProducts.ts
└── lib/                 # Configuraciones externas
    └── supabaseClient.ts
```

### Patrones Implementados
- **Context API** - Estado global del carrito compartido
- **Custom Hooks** - Lógica reutilizable (useProducts)
- **Componentes Presentacionales** - Separación de lógica y UI
- **Derived State** - Total calculado con useMemo
- **Debouncing** - Optimización de búsquedas
- **Lazy Loading** - Skeleton mientras carga
- **Type Safety** - TypeScript en todo el proyecto

## 🔧 Instalación

```bash
# Clonar el repositorio
git clone <url-del-repo>

# Instalar dependencias
npm install

# Configurar variables de entorno
# Crear archivo .env con:
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Iniciar servidor de desarrollo
npm run dev
```

## 📊 Base de Datos (Supabase)

### Tabla: `products`
```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  price NUMERIC NOT NULL,
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW()
);
```

## 🎯 Buenas Prácticas Aplicadas

- ✅ Tipado estricto con TypeScript
- ✅ Normalización de datos (snake_case → camelCase)
- ✅ Manejo de estados de carga y error
- ✅ Persistencia de datos del usuario
- ✅ Optimización de renderizados (memo)
- ✅ Clean code y separación de responsabilidades
- ✅ Componentización modular

## 📝 Scripts Disponibles

```bash
npm run dev          # Servidor de desarrollo
npm run build        # Build para producción
npm run preview      # Preview del build
npm run lint         # Linter ESLint
```

## 🔮 Próximas Mejoras

- [ ] Autenticación de usuarios
- [ ] Rutas protegidas
- [ ] Proceso de checkout completo
- [ ] Historial de pedidos
- [ ] Filtros avanzados (precio, categorías)
- [ ] Ordenamiento de productos
- [ ] Diseño responsive mejorado
- [ ] Tests unitarios y de integración

## 📄 Licencia

MIT
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
