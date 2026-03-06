# Nannys Home - Política de Seguridad y Privacidad

Sitio web Next.js con las políticas de privacidad de **Nannys Home**, separadas por rol.

## Rutas

| URL | Descripción |
|-----|-------------|
| `/` | Redirige automáticamente a `/clientes` |
| `/clientes` | Política para clientes (familias) |
| `/nineras` | Política para niñeras |

## Instalación

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## Producción

```bash
npm run build
npm start
```

## Tecnologías

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- Fuentes: Plus Jakarta Sans + DM Serif Display (Google Fonts)

## Estructura

```
app/
  page.tsx          # Redirect a /clientes
  layout.tsx        # Layout raíz con fuentes
  globals.css       # Estilos globales + Tailwind
  clientes/
    page.tsx        # Política para clientes
  nineras/
    page.tsx        # Política para niñeras
components/
  Header.tsx        # Header con logo
  PolicyLayout.tsx  # Layout compartido con tabs
  PolicySection.tsx # Componentes de sección, tabla, listas
```

## Integración con App Móvil

Las URLs de cada política son independientes y accesibles directamente:
- Clientes: `https://tu-dominio.com/clientes`
- Niñeras: `https://tu-dominio.com/nineras`
