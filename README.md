# Alrededor de los EE. UU. - Registro y autorización

## Descripción

Aplicación React (Vite) 'Alrededor de los EE. UU.' con registro e inicio de
sesión de usuarios. Solo los usuarios autorizados ven el perfil y las
tarjetas; los demás son enviados a la página de inicio de sesión.

## Funcionalidad

- /signup: registro de usuarios (correo y contraseña)
- /signin: inicio de sesión; el token (JWT) se guarda en localStorage
- /: perfil y tarjetas, solo para usuarios autorizados (ruta protegida)
- Un aviso (InfoTooltip) informa si el registro o el inicio de sesión salió
  bien o mal
- Al volver a abrir el sitio se revisa el token guardado, así que no hace
  falta iniciar sesión otra vez
- 'Cerrar sesión' borra el token y lleva a /signin
- Se conserva todo lo anterior: editar perfil y avatar, agregar y eliminar
  tarjetas, dar y quitar 'me gusta'
- El encabezado cambia según el usuario: visitantes ven 'Regístrate' o
  'Iniciar sesión'; usuarios autorizados ven su correo y 'Cerrar sesión'
- Validación de formularios con JavaScript (login, registro, editar perfil,
  avatar y nueva tarjeta): mensajes de error debajo de cada campo y botón
  deshabilitado hasta que los datos sean válidos, así no se envían datos
  inválidos
- Diseño adaptable a pantallas pequeñas

## Tecnologías y técnicas

- React 19 y Vite
- React Router v5 (Switch, Route, Redirect, Link, useHistory, useLocation)
- Componente de orden superior ProtectedRoute para proteger rutas
- Context API (CurrentUserContext) y estado elevado en App
- Hooks (useState, useEffect, useContext, useRef) y un hook propio,
  useFormValidation, que usa la API de validación del navegador
- fetch con clase Api y módulo utils/auth.js para registro y autorización
- JWT guardado en localStorage
- Oxlint
- HTML, CSS con metodología BEM y diseño responsive

## Cómo ejecutarlo

- npm install
- npm run dev: inicia el proyecto en localhost:3000
- npm run build: genera la versión para producción
- npm run lint: revisa el código con Oxlint
