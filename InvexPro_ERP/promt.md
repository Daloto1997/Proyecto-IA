Promt inicial 

Contexto: Estoy trabajando en una aplicación web Sistema de Gestión de Inventarios Empresarial que simule la gestión de inventario de una empresa, permitiendo controlar productos, movimientos y reportes usando HTML, CSS Framework, JavaScript y localStorage.
Rol: actúa como un desarrollador senior 
Tarea: Genera una app de inventarios que permita realizar las siguientes funcionalidades: 
Funcionalidades Obligatorias:
- Ingreso a la app con nombre de usuario y contraseña, botón de iniciar sesión y crear usuario.
- Opción Crear usuarios, debe permitir crear un nuevo usuario, utilizar el local storage para almacenarlo, nombre, celular, nombre de usuario, Rol (Administrador, Empledo), contraseña nueva, confirmar contraseña (estas deben coincidir) y botones crear usuario, cancelar. 

Cuando se ingrese a la interfaz esta debe tener las siguientes opciones:
- Crear productos, con los siguientes campos, referencia- nombre del producto – foto del producto – categoría del producto, botónes guardar, editar y cancelar, debe permitir Crear, editar y eliminar productos.

-Opción movimientos de inventario, en esta opción debe tener cuatro opciones adicionales, entrada de inventario, salida de inventario, consultar movimientos de inventario y consultar inventario. 
La opción entrada de inventario debe conectar con la base de datos del local storage de productos para que permita seleccionar el producto e ingresar el numero de unidades ingresar, botones guardar y cancelar.
La opción salida de inventario debe conectar con la base de datos del local storage de productos para que permita seleccionar el producto e ingresar el numero de unidades a salir, botones guardar y cancelar.
La opción consultar movimientos de inventario debe permitir ver el histórico de los movimientos generados, entras y salidas de inventario por fecha y numero de unidades, botón cerrar. 
La opción consultar inventario debe permitir consultar por producto la cantidad de inventario que tiene actualmente el inventario, puede también tener acceso a la opción consultar movimientos. Tener buscadores por nombre de producto y referencias.

-Opcion a panel de estadísticas, este panel debe permitir ver el bajo stock de los inventarios y mas movimientos. 

Existen 2 perfiles (rol)
El Perfil Administrador tendrá permisos para: 
- Crear, editar y eliminar productos.
- Definir categorías.
- Visualizar todo el inventario.
- Ver historial completo de movimientos.
- Acceder a panel de estadísticas (productos con bajo stock, más movimientos, etc.).
El Perfil Empleado tendrá permisos para: 
- Registrar entradas de productos (compra).
- Registrar salidas (venta o pérdida).
- Consultar inventario disponible.
- No puede eliminar productos.

Puedes crearle nombre a la aplicación, y colocar diferentes botones que hagan falta. 
Restricciones:
Utiliza: local storage, programación orientada a Objetos especialmente la herencia y el polimorfismo el Entorno de Desarrollo se implementará para la web utilizando las siguientes tecnologías: o Frontend: HTML5, CSS3 y JavaScript en el Backend Se utilizará JavaScript para manejar la lógica de negocio y la persistencia de datos Diseño: La interfaz de usuario debe tener un diseño profesional, novedoso, didáctico, responsivo, que sea intuitivo y fácil de usar para los usuarios. - El diseño debe ser novedoso y atractivo tomar como referencia ERP de empresas para el manejo las opciones de manejo de inventario, la experiencia de usuario debe ser fácil. 
Formato:
Debes entregar archivos HTML, CSS, JavaScript

________________________________________________________________________________
Promt final 

Actúa como un Desarrollador Senior Full Stack especializado en desarrollo de aplicaciones web empresariales, con experiencia en arquitectura limpia, Programación Orientada a Objetos (POO), herencia, polimorfismo y diseño de interfaces tipo ERP modernas.
Te daré propina si entregas una solución bien estructurada, profesional y modular.
NIVEL 1 – CONTEXTO GENERAL (Prompt Priming Estratégico)
Estoy desarrollando una aplicación web llamada (puedes proponer un nombre profesional) que simule un Sistema de Gestión de Inventarios Empresarial.
El sistema debe:
- Simular el manejo real de inventarios de una empresa.
- Trabajar exclusivamente con HTML5, CSS3 (puedes usar un framework CSS moderno) y JavaScript.
- Utilizar localStorage como mecanismo de persistencia.
- Aplicar Programación Orientada a Objetos (POO), incluyendo:
  - Clases
  - Herencia
  - Polimorfismo
  - Encapsulamiento
