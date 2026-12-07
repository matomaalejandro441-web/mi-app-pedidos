# 🍔 Mi App de Pedidos

## 📌 Descripción del proyecto

Mi App de Pedidos es una aplicación móvil desarrollada con React Native y Expo, que permite visualizar un producto, seleccionar la cantidad deseada y calcular automáticamente el valor total del pedido.

El proyecto busca implementar componentes reutilizables y una interfaz adaptable a los temas claro y oscuro del dispositivo.

## 🎯 Objetivo

Desarrollar una aplicación de pedidos utilizando React Native, aplicando componentes visuales, manejo de estados y diseño adaptable mediante componentes temáticos.

## 🛠️ Tecnologías utilizadas

- **React Native:** desarrollo de interfaces móviles.
- **Expo:** entorno de desarrollo para aplicaciones móviles.
- **TypeScript:** lenguaje utilizado para el desarrollo.
- **Expo Router:** navegación de la aplicación.
- **React Hooks (useState):** manejo de estados.
- **StyleSheet:** creación y organización de estilos.
- **Git y GitHub:** control de versiones del proyecto.

## 📱 Funcionalidades principales

1. Visualización de la hamburguesa clásica.
2. Presentación del precio del producto.
3. Botón para aumentar la cantidad de productos.
4. Botón para disminuir la cantidad de productos.
5. Control para evitar cantidades negativas.
6. Resumen del pedido.
7. Cálculo automático del total a pagar.
8. Adaptación de colores al modo claro y oscuro.
9. Componentes reutilizables mediante ThemedView y ThemedText.

## 💰 Precio del producto

| Producto | Precio |
|---|---:|
| Hamburguesa Clásica | $18.000 COP |

El total se calcula multiplicando el precio del producto por la cantidad seleccionada.

**Fórmula:**

Total = Precio × Cantidad

## 📂 Estructura del proyecto

```text
mi-app-pedidos/
│
├── assets/
│
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   ├── index.tsx
│   │   └── explore.tsx
│   │
│   ├── components/
│   │   ├── ThemedView.tsx
│   │   └── ThemedText.tsx
│   │
│   ├── constants/
│   │
│   └── hooks/
│
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## ⚙️ Instalación

### 1. Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### 2. Ingresar a la carpeta

```bash
cd mi-app-pedidos
```

### 3. Instalar las dependencias

```bash
npm install
```

### 4. Iniciar Expo

```bash
npx expo start
```

Para abrir la aplicación en el navegador se puede presionar la tecla `w` en la terminal de Expo.

## 🧩 Componentes principales

**ThemedView**

Componente encargado de adaptar el color de fondo según el tema del dispositivo.

**ThemedText**

Componente encargado de adaptar el color de los textos según el tema claro u oscuro.

**Index**

Pantalla principal donde se encuentra el producto, los controles de cantidad y el resumen del pedido.

## 🧠 Conceptos aplicados

- Componentes funcionales.
- Props y estilos.
- Manejo de estados con useState.
- Eventos onPress.
- Renderizado de información dinámica.
- Condicionales para adaptar los temas.
- Organización de componentes reutilizables.

## 🔄 Control de versiones

El desarrollo del proyecto se realiza mediante Git, registrando los avances utilizando commits para mantener un historial organizado de los cambios.

## 👨‍💻 Autor

Proyecto académico desarrollado como práctica de programación de aplicaciones móviles con React Native y Expo.

## 📄 Conclusión

El desarrollo de Mi App de Pedidos permite aplicar conocimientos fundamentales de React Native, comprendiendo el funcionamiento de los componentes, el manejo de estados y la creación de interfaces adaptables.

Además, permite fortalecer el uso de herramientas de desarrollo y control de versiones mediante Git y GitHub.