# SwiftSave Helpdesk - Testing Guide

## Instalación de dependencias de testing

```bash
cd frontend
npm install --save-dev vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

## Ejecutar pruebas

```bash
# Ejecutar todas las pruebas
npm run test

# Ejecutar pruebas en modo watch
npm run test:watch

# Ejecutar pruebas con cobertura
npm run test:coverage
```

## Scripts disponibles

Agrega estos scripts a tu `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "test": "vitest",
    "test:watch": "vitest --watch",
    "test:coverage": "vitest --coverage"
  }
}
```

## Estructura de pruebas

Las pruebas están organizadas en `src/__tests__/`:

- **Home.test.tsx**: Pruebas del componente Home
  - Renderización del título
  - Carga de casos desde API
  - Cálculo de estadísticas
  - Toggle de dark/light mode
  - Validación de datos de casos
  - Formato de presentación

## Pruebas implementadas

### Componente Home

✅ Renderización del título SwiftSave Helpdesk
✅ Carga de casos desde API
✅ Cálculo correcto del total de casos
✅ Cálculo correcto de casos por estado
✅ Cálculo correcto del monto total
✅ Presencia del botón de cambio de modo
✅ Funcionalidad del botón de cambio de modo

### Validación de datos

✅ Validación de campos requeridos en un caso
✅ Validación de formato de email
✅ Validación de documento como número positivo
✅ Validación de monto como número positivo

### Formato y presentación

✅ Formateo de montos con separadores de miles
✅ Cálculo de porcentajes
✅ Formateo de fechas en español

## Notas

- Las pruebas usan mocks de la API para evitar dependencias externas
- Se utiliza React Testing Library para testing de UI
- Vitest proporciona ejecución rápida y soporte para módulos ES6
- El ambiente de prueba es jsdom para simular el navegador