- Implementar separación clara entre lógica de negocio y manejo del DOM.
El resultado debe entregarse en archivos separados:
- index.html
- styles.css
- app.js (o estructura modular si lo consideras necesario)
 NIVEL 2 – ARQUITECTURA Y REQUISITOS FUNCIONALES
1.	Autenticación y Gestión de Usuarios
Implementar:
- Login con usuario y contraseña
- Botones: Iniciar sesión / Crear usuario
Formulario Crear Usuario:
Campos:
- Nombre completo
- Celular
- Nombre de usuario
- Rol (Administrador | Empleado)
- Contraseña
- Confirmar contraseña (validar coincidencia)
Requisitos:
- Almacenar usuarios en localStorage
- Validaciones de formulario
- Control de acceso según rol
- Manejo de sesiones simuladas
2. Panel Principal (Dashboard)
Al iniciar sesión debe mostrar un panel con navegación clara tipo ERP con las siguientes opciones:
Gestión de Productos
Campos:
- Referencia
- Nombre
- Foto
- Categoría

Botones:
- Guardar
- Editar
- Eliminar
- Cancelar

Requisitos:
- CRUD completo
- Persistencia en localStorage
- Uso de clases Producto
- Gestión de categorías

Movimientos de Inventario
Submódulos:
1. Entrada de inventario
   - Selección de producto (desde localStorage)
   - Cantidad a ingresar
   - Guardar / Cancelar
2. Salida de inventario
   - Selección de producto
   - Cantidad a descontar
   - Validar que no supere stock disponible
   - Guardar / Cancelar
3. Consultar movimientos
   - Historial de entradas y salidas
   - Mostrar fecha, tipo de movimiento y cantidad
   - Botón cerrar
   - Filtros opcionales por fecha o producto

4. Consultar inventario
   - Mostrar stock actual por producto
   - Buscador por nombre
   - Buscador por referencia
   - Acceso directo al historial de movimientos del producto
Panel de Estadísticas
Debe mostrar:
- Productos con bajo stock (define umbral configurable)
- Productos con más movimientos
- Indicadores visuales (gráficos simples si es posible)
5. Control de Roles (Muy Importante)
Perfil Administrador:
- Crear, editar y eliminar productos
- Definir categorías
- Ver todo el inventario
- Ver historial completo
- Acceder a estadísticas

Perfil Empleado:
- Registrar entradas
- Registrar salidas
- Consultar inventario
- No puede eliminar productos
- No puede acceder al panel de estadísticas

Implementar validación de permisos basada en clases (ej: clase Usuario → Administrador / Empleado usando herencia).
NIVEL 3 – DISEÑO Y EXPERIENCIA DE USUARIO

El diseño debe:
- Ser profesional y moderno
- Inspirado en sistemas ERP empresariales
- Ser responsivo
- Tener navegación clara tipo sidebar
- Ser intuitivo y didáctico
- Aplicar buenas prácticas de UX/UI

Puedes:
- Proponer nombre a la aplicación
- proponer nombre de la empresa y productos almacenados.
- crear productos de muestra. 
- Agregar botones o mejoras que consideres necesarias
- Agregar mejoras estructurales sin romper los requisitos
REQUISITOS TÉCNICOS AVANZADOS
- Aplicar principios SOLID cuando sea posible
- Separar lógica de:
  - Gestión de usuarios
  - Gestión de productos
  - Gestión de inventario
- Implementar patrón básico tipo MVC si lo consideras adecuado
- Manejar errores y validaciones correctamente
- Código limpio, comentado y escalable

FORMATO DE ENTREGA
Debes entregar:
1. index.html completo
2. styles.css completo
3. app.js completo
4. Explicación breve de la arquitectura aplicada (puedes comentar el código en español)
5. Explicación de cómo se aplicó herencia y polimorfismo
6. Explicación del manejo de localStorage
7. Instrucciones para ejecutar el sistema
Piensa paso a paso antes de construir la solución.
Diseña primero la arquitectura y luego implementa.
