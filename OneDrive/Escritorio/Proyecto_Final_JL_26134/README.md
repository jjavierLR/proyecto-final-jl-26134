# Proyecto Final Backend Node.js (26134)

🚀 Proyecto Final – Backend con Node.js, Express y Firebase
Este proyecto implementa una API REST completa utilizando Node.js, Express, Firebase Firestore y JWT para autenticación.
Forma parte del curso Back-End / Node JS – Comisión 26134.

 ## 📂 Estructura del Proyecto
Código
Proyecto_Final_JL_26134/
│
├── src/
│   ├── config/
│   │   └── firebase.config.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   └── products.controller.js
│   ├── middlewares/
│   │   └── auth.middleware.js
│   ├── models/
│   │   └── products.model.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   └── products.routes.js
│   └── services/
│       ├── auth.service.js
│       └── products.service.js
│
├── .env
├── .env-example
├── index.js
├── package.json
└── README.md
🔧 Tecnologías utilizadas
Node.js

Express

Firebase Firestore

JWT (jsonwebtoken)

Thunder Client / Postman

dotenv

cors

 ## 🔐 Autenticación con JWT
El proyecto implementa autenticación basada en JSON Web Tokens.

 ### ✔️ Generación del token
El token se genera en:

Código
POST /auth/login
Credenciales válidas (según la clase):

json
{
  "email": "admin@empresa.com",
  "password": "123456"
}
Respuesta:

