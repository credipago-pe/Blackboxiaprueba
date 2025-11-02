# EnvíosExpress - Plataforma de Envíos Perú-Colombia

Una aplicación web moderna y completa para gestionar envíos internacionales de Perú a Colombia con seguimiento en tiempo real.

## 🚀 Características

### Funcionalidades Principales

- ✅ **Conversión de Moneda en Tiempo Real**: Visualiza el tipo de cambio actualizado entre PEN y COP
- ✅ **Calculadora de Costos**: Calcula automáticamente costos de envío e impuestos (19% IVA Colombia)
- ✅ **Generación de QR para Pagos**: Código QR único para cada transacción
- ✅ **Sistema de Seguimiento**: 5 estados con timeline visual y tiempos estimados
  - Pendiente de Pago
  - Pago Confirmado
  - En Tránsito
  - En Aduana
  - Entregado
- ✅ **Historial Completo**: Búsqueda y filtrado de envíos
- ✅ **Gestión de Perfil**: Actualización de datos personales
- ✅ **Dashboard Interactivo**: Estadísticas y accesos rápidos
- ✅ **Diseño Responsivo**: Optimizado para móviles, tablets y desktop
- ✅ **Sistema de Notificaciones**: Simulado para web (preparado para integración móvil)

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 14 con App Router
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Generación QR**: qrcode
- **Base de Datos**: Simulada en memoria (lista para integración con DB real)

## 📦 Instalación

```bash
# Navegar al directorio del proyecto
cd envios-app

# Instalar dependencias (ya instaladas)
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build

# Ejecutar en producción
npm start
```

## 🎯 Uso de la Aplicación

### 1. Registro e Inicio de Sesión

- Accede a `/auth/register` para crear una cuenta
- O usa la cuenta demo: `demo@envios.com`

### 2. Crear un Nuevo Envío

1. Ve a "Nuevo Envío" desde el dashboard
2. **Paso 1**: Selecciona la moneda (PEN o COP) e ingresa el monto
3. Visualiza el cálculo automático de:
   - Conversión de moneda
   - Costo de envío (basado en el monto)
   - Impuestos (19% IVA)
   - Total a pagar
4. **Paso 2**: Completa los datos del destinatario en Colombia
5. **Paso 3**: Genera el código QR para pago

### 3. Realizar el Pago

- Escanea el código QR con tu app bancaria
- Usa la referencia de pago proporcionada
- Confirma el pago en la plataforma

### 4. Seguimiento del Envío

- Accede al detalle del envío desde el dashboard o historial
- Visualiza el timeline con todos los estados
- Simula actualizaciones de estado (botón "Simular Actualización")
- Descarga el comprobante cuando el envío esté entregado

### 5. Gestión de Perfil

- Actualiza tu información personal
- Configura preferencias de notificaciones
- Cambia tu contraseña

## 📱 Estructura del Proyecto

```
envios-app/
├── app/
│   ├── api/                    # API Routes
│   │   ├── exchange-rate/      # Conversión de moneda
│   │   ├── shipping/           # Gestión de envíos
│   │   │   └── calculate/      # Cálculo de costos
│   │   └── payment/            # Generación de QR
│   ├── auth/                   # Autenticación
│   │   ├── login/
│   │   └── register/
│   ├── dashboard/              # Panel principal
│   ├── envio/                  # Gestión de envíos
│   │   ├── nuevo/              # Crear envío
│   │   └── [id]/               # Detalle y seguimiento
│   │       └── pago/           # Página de pago
│   ├── historial/              # Historial de envíos
│   ├── perfil/                 # Perfil de usuario
│   └── layout.tsx              # Layout principal
├── components/
│   ├── ui/                     # Componentes reutilizables
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   └── Timeline.tsx
│   └── layout/
│       └── Navbar.tsx          # Barra de navegación
├── lib/
│   ├── data.ts                 # Base de datos simulada
│   └── utils.ts                # Funciones utilitarias
└── types/
    └── index.ts                # Definiciones TypeScript
```

## 🎨 Características de Diseño

- **Paleta de Colores**: Azul y púrpura con gradientes modernos
- **Tipografía**: Inter (Google Fonts)
- **Componentes**: UI personalizada sin dependencias de iconos
- **Animaciones**: Transiciones suaves y estados hover
- **Accesibilidad**: Focus states y contraste adecuado

## 🔄 Flujo de Estados del Envío

1. **Pendiente de Pago**: Esperando confirmación de pago
2. **Pago Confirmado**: Pago verificado, preparando envío (1 día estimado)
3. **En Tránsito**: Paquete en camino a Colombia (5 días estimados)
4. **En Aduana**: Proceso de aduana en Colombia (2 días estimados)
5. **Entregado**: Envío completado exitosamente

## 💰 Cálculo de Costos

### Costo de Envío (basado en monto en PEN)
- Hasta S/ 100: S/ 15
- S/ 101 - S/ 500: S/ 25
- S/ 501 - S/ 1,000: S/ 40
- S/ 1,001 - S/ 5,000: S/ 75
- Más de S/ 5,000: S/ 100

### Impuestos
- 19% IVA (Colombia) sobre el monto convertido a COP

### Tipo de Cambio (Simulado)
- 1 PEN = 1,250.50 COP
- 1 COP = 0.0008 PEN

## 🔐 Seguridad

- Autenticación simulada (lista para integración con NextAuth.js o similar)
- Validación de formularios en cliente y servidor
- Referencias únicas de pago
- Datos sensibles no expuestos en el cliente

## 🚀 Próximos Pasos para Producción

1. **Base de Datos**: Integrar PostgreSQL, MongoDB o similar
2. **Autenticación Real**: Implementar NextAuth.js o Auth0
3. **API de Tipo de Cambio**: Integrar API real (ej: exchangerate-api.com)
4. **Pasarela de Pago**: Integrar Stripe, PayPal o pasarela local
5. **Notificaciones Push**: Implementar Firebase Cloud Messaging
6. **Generación de PDF**: Usar jsPDF o similar para comprobantes
7. **Email**: Integrar SendGrid o similar para notificaciones
8. **Tracking Real**: Integrar con API de courier
9. **Tests**: Agregar Jest y React Testing Library
10. **CI/CD**: Configurar GitHub Actions o similar

## 📄 Licencia

Este proyecto es un prototipo funcional para demostración.

## 👨‍💻 Desarrollo

Desarrollado con Next.js 14, TypeScript y Tailwind CSS.

---

**Nota**: Esta es una aplicación de demostración. Los datos se almacenan en memoria y se perderán al recargar la página. Para producción, se requiere integración con una base de datos real y servicios de pago.
