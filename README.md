# Restaurante San José Web

Aplicación web full-stack desarrollada como **Trabajo de Fin de Grado (TFG)** del ciclo superior de **Desarrollo de Aplicaciones Multiplataforma (DAM)** en el **IES Castelar (2025)**.

El proyecto nace de una necesidad real del **Restaurante San José** (Talavera la Real, Badajoz): sustituir las anotaciones en papel y los cálculos manuales durante el servicio por una plataforma web única. Por un lado ofrece una parte pública para los clientes (carta digital, información y ubicación) y, por otro, un sistema interno tipo TPV para el personal de sala y cocina, accesible desde cualquier ordenador, tablet o móvil.

## Qué hace la aplicación

### Parte pública (Clientes y visitantes)
- **Inicio:** presentación del restaurante, horario, opiniones y una selección de raciones destacadas cargadas desde la base de datos.
- **Carta digital:** listado completo de productos organizados por categorías (entrantes, raciones de pescado y carne, bocadillos, bebidas, menús...) con precios siempre actualizados.
- **Ubicación y contacto:** mapa interactivo de Google Maps con la localización exacta del local y teléfono de contacto.
- **Registro e inicio de sesión:** creación de cuentas para clientes y acceso autenticado al sistema según el rol del usuario.

### Parte privada tipo TPV (Personal: `jefe` y `camarero`)
- **Gestión visual de mesas por zonas:** plano interactivo dividido en **Salón**, **Terraza** y **Barra**, mostrando en tiempo real qué mesas están libres (verde) y cuáles están ocupadas (amarillo).
- **Gestión de pedidos en mesa:** apertura de cuentas, añadido rápido de raciones desde una vista táctil por categorías, notas por producto, opción de dividir la cuenta entre varios comensales, cierre de mesa e impresión de tickets en PDF.
- **Pedidos para llevar (*Takeaway*):** panel independiente para gestionar comandas para recoger (incluyendo el envío directo de una cuenta desde una mesa a "para llevar"), filtros por estado (`Pendiente`, `Preparando`, `Listo`) e impresión de comandas en PDF para cocina.
- **Seguridad y control de roles:** rutas protegidas en el frontend y endpoints asegurados en el backend con Spring Security para que cada perfil (`jefe`, `camarero` o `cliente`) acceda únicamente a sus funciones.

## Tecnologías utilizadas

- **Frontend:** React + Vite, React Router DOM, Axios, Bootstrap 5, Framer Motion y jsPDF (generación de tickets y comandas en PDF).
- **Backend:** Java 17, Spring Boot (Spring Web, Spring Data JPA / Hibernate y Spring Security) y Maven.
- **Base de datos:** MySQL (`restaurante_sanjose`) con 5 tablas (`usuario`, `mesa`, `producto`, `pedido`, `pedido_detalle`) y triggers SQL para calcular y actualizar subtotales automáticamente.

## Requisitos previos para hacerlo funcionar

Antes de arrancar el proyecto en tu equipo necesitas tener instalado:
- **Java JDK 17** (o superior) y **Maven**
- **Node.js** y **npm**
- **MySQL Server** y **MySQL Workbench** (o cualquier cliente SQL)

## Cómo iniciar y ejecutar el proyecto

Para que la aplicación funcione completa, hay que levantar las tres partes en este orden:

### 1. Configurar la base de datos (MySQL)
1. Abre MySQL Workbench (o tu terminal de MySQL) y crea la base de datos:
   ```sql
   CREATE DATABASE restaurante_sanjose;
   ```
2. Importa y ejecuta el script `.sql` ubicado en la carpeta `database/` para crear las tablas (`usuario`, `mesa`, `producto`, `pedido`, `pedido_detalle`), los triggers y los datos iniciales.

### 2. Arrancar el Backend (Spring Boot)
1. Abre el archivo `backend/src/main/resources/application.properties` y comprueba que el usuario y la contraseña de MySQL coinciden con los de tu equipo:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/restaurante_sanjose?useSSL=false&serverTimezone=Europe/Madrid
   spring.datasource.username=root
   spring.datasource.password=root
   server.port=8081
   ```
2. Desde una terminal dentro de la carpeta `backend` (o dándole a **Run** en la clase principal desde IntelliJ / Spring Tool Suite), ejecuta:
   ```bash
   cd backend
   mvn spring-boot:run
   ```
3. La API quedará escuchando en `http://localhost:8081`.

### 3. Arrancar el Frontend (React + Vite)
1. Abre otra terminal dentro de la carpeta `frontend`, instala las dependencias y levanta el servidor de desarrollo:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
2. Abre el navegador y entra en:
   ```text
   http://localhost:5173
   ```

## Documentación adicional

En la carpeta `docs/` se incluyen la memoria completa del proyecto y la presentación utilizada en la defensa del TFG, donde se detallan el diseño de la base de datos, la arquitectura por capas y las pruebas funcionales del sistema.