json
{
  "email": "admin@empresa.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
 ### ✔️ Uso del token
En rutas protegidas:

Código
Authorization: Bearer TU_TOKEN
📌 Rutas de Autenticación
🔹 Login
POST /auth/login

Devuelve un token JWT válido por 1 hora.

 ### 🛒 Rutas de Productos
📍 Públicas
Método	Endpoint	Descripción
GET	/api/products	Obtiene todos los productos
GET	/api/products/:id	Obtiene un producto por ID


🔐 Protegidas (requieren JWT)
Método	Endpoint	Descripción
POST	/api/products/create	Crea un producto
PUT	/api/products/:id	Actualiza un producto
DELETE	/api/products/:id	Elimina un producto


🧪 Ensayos de la API (GET / POST / PUT / DELETE)
A continuación se documentan las pruebas reales realizadas sobre la API utilizando Thunder Client, siguiendo el flujo del proyecto y las clases del curso 26134.

 ## 🔹 1. LOGIN – Obtener Token (JWT)
POST /auth/login

Request
json
{
  "email": "admin@empresa.com",
  "password": "123456"
}
Response
json
{
  "email": "admin@empresa.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
Este token se utiliza en todas las rutas protegidas:

Código
Authorization: Bearer TU_TOKEN
## 🔹 2. GET – Obtener todos los productos
GET /api/products

Response (ejemplo real)
json
[
  {
    "id": "9IdBTq6Mi1N1gkOOGta",
    "nombre": "Producto de prueba",
    "precio": 999
  }
]
## 🔹 3. GET – Obtener producto por ID
GET /api/products/9IdBTq6Mi1N1gkOOGta

Response
json
{
  "id": "9IdBTq6Mi1N1gkOOGta",
  "nombre": "Producto de prueba",
  "precio": 999
}
## 🔹 4. POST – Crear producto (protegida)
POST /api/products/create

Headers
Código
Authorization: Bearer TU_TOKEN
Content-Type: application/json
Request
json
{
  "nombre": "Producto de prueba",
  "precio": 999
}
Response
json
{
  "id": "BeisalIgS8P1CSTucGkd",
  "nombre": "Producto de prueba",
  "precio": 999
}
##🔹 5. PUT – Actualizar producto (protegida)
PUT /api/products/9IdBTq6Mi1N1gkOOGta

Headers
Código
Authorization: Bearer TU_TOKEN
Content-Type: application/json
Request
json
{
  "nombre": "Producto actualizado",
  "precio": 1500
}
Response (real)
json
{
  "status": 200,
  "message": "Producto actualizado",
  "data": {
    "id": "9IdBTq6Mi1N1gkOOGta",
    "nombre": "Producto actualizado",
    "precio": 1500
  }
}
##🔹 6. DELETE – Eliminar producto (protegida)
DELETE /api/products/BeisalIgS8P1CSTucGkd

Headers
Código
Authorization: Bearer TU_TOKEN
Response
json
{
  "status": 200,
  "message": "Producto eliminado"
}
##🔹 7. Errores manejados correctamente
Token inválido
json
{
  "status": 401,
  "message": "Token inválido"
}
Producto no encontrado
json
{
  "status": 404,
  "message": "Producto no encontrado"
}


🗄️ Base de Datos: Firebase Firestore

<img width="1350" height="715" alt="image" src="https://github.com/user-attachments/assets/8e944c7f-abda-4cc2-9cfc-0c825742db06" />



Colección utilizada:

Código
products
Cada documento contiene:

json
{
  "nombre": "string",
  "precio": number,
  "descripcion": "string (opcional)"
}
⚙️ Variables de entorno (.env)
env

PORT=3000
JWT_SECRET=super_secreto_26134

FIREBASE_API_KEY=TU_API_KEY
FIREBASE_AUTH_DOMAIN=TU_AUTH_DOMAIN
FIREBASE_PROJECT_ID=TU_PROJECT_ID
FIREBASE_STORAGE_BUCKET=TU_BUCKET
FIREBASE_MESSAGING_SENDER_ID=TU_SENDER_ID
FIREBASE_APP_ID=TU_APP_ID



## 🔐 Flujo de Autenticación JWT (Diagrama)
txt
┌──────────────────────────────┐
│        Cliente (Front)        │
└──────────────┬───────────────┘
               │
               │ 1. Enviar credenciales
               │    POST /auth/login
               ▼
┌──────────────────────────────┐
│     Auth Controller           │
└──────────────┬───────────────┘
               │
               │ 2. Llama a loginService(email, password)
               ▼
┌──────────────────────────────┐
│      Auth Service             │
│  - Valida usuario fijo        │
│  - Genera JWT (1h)            │
└──────────────┬───────────────┘
               │
               │ 3. Devuelve { email, token }
               ▼
┌──────────────────────────────┐
│        Cliente (Front)        │
│  Guarda token (localStorage)  │
└──────────────┬───────────────┘
               │
               │ 4. Enviar token en headers
               │    Authorization: Bearer <token>
               ▼
┌──────────────────────────────┐
│     auth.middleware.js        │
│  - Verifica formato           │
│  - Verifica firma JWT         │
│  - Verifica expiración        │
│  - Decodifica payload         │
└──────────────┬───────────────┘
               │
               │ 5. Si es válido → next()
               │    Si no → 401 Token inválido
               ▼
┌──────────────────────────────┐
│   Rutas protegidas (CRUD)     │
│  /api/products/create         │
│  /api/products/:id            │
│  /api/products/:id (DELETE)   │
└──────────────┬───────────────┘
               │
               │ 6. Controller → Service → Model
               ▼
┌──────────────────────────────┐
│     Firebase Firestore        │
│  - Crea / Actualiza / Elimina │
│    documentos en "products"   │
└──────────────────────────────┘

## 🧩 Explicación breve del flujo:

El usuario inicia sesión con email y password.

El backend genera un JWT firmado con JWT_SECRET.

El cliente guarda ese token.

Para acceder a rutas protegidas, envía el token en el header.

El middleware valida el token antes de permitir el acceso.

Si es válido, el controlador ejecuta la acción (crear, actualizar, eliminar).

Firestore realiza la operación y devuelve la respuesta.



## ▶️ Cómo ejecutar el proyecto

1️⃣ Instalar dependencias
bash
npm install
2️⃣ Configurar .env
Copiar .env-example y completar los valores.

3️⃣ Iniciar servidor
bash
node index.js
Servidor iniciado en:

Código
http://localhost:3000
🧪 Pruebas con Thunder Client / Postman
1. Login → obtener token
2. Usar token en rutas protegidas
3. Crear, actualizar y eliminar productos
4. Verificar Firestore en tiempo real
🛡️ Middleware de Autenticación
Protege rutas sensibles y valida:

Formato del token

Firma JWT

Expiración

Integridad del payload

Si falla:

json
{
  "status": 401,
  "message": "Token inválido"
}

## 📄 Licencia
Proyecto educativo – Comisión 26134.

## 👤 Autor
Joender Javier Luque Rodríguez  
Backend Developer – Comisión 26134
