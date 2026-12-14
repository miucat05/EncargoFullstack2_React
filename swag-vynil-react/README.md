
# Swag Vynil - Frontend

Aplicación web de comercio electrónico desarrollada con React para la tienda Swag Vynil. Permite explorar productos, gestionar un carrito de compras, realizar compras y administrar distintas funciones de la tienda según el rol del usuario.

## 1. Tecnologías utilizadas

- React 19
- JavaScript
- Vite
- React Router
- Bootstrap 5
- Karma
- Jasmine
- Webpack
- Oxlint

## 2. Requisitos

- Node.js
- npm
- Git
- Backend de Swag Vynil disponible para las funcionalidades que requieren comunicación con el servidor.

## 3. Instalación

Clonar el repositorio:

```bash
git clone https://github.com/miucat05/EncargoFullstack2_React.git
```

Ingresar a la carpeta del frontend:

```bash
cd EncargoFullstack2_React/swag-vynil-react
```

Instalar las dependencias:

```bash
npm install
```

## 4. Configuración del backend

El frontend utiliza la variable de entorno `VITE_API_URL` para establecer la dirección del backend.

Si no se configura, utiliza por defecto:

`http://localhost:8080`

Para utilizar otra dirección, crear un archivo `.env` en la raíz del frontend:

```env
VITE_API_URL=http://localhost:8080
```

Reemplazar la dirección según el entorno donde se ejecute el backend.

## 5. Ejecución en desarrollo

Iniciar el servidor:

```bash
npm run dev
```

Vite mostrará la dirección local para acceder a la aplicación desde el navegador.

## 6. Funcionalidades principales

### Tienda pública

- Página de inicio.
- Catálogo de productos.
- Navegación por categorías.
- Detalle de productos.
- Visualización de ofertas.
- Buscador de productos.
- Blog y detalle de artículos.
- Información de la empresa.
- Página de contacto.

### Usuarios y compras

- Registro e inicio de sesión.
- Gestión de sesión mediante token JWT.
- Carrito de compras.
- Actualización y eliminación de productos.
- Checkout protegido para usuarios autenticados.
- Visualización del resultado de la compra.
- Consulta y visualización de boletas.

### Panel administrativo

El acceso está protegido según el rol del usuario.

**Administrador:**
- Panel principal.
- Gestión de productos y categorías.
- Gestión de usuarios.
- Creación y edición de usuarios.
- Historial de usuarios.
- Gestión del perfil.
- Gestión de órdenes.
- Reportes.

**Vendedor:**
- Acceso a órdenes.
- Consulta de boletas.
- Gestión de productos.

## 7. Seguridad y comunicación con el backend

- Las solicitudes HTTP se centralizan mediante `apiFetch`.
- El token se envía mediante el encabezado `Authorization: Bearer`.
- Las rutas privadas utilizan protección por sesión y roles.
- Se gestionan errores de conexión y respuestas HTTP.
- Cuando el backend rechaza un token, se elimina la sesión y se redirige al inicio de sesión.
- La aplicación contempla la renovación periódica de la sesión.

## 8. Pruebas automatizadas

Las pruebas unitarias utilizan Karma, Jasmine y Webpack, ejecutándose en Chrome Headless.

Ejecutar las pruebas en modo interactivo:

```bash
npm test
```

Ejecutar las pruebas una sola vez, en modo CI:

```bash
npm run test:ci
```

### Resultados de las pruebas

Última ejecución CI:

- Pruebas ejecutadas: 101.
- Pruebas aprobadas: 101.
- Pruebas fallidas: 0.

### Cobertura de código

| Métrica | Resultado |
|---|---:|
| Statements | 90,38 % |
| Branches | 84,72 % |
| Functions | 88,09 % |
| Lines | 91,07 % |

Los informes se generan en la carpeta `coverage/`:

- `coverage/html/`: informe HTML.
- `coverage/lcov/`: archivos de cobertura LCOV.

Para consultar el informe HTML, abrir `coverage/html/index.html` en el navegador.

## 9. Compilación de producción

Generar los archivos optimizados:

```bash
npm run build
```

Los archivos generados se almacenan en la carpeta `dist/`.

Para ejecutar una vista previa:

```bash
npm run preview
```

## 10. Análisis estático

Ejecutar Oxlint:

```bash
npm run lint
```

Último resultado:

- 0 errores.
- 14 advertencias.

## 11. Estructura del proyecto

```text
src/
├── admin/          # Vistas del panel administrativo
├── api/            # Comunicación con el backend
├── assets/         # Recursos gráficos
├── components/     # Componentes reutilizables
├── context/        # Contextos globales
├── data/           # Servicios y datos
├── pages/          # Páginas de la tienda
├── styles/         # Estilos
└── utils/          # Funciones auxiliares y validaciones
```

## 12. Repositorio

Frontend: https://github.com/miucat05/EncargoFullstack2_React.git

---

Proyecto académico Swag Vynil.
